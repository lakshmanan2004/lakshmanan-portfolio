import { useEffect, useRef, useState } from "react";

export type VisitorStats = {
  uniqueVisitors: number;
  pageViews: number;
  ownerMode: boolean;
};

const productionHostname = "lakshmanan2026-portfolio.vercel.app";
const eventStorageKey = "portfolio:visitor-event:v1";

function getEventId() {
  const existing = window.sessionStorage.getItem(eventStorageKey);
  if (existing) return existing;
  const eventId = crypto.randomUUID() + "-" + Date.now();
  window.sessionStorage.setItem(eventStorageKey, eventId);
  return eventId;
}

export function useVisitorStats() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [error, setError] = useState(false);
  const submitted = useRef(false);

  useEffect(() => {
    if (window.location.hostname !== productionHostname) return;

    const ownerToken = new URLSearchParams(window.location.search).get("owner_token");
    const endpoint = new URL("/api/visits", window.location.origin);
    if (ownerToken) endpoint.searchParams.set("owner_token", ownerToken);

    let cancelled = false;
    let retryTimer: number | undefined;

    const request = async (track: boolean) => {
      try {
        const response = await fetch(endpoint, {
          method: track ? "POST" : "GET",
          credentials: "include",
          cache: "no-store",
          headers: track ? { "Content-Type": "application/json" } : undefined,
          body: track ? JSON.stringify({ eventId: getEventId() }) : undefined,
        });
        if (!response.ok) throw new Error("Visitor stats request failed");
        const data = await response.json();
        if (cancelled) return;
        setStats({
          uniqueVisitors: Number(data.uniqueVisitors) || 0,
          pageViews: Number(data.pageViews) || 0,
          ownerMode: data.ownerMode === true,
        });
        setError(false);
        if (track) submitted.current = true;
        if (ownerToken) {
          endpoint.search = "";
          window.history.replaceState({}, "", window.location.pathname + window.location.hash);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    };

    const load = () => {
      if (!submitted.current) {
        void request(true);
        retryTimer = window.setTimeout(load, 5000);
      } else {
        void request(false);
        retryTimer = window.setTimeout(load, 30000);
      }
    };

    load();
    return () => {
      cancelled = true;
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, []);

  return { stats, error };
}
