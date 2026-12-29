import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { Txt } from "../ui/Txt";

export function Skills() {
  const [filter, setFilter] = useState<string>("all");
  const visible = filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter);

  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading
        id="skills-title"
        eyebrow="Technical skills"
        title="The toolkit."
        description="Grouped by discipline — listed as capabilities, not arbitrary percentages."
      />

      <Reveal>
        <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
          {[{ id: "all", title: "All" }, ...skillCategories].map((c) => {
            const selected = filter === c.id;
            return (
              <button
                key={c.id}
                aria-pressed={selected}
                onClick={() => setFilter(c.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  selected ? "text-white" : "text-muted hover:text-fg"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="skill-filter"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                  />
                )}
                {!selected && <span className="glass absolute inset-0 -z-0 rounded-full" />}
                <span className="relative">{c.title}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.li
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  layout: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.2, delay: (index % 3) * 0.03 },
                  y: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                <GlassCard className="group h-full p-6 sm:p-7" strength={6}>
                  <div className="relative mb-6 h-14 w-14">
                    <span className="absolute -inset-1.5 rounded-[22px] border border-dashed border-accent/30 opacity-0 transition-opacity duration-500 group-hover:animate-[spin_14s_linear_infinite] group-hover:opacity-100 motion-reduce:animate-none" />
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 14 }}
                      className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_25%,transparent)]"
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden />
                    </motion.span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{cat.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    <Txt>{cat.description}</Txt>
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {cat.items.map((item, i) => (
                      <motion.li
                        key={i}
                        whileHover={{ y: -3, scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 400, damping: 18 }}
                        className="cursor-default rounded-full border border-line bg-[color-mix(in_srgb,var(--fg)_4%,transparent)] px-3.5 py-1.5 text-[13px] font-medium text-fg/90 transition-colors hover:border-accent/50 hover:bg-accent-soft"
                      >
                        <Txt>{item}</Txt>
                      </motion.li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
