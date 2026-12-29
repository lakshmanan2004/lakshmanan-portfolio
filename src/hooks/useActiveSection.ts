import { useEffect, useState } from "react";
import type { SectionId } from "../types";

/** Tracks which section currently crosses the middle band of the viewport. */
export function useActiveSection(ids: SectionId[]) {
  const [active, setActive] = useState<SectionId>(ids[0]);

  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best: string | null = null;
        let max = 0;
        visible.forEach((ratio, id) => {
          if (ratio > max) {
            max = ratio;
            best = id;
          }
        });
        if (best) setActive(best as SectionId);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export function scrollToSection(id: SectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}
