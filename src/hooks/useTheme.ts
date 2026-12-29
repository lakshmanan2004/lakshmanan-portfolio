import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

const apply = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#050b1a" : "#f4f6fb");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable */
  }
};

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
      ? "dark"
      : "light"
  );

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggle = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      const commit = () => {
        apply(next);
        setTheme(next);
      };

      if (doc.startViewTransition && !reduce) {
        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? 0;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const transition = doc.startViewTransition(commit);
        transition.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(() => undefined);
      } else {
        const root = document.documentElement;
        if (!reduce) {
          root.classList.add("theme-fade");
          window.setTimeout(() => root.classList.remove("theme-fade"), 600);
        }
        commit();
      }
    },
    [theme]
  );

  return { theme, toggle };
}
