import { useEffect, useState } from "react";

const productionHostnames = new Set(["lakshmanang2026-portfolio.vercel.app"]);

export function useVisitorCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!productionHostnames.has(window.location.hostname)) return;

    const ownerMode = new URLSearchParams(window.location.search).get("owner") === "1";
    const endpoint = ownerMode
      ? `${window.location.origin}/api/visits?owner=1`
      : `${window.location.origin}/api/visits`;
    let cancelled = false;

    const loadCount = async () => {
      try {
        const response = await fetch(`${endpoint}${endpoint.includes("?") ? "&" : "?"}_=${Date.now()}`, {
          credentials: "include",
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = await response.json();
        const nextCount = Number(data?.count);
        if (!cancelled && Number.isFinite(nextCount)) setCount(nextCount);
      } catch {
        // Retry on the next interval if the serverless function is cold or unavailable.
      }
    };

    loadCount();
    const retryTimer = window.setInterval(loadCount, 5000);
    return () => {
      cancelled = true;
      window.clearInterval(retryTimer);
    };
  }, []);

  return count;
}
