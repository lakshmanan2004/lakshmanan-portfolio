const VISITOR_TTL_SECONDS = 60 * 60 * 24 * 365;
const COUNTER_PREFIX = "portfolio:v2";

function getCookies(request) {
  return Object.fromEntries(
    (request.headers.cookie || "")
      .split(";")
      .map((part) => part.trim().split("="))
      .filter(([key]) => key)
      .map(([key, ...value]) => [key, decodeURIComponent(value.join("="))])
  );
}

async function redis(command) {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  const response = await fetch(redisUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) throw new Error(`Redis request failed: ${response.status}`);
  return (await response.json()).result;
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  // Never count local development or Vercel preview deployments.
  if (process.env.VERCEL_ENV !== "production") {
    return response.status(200).json({ count: null, tracked: false });
  }

  const hasRedisCredentials =
    (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) ||
    (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

  if (!hasRedisCredentials) {
    return response.status(503).json({ error: "Visitor counter is not configured" });
  }

  try {
    const cookies = getCookies(request);
    const ownerMode = request.query?.owner === "1" || cookies.portfolio_owner === "1";
    const visitorId = cookies.portfolio_visitor || crypto.randomUUID();
    const headers = [];

    if (!cookies.portfolio_visitor) {
      headers.push(`portfolio_visitor=${encodeURIComponent(visitorId)}; Max-Age=${VISITOR_TTL_SECONDS}; Path=/; HttpOnly; Secure; SameSite=Lax`);
    }

    if (request.query?.owner === "1") {
      headers.push(`portfolio_owner=1; Max-Age=${VISITOR_TTL_SECONDS}; Path=/; HttpOnly; Secure; SameSite=Lax`);
    }

    let tracked = false;
    if (!ownerMode) {
      const firstVisit = await redis(["SET", `${COUNTER_PREFIX}:visitor:${visitorId}`, "1", "NX", "EX", String(VISITOR_TTL_SECONDS)]);
      if (firstVisit === "OK") {
        await redis(["INCR", `${COUNTER_PREFIX}:unique-visitors`]);
        tracked = true;
      }
    }

    const count = await redis(["GET", `${COUNTER_PREFIX}:unique-visitors`]);
    if (headers.length) response.setHeader("Set-Cookie", headers);
    return response.status(200).json({ count: Number(count || 0), tracked });
  } catch {
    return response.status(503).json({ error: "Visitor counter unavailable" });
  }
}
