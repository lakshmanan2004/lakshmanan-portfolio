import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Check, ExternalLink, Layers, Lightbulb, Target, X } from "lucide-react";
import type { Project } from "../../types";
import { Badge } from "../ui/Badge";
import { Txt } from "../ui/Txt";
import { GithubIcon } from "../ui/BrandIcons";
import { ScreenshotMock } from "./ScreenshotMock";

interface Props {
  project: Project;
  onClose: () => void;
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 160, damping: 20 } },
};

function LinkButton({ href, icon, label, primary }: { href: string; icon: React.ReactNode; label: string; primary?: boolean }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line px-5 py-2.5 text-sm font-medium text-subtle"
      >
        {icon} {label}: <Txt>[link not added]</Txt>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition active:scale-95 ${
        primary
          ? "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:brightness-110"
          : "border border-line text-fg hover:bg-[color-mix(in_srgb,var(--fg)_6%,transparent)]"
      }`}
    >
      {icon} {label}
    </a>
  );
}

export function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6" role="presentation">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#02050f]/60 backdrop-blur-md"
        aria-hidden
      />

      <motion.div
        ref={panelRef}
        layoutId={`project-${project.id}`}
        style={{ borderRadius: 32 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain border border-[var(--glass-border)] bg-[color-mix(in_srgb,var(--bg-elevated)_90%,transparent)] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close project details"
          className="sticky top-4 z-10 float-right mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--fg)_10%,transparent)] text-fg backdrop-blur-xl transition hover:bg-[color-mix(in_srgb,var(--fg)_18%,transparent)] active:scale-90"
        >
          <X className="h-5 w-5" />
        </button>

        <motion.div variants={stagger} initial="hidden" animate="show" className="p-5 pt-5 sm:p-8">
          <motion.div variants={rise}>
            <ScreenshotMock project={project} />
          </motion.div>

          <motion.div variants={rise} className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-subtle">
            <span className="font-semibold uppercase tracking-[0.14em] text-accent">
              <Txt>{project.category}</Txt>
            </span>
            <span>
              <Txt>{project.year}</Txt>
            </span>
            <span>
              Role: <Txt>{project.role}</Txt>
            </span>
          </motion.div>

          <motion.h3 variants={rise} id="project-modal-title" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            <Txt>{project.title}</Txt>
          </motion.h3>
          <motion.p variants={rise} className="mt-3 text-lg leading-relaxed text-muted">
            <Txt>{project.summary}</Txt>
          </motion.p>

          <motion.div variants={rise} className="mt-6 flex flex-wrap gap-3">
            {project.live && (
              <LinkButton primary href={project.live} icon={<ExternalLink className="h-4 w-4" />} label="Live demo" />
            )}
            {project.github && <LinkButton href={project.github} icon={<GithubIcon className="h-4 w-4" />} label="GitHub" />}
          </motion.div>

          <motion.div variants={rise} className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-line bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] p-5">
              <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <Target className="h-4 w-4 text-accent" aria-hidden /> Problem
              </h4>
              <p className="text-[15px] leading-relaxed text-muted">
                <Txt>{project.problem}</Txt>
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] p-5">
              <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                <Lightbulb className="h-4 w-4 text-accent" aria-hidden /> Solution
              </h4>
              <p className="text-[15px] leading-relaxed text-muted">
                <Txt>{project.solution}</Txt>
              </p>
            </div>
          </motion.div>

          <motion.div variants={rise} className="mt-4 rounded-3xl border border-line bg-[color-mix(in_srgb,var(--fg)_3%,transparent)] p-5">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Layers className="h-4 w-4 text-accent" aria-hidden /> Architecture
            </h4>
            <p className="text-[15px] leading-relaxed text-muted">
              <Txt>{project.architecture}</Txt>
            </p>
          </motion.div>

          <motion.div variants={rise} className="mt-8">
            <h4 className="mb-3 text-sm font-semibold">Key features</h4>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[15px] text-fg/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span>
                    <Txt>{f}</Txt>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={rise} className="mt-8">
            <h4 className="mb-3 text-sm font-semibold">Technology</h4>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <li key={i}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
