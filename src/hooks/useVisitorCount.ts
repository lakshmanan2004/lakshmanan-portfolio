import { useEffect, useState } from "react";

const productionHostnames = new Set(["lakshmanang2026-portfolio.vercel.app"]);

export function useVisitorCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!productionHostnames.has(window.location.hostname)) return;

    const ownerMode = new URLSearchParams(window.location.search).get("owner") === "1";
    const endpoint = ownerMode ? "/api/visits?owner=1" : "/api/visits";

    fetch(endpoint, { credentials: "include" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const nextCount = Number(data?.count);
        if (Number.isFinite(nextCount)) setCount(nextCount);
      })
      .catch(() => undefined);
  }, []);

  return count;
}
