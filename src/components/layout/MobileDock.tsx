import { motion } from "framer-motion";
import { navItems } from "../../data/portfolio";
import { scrollToSection } from "../../hooks/useActiveSection";
import type { SectionId } from "../../types";
import { navIcons } from "./navIcons";

/** iOS-style floating dock — shown below the `lg` breakpoint. */
export function MobileDock({ active }: { active: SectionId }) {
  return (
    <motion.nav
      aria-label="Section dock"
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.5 }}
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="glass-strong flex items-center gap-0.5 rounded-[28px] p-1.5 sm:gap-2">
        {navItems.map((item) => {
          const Icon = navIcons[item.id];
          const isActive = active === item.id;
          return (
            <li key={item.id} className="relative">
              <motion.a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                whileTap={{ scale: 0.82 }}
                animate={{ y: isActive ? -2 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                aria-label={item.label}
                aria-current={isActive ? "true" : undefined}
                className={`relative flex h-12 w-[2.9rem] items-center justify-center rounded-[20px] transition-colors sm:w-14 ${
                  isActive ? "text-white" : "text-muted"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-[20px] bg-accent shadow-[0_6px_20px_-4px_color-mix(in_srgb,var(--accent)_70%,transparent),inset_0_1px_0_rgba(255,255,255,0.35)]"
                  />
                )}
                <Icon className="relative h-[22px] w-[22px]" strokeWidth={isActive ? 2.2 : 1.8} aria-hidden />
              </motion.a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
