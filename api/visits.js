import crypto from "node:crypto";

// Keep the existing namespace so deployments do not reset the accumulated unique count.
const COUNTER_PREFIX = "portfolio:v2";
const VISITOR_TTL_SECONDS = 60 * 60 * 24 * 365;
const EVENT_TTL_SECONDS = 60 * 60 * 24;
const RATE_WINDOW_SECONDS = 60;
const RATE_LIMIT = 60;
const PRODUCTION_HOSTNAME = "lakshmanan2026-portfolio.vercel.app";

const TRACK_EVENT_SCRIPT = `
local is_new_visitor = redis.call("SET", KEYS[1], "1", "NX", "EX", ARGV[1])
if is_new_visitor == "OK" then redis.call("INCR", KEYS[3]) end
local is_new_event = redis.call("SET", KEYS[2], "1", "NX", "EX", ARGV[2])
if is_new_event == "OK" then redis.call("INCR", KEYS[4]) end
return {
  tonumber(redis.call("GET", KEYS[3]) or "0"),
  tonumber(redis.call("GET", KEYS[4]) or "0"),
  is_new_visitor == "OK" and 1 or 0,
  is_new_event == "OK" and 1 or 0
}`;

const RATE_LIMIT_SCRIPT = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]) end
return current`;

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

async function redis(command) {
  const config = getRedisConfig();
  if (!config) throw new Error("Visitor storage is not configured");
  const response = await fetch(config.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error(`Redis request failed: ${response.status}`);
  const payload = await response.json();
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}

function getCookies(request) {
  return Object.fromEntries(
    (request.headers.cookie || "")
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const separator = part.indexOf("=");
        return [part.slice(0, separator), decodeURIComponent(part.slice(separator + 1))];
      })
  );
}

function getOwnerSecret() {
  return process.env.VISITOR_OWNER_TOKEN || "";
}

function signOwnerCookie(value) {
  const secret = process.env.VISITOR_OWNER_COOKIE_SECRET || getOwnerSecret();
  if (!secret) return "";
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

function isValidOwnerCookie(value) {
  if (!value) return false;
  const [marker, signature] = value.split(".");
  const expected = signOwnerCookie(marker);
  if (marker !== "owner" || !signature || !expected || signature.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

function isOwnerRequest(request, cookies) {
  const token = typeof request.query?.owner_token === "string" ? request.query.owner_token : "";
  const configuredToken = getOwnerSecret();
  const validToken =
    configuredToken &&
    token.length === configuredToken.length &&
    crypto.timingSafeEqual(Buffer.from(token), Buffer.from(configuredToken));
  return { active: isValidOwnerCookie(cookies.portfolio_owner) || Boolean(validToken), validToken: Boolean(validToken) };
}

function setCookie(response, value) {
  const current = response.getHeader?.("Set-Cookie");
  response.setHeader("Set-Cookie", current ? [...current, value] : [value]);
}

function getClientIp(request) {
  return (request.headers["x-forwarded-for"] || request.headers["x-real-ip"] || "unknown").split(",")[0].trim();
}

function getRateKey(request) {
  const secret = process.env.VISITOR_RATE_LIMIT_SECRET || getOwnerSecret() || PRODUCTION_HOSTNAME;
  const digest = crypto.createHash("sha256").update(`${secret}:${getClientIp(request)}`).digest("hex");
  return `${COUNTER_PREFIX}:rate:${digest}`;
}

function isBot(request) {
  return /bot|crawler|spider|slurp|headless|preview|facebookexternalhit|whatsapp/i.test(request.headers["user-agent"] || "");
}

function isProductionRequest(request) {
  const host = (request.headers.host || "").split(":")[0].toLowerCase();
  return process.env.VERCEL_ENV === "production" && host === PRODUCTION_HOSTNAME;
}

function parseBody(request) {
  if (!request.body) return {};
  if (typeof request.body === "object") return request.body;
  try {
    return JSON.parse(request.body);
  } catch {
    return {};
  }
}

async function readStats() {
  const [uniqueVisitors, pageViews] = await Promise.all([
    redis(["GET", `${COUNTER_PREFIX}:unique-visitors`]),
    redis(["GET", `${COUNTER_PREFIX}:page-views`]),
  ]);
  return { uniqueVisitors: Number(uniqueVisitors || 0), pageViews: Number(pageViews || 0) };
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Allow", "GET, POST");

  if (!isProductionRequest(request)) {
    return response.status(404).json({ error: "Visitor tracking is available only on the production domain" });
  }
  if (request.method !== "GET" && request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }
  if (!getRedisConfig()) return response.status(503).json({ error: "Visitor storage is not configured" });

  try {
    const cookies = getCookies(request);
    const owner = isOwnerRequest(request, cookies);

    if (owner.validToken) {
      setCookie(response, `portfolio_owner=owner.${signOwnerCookie("owner")}; Max-Age=${VISITOR_TTL_SECONDS}; Path=/; HttpOnly; Secure; SameSite=Lax`);
    }
    if (request.method === "GET") {
      return response.status(200).json({ ...(await readStats()), ownerMode: owner.active });
    }
    if (isBot(request)) return response.status(200).json({ ...(await readStats()), ownerMode: owner.active, ignored: true });

    const rateCount = await redis(["EVAL", RATE_LIMIT_SCRIPT, "1", getRateKey(request), String(RATE_WINDOW_SECONDS)]);
    if (Number(rateCount) > RATE_LIMIT) return response.status(429).json({ error: "Too many requests" });

    const body = parseBody(request);
    const eventId = typeof body.eventId === "string" ? body.eventId.trim() : "";
    if (!/^[a-zA-Z0-9_-]{16,128}$/.test(eventId)) {
      return response.status(400).json({ error: "A valid eventId is required" });
    }

    const visitorId = cookies.portfolio_visitor || crypto.randomUUID();
    if (!cookies.portfolio_visitor) {
      setCookie(response, `portfolio_visitor=${encodeURIComponent(visitorId)}; Max-Age=${VISITOR_TTL_SECONDS}; Path=/; HttpOnly; Secure; SameSite=Lax`);
    }
    if (owner.active) return response.status(200).json({ ...(await readStats()), ownerMode: true, tracked: false, countedPageView: false });

    const result = await redis([
      "EVAL", TRACK_EVENT_SCRIPT, "4",
      `${COUNTER_PREFIX}:visitor:${visitorId}`,
      `${COUNTER_PREFIX}:event:${eventId}`,
      `${COUNTER_PREFIX}:unique-visitors`,
      `${COUNTER_PREFIX}:page-views`,
      String(VISITOR_TTL_SECONDS),
      String(EVENT_TTL_SECONDS),
    ]);

    return response.status(200).json({
      uniqueVisitors: Number(result?.[0] || 0),
      pageViews: Number(result?.[1] || 0),
      ownerMode: false,
      tracked: Number(result?.[2]) === 1,
      countedPageView: Number(result?.[3]) === 1,
    });
  } catch {
    return response.status(503).json({ error: "Visitor counter temporarily unavailable" });
  }
}
