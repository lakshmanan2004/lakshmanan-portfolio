import { useEffect, useState } from "react";

const productionHostnames = new Set(["lakshmanang2026-portfolio.vercel.app"]);

export function useVisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!productionHostnames.has(window.location.hostname)) return;

    const ownerMode = new URLSearchParams(window.location.search).get("owner") === "1";
    const endpoint = ownerMode ? "/api/visits?owner=1" : "/api/visits";

    fetch(endpoint, { credentials: "include" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (typeof data?.count === "number") setCount(data.count);
      })
      .catch(() => undefined);
  }, []);

  return count;
}
