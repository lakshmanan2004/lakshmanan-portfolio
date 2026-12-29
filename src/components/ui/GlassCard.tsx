import { useRef } from "react";
import type { PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  /** Enable subtle 3D tilt + specular glare on hover (mouse only). */
  tilt?: boolean;
  strength?: number;
}

export function GlassCard({
  className,
  children,
  tilt = true,
  strength = 5,
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: GlassCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 220, damping: 20, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-strength, strength]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [strength, -strength]), spring);
  const enabled = tilt && !reduce;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", `${x * 100}%`);
    ref.current.style.setProperty("--my", `${y * 100}%`);
    if (enabled) {
      px.set(x - 0.5);
      py.set(y - 0.5);
    }
  };
  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        ...(enabled ? { rotateX, rotateY, transformPerspective: 900 } : {}),
        ...style,
      }}
      className={cn("glass glass-glare relative rounded-[28px] will-change-transform", className)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
