import { Activity, BriefcaseBusiness, GraduationCap, Users } from "lucide-react";
import { highlights } from "../../data/portfolio";
import { GlassCard } from "../ui/GlassCard";

const icons = {
  briefcase: BriefcaseBusiness,
  users: Users,
  activity: Activity,
  graduation: GraduationCap,
};

export function Highlights() {
  return (
    <section aria-label="Professional highlights" className="px-5 pb-8 pt-2 sm:pb-12">
      <div className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((highlight) => {
          const Icon = icons[highlight.icon];
          return (
            <GlassCard key={highlight.label} className="flex items-center gap-4 rounded-[24px] p-5" tilt={false}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span>
                <strong className="block text-2xl font-semibold tracking-tight text-fg">{highlight.value}</strong>
                <span className="text-[13px] leading-snug text-muted">{highlight.label}</span>
              </span>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
