import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { experience } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Badge } from "../ui/Badge";
import { Txt } from "../ui/Txt";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22, restDelta: 0.001 });

  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        eyebrow="Professional experience"
        title="Where I've worked."
        description="A timeline of roles, responsibilities and verified achievements."
      />

      <ol ref={ref} className="relative ml-3 space-y-10 pl-8 sm:ml-4 sm:pl-12">
        {/* Timeline rail + animated progress */}
        <span aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line" />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute bottom-2 left-0 top-2 w-px origin-top bg-gradient-to-b from-accent to-accent/40 shadow-[0_0_10px_var(--accent)]"
        />

        {experience.map((job, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="relative"
          >
            {/* Node */}
            <motion.span
              aria-hidden
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
              className="absolute -left-[calc(2rem+6px)] top-8 flex h-3 w-3 items-center justify-center rounded-full bg-accent ring-4 ring-[var(--bg)] sm:-left-[calc(3rem+6px)]"
            >
              <span className="ping-soft absolute h-full w-full rounded-full bg-accent" />
            </motion.span>

            <GlassCard className="p-6 sm:p-8" strength={3}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    <Txt>{job.role}</Txt>
                  </h3>
                  <p className="mt-1 text-lg font-medium text-accent">
                    <Txt>{job.company}</Txt>
                  </p>
                </div>
                <div className="mt-2 space-y-1 text-sm text-muted sm:text-right">
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <Calendar className="h-4 w-4" aria-hidden />
                    <Txt>{job.period}</Txt>
                  </p>
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <MapPin className="h-4 w-4" aria-hidden />
                    <Txt>{job.location}</Txt>
                  </p>
                  <p>
                    <Txt>{job.type}</Txt>
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                <Txt>{job.summary}</Txt>
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-subtle">Responsibilities</h4>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((r, k) => (
                      <li key={k} className="flex gap-3 text-[15px] leading-relaxed text-fg/85">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden />
                        <span>
                          <Txt>{r}</Txt>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-subtle">Achievements</h4>
                  <ul className="space-y-2.5">
                    {job.achievements.map((a, k) => (
                      <li key={k} className="flex gap-3 rounded-2xl bg-accent-soft p-3 text-[15px] leading-relaxed">
                        <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                        <span>
                          <Txt>{a}</Txt>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {job.tech.map((t, k) => (
                  <li key={k}>
                    <Badge>{t}</Badge>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
