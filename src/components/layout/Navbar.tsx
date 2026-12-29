import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "../../data/portfolio";
import { scrollToSection } from "../../hooks/useActiveSection";
import type { SectionId } from "../../types";
import type { Theme } from "../../hooks/useTheme";
import { ThemeToggle } from "./ThemeToggle";

interface Props {
  active: SectionId;
  theme: Theme;
  onToggleTheme: (origin: { x: number; y: number }) => void;
}

const monogram = profile.initials.replace(/[[\]]/g, "");

export function Navbar({ active, theme, onToggleTheme }: Props) {
  const go = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.2 }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 lg:top-4"
    >
      <nav aria-label="Primary" className="glass-strong flex w-full max-w-[min(100%,960px)] items-center justify-between gap-2 rounded-full py-1.5 pl-2 pr-1.5 lg:w-auto lg:max-w-none">
        <a href="#home" onClick={go("home")} aria-label="Back to top" className="flex items-center gap-2.5 rounded-full pr-3">
          <span className="profile-icon flex h-10 w-10 items-center justify-center rounded-[13px] text-[13px] font-extrabold tracking-tight" aria-hidden>
            <span>{monogram}</span>
          </span>
          <span className="max-w-[40vw] truncate text-sm font-semibold tracking-tight lg:hidden">{profile.name}</span>
        </a>

        <ul className="relative hidden items-center lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="relative">
                <a href={`#${item.id}`} onClick={go(item.id)} aria-current={isActive ? "true" : undefined} className={`relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive ? "text-fg" : "text-muted hover:text-fg"}`}>
                  {item.label}
                </a>
                {isActive && <motion.span layoutId="nav-indicator" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-[color-mix(in_srgb,var(--fg)_9%,transparent)] shadow-[inset_0_0_0_1px_var(--line)]" />}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href="#contact" onClick={go("contact")} aria-label="Let's talk" className="flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition hover:brightness-110 active:scale-95">
            <span className="hidden sm:inline">Let's talk</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
