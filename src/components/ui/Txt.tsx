import { Fragment } from "react";

/**
 * Renders text and visually flags any [bracketed placeholder] so unfinished
 * content can never be mistaken for real resume data.
 */
export function Txt({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span key={i} className="ph" title="Placeholder — replace in src/data/portfolio.ts">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
