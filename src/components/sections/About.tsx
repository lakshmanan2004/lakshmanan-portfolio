import { Compass, Languages, MapPin, Rocket, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { about, profile } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { Txt } from "../ui/Txt";
import { cn } from "../../utils/cn";

function BentoCard({
  icon,
  title,
  className,
  children,
}: {
  icon: ReactNode;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <StaggerItem className={cn("h-full", className)}>
      <GlassCard className="flex h-full flex-col p-6 sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">{icon}</span>
          <h3 className="text-[15px] font-semibold tracking-tight">{title}</h3>
        </div>
        {children}
      </GlassCard>
    </StaggerItem>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <span>
            <Txt>{item}</Txt>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title" eyebrow="About" title="A little about me." />
      <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]" gap={0.09}>
        <StaggerItem className="md:col-span-2 lg:row-span-2">
          <GlassCard className="flex h-full flex-col justify-between p-7 sm:p-9" strength={3}>
            <div>
              <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-accent">Professional summary</p>
              <div className="space-y-4 text-xl font-medium leading-snug tracking-tight sm:text-2xl">
                {about.summary.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                    <Txt>{p}</Txt>
                  </p>
                ))}
              </div>
            </div>
          </GlassCard>
        </StaggerItem>

        <BentoCard icon={<MapPin className="h-5 w-5" />} title="Based in">
          <p className="text-2xl font-semibold tracking-tight">
            <Txt>{profile.location}</Txt>
          </p>
        </BentoCard>

        <BentoCard icon={<Languages className="h-5 w-5" />} title="Languages">
          <ul className="space-y-1.5 text-[15px] text-muted">
            {about.languages.map((l, i) => (
              <li key={i}>
                <Txt>{l}</Txt>
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard className="md:col-span-1 lg:col-span-2" icon={<Compass className="h-5 w-5" />} title="Career interests">
          <List items={about.interests} />
        </BentoCard>

        <BentoCard className="lg:col-span-2" icon={<Wrench className="h-5 w-5" />} title="Technical expertise">
          <List items={about.expertise} />
        </BentoCard>

        <BentoCard className="lg:col-span-2" icon={<Rocket className="h-5 w-5" />} title="Currently focused on">
          <p className="text-[15px] leading-relaxed text-muted">
            <Txt>{about.currently}</Txt>
          </p>
        </BentoCard>
      </Stagger>
    </Section>
  );
}
