import { cn } from "../../utils/cn";
import { Txt } from "./Txt";

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-[color-mix(in_srgb,var(--fg)_4%,transparent)] px-3 py-1 text-xs font-medium text-muted",
        className
      )}
    >
      <Txt>{children}</Txt>
    </span>
  );
}
