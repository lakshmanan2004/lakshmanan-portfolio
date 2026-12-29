import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "../../utils/cn";

interface Props {
  children: ReactNode;
  variant?: "primary" | "glass";
  href?: string;
  download?: boolean;
  external?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  strength?: number;
  "aria-label"?: string;
}

const base =
  "relative inline-flex select-none items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium tracking-tight transition-[background-color,box-shadow,opacity] duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-accent text-white shadow-[0_8px_30px_-6px_color-mix(in_srgb,var(--accent)_70%,transparent),inset_0_1px_0_rgba(255,255,255,0.35)] hover:brightness-110",
  glass: "glass text-fg hover:bg-[var(--glass-strong)]",
};

/** A button/link that gently follows the cursor (mouse only, disabled for reduced motion). */
export function MagneticButton({
  children,
  variant = "glass",
  href,
  external,
  strength = 0.28,
  className,
  onClick,
  type = "button",
  ...rest
}: Props) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });

  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };

  const common = {
    style: { x, y },
    onPointerMove: move,
    onPointerLeave: leave,
    whileTap: { scale: 0.95 },
    className: cn(base, variants[variant], className),
    "aria-label": rest["aria-label"],
  };

  if (href) {
    return (
      <motion.a
        href={href}
        download={rest.download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        {...common}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type={type} onClick={onClick} disabled={rest.disabled} {...common}>
      {children}
    </motion.button>
  );
}
