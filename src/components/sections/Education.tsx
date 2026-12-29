import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, GraduationCap, RotateCw } from "lucide-react";
import { certifications, education } from "../../data/portfolio";
import type { Certification } from "../../types";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { Txt } from "../ui/Txt";

const face =
  "absolute inset-0 flex flex-col rounded-[26px] border border-[var(--glass-border)] bg-[color-mix(in_srgb,var(--bg-elevated)_82%,transparent)] p-6 shadow-[var(--glass-shadow)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

function CertCard({ cert }: { cert: Certification }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="relative h-[260px] [perspective:1100px]">
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
        whileHover={{ y: -4 }}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {/* Front */}
        <button
          type="button"
          onClick={() => setFlipped(true)}
          aria-hidden={flipped}
          tabIndex={flipped ? -1 : 0}
          aria-label={`${cert.name}, ${cert.issuer}. Show credential details`}
          className={`${face} items-start text-left`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Award className="h-5 w-5" aria-hidden />
          </span>
          <span className="mt-5 text-lg font-semibold leading-snug tracking-tight">
            <Txt>{cert.name}</Txt>
          </span>
          <span className="mt-1 text-sm text-muted">
            <Txt>{cert.issuer}</Txt>
          </span>
          <span className="mt-auto flex w-full items-center justify-between text-xs text-subtle">
            <span>
              <Txt>{cert.year}</Txt>
            </span>
            <span className="flex items-center gap-1 font-medium text-accent">
              Preview <RotateCw className="h-3.5 w-3.5" aria-hidden />
            </span>
          </span>
        </button>

        {/* Back */}
        <div
          aria-hidden={!flipped}
          className={`${face} [transform:rotateY(180deg)]`}
        >
          <div className="rounded-2xl border border-accent/25 bg-accent-soft p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Certificate preview</p>
            <p className="mt-2 text-sm font-semibold text-fg"><Txt>{cert.issuer}</Txt></p>
            <p className="mt-1 text-sm leading-snug text-muted"><Txt>{cert.name}</Txt></p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <Txt>{cert.description}</Txt>
          </p>
          <div className="mt-auto flex min-h-10 flex-wrap items-center justify-between gap-2 pt-3">
            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
              >
                Verify credential <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            ) : (
              <span className="text-xs text-subtle">No verification link</span>
            )}
            <button
              type="button"
              onClick={() => setFlipped(false)}
              tabIndex={flipped ? 0 : -1}
              className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted transition hover:text-fg"
            >
              Flip back
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" labelledBy="education-title">
      <SectionHeading id="education-title" eyebrow="Education & certifications" title="Foundations & credentials." />

      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div>
          <Reveal>
            <h3 className="mb-8 flex items-center gap-2.5 text-xl font-semibold tracking-tight">
              <GraduationCap className="h-5 w-5 text-accent" aria-hidden /> Education
            </h3>
          </Reveal>
          <ol className="relative ml-2 space-y-9 border-l border-line pl-8">
            {education.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ type: "spring", stiffness: 110, damping: 20, delay: i * 0.06 }}
                className="relative"
              >
                <span aria-hidden className="absolute -left-[calc(2rem+4.5px)] top-2 h-2 w-2 rounded-full bg-accent ring-4 ring-[var(--bg)]" />
                <p className="text-sm font-medium text-accent">
                  <Txt>{item.period}</Txt>
                </p>
                <h4 className="mt-1 text-lg font-semibold leading-snug tracking-tight">
                  <Txt>{item.degree}</Txt>
                </h4>
                <p className="text-[15px] text-fg/85">
                  <Txt>{item.institution}</Txt>
                </p>
                <p className="mt-0.5 text-sm text-muted">
                  <Txt>{item.location}</Txt>
                </p>
                {item.details && (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    <Txt>{item.details}</Txt>
                  </p>
                )}
              </motion.li>
            ))}
          </ol>
        </div>

        <div>
          <Reveal>
            <h3 className="mb-8 flex items-center gap-2.5 text-xl font-semibold tracking-tight">
              <Award className="h-5 w-5 text-accent" aria-hidden /> Certifications
              <span className="ml-1 text-sm font-normal text-subtle">Tap a card for a preview</span>
            </h3>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.08}>
            {certifications.map((c, i) => (
              <StaggerItem key={i}>
                <CertCard cert={c} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
