import { Eye, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { useVisitorStats } from "../../hooks/useVisitorStats";

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const distance = value - start;
    if (!distance) return;
    const startedAt = performance.now();
    const duration = 650;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + distance * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

export function VisitorStatsCard() {
  const { stats, error } = useVisitorStats();
  const loading = !stats && !error;

  return (
    <section aria-label="Portfolio visitor statistics" className="mx-auto w-full max-w-6xl px-5 pb-2">
      <div className="glass-strong rounded-[28px] border border-line/70 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Portfolio reach</p>
            <p className="mt-1 text-sm text-muted">Live anonymous traffic statistics</p>
          </div>
          {stats?.ownerMode && (
            <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
              Owner mode · excluded
            </span>
          )}
        </div>

        {error && !stats ? (
          <p role="status" className="rounded-2xl border border-line bg-fg/[0.04] px-4 py-3 text-sm text-muted">
            Visitor statistics are temporarily unavailable.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Stat icon={<Users className="h-5 w-5" />} label="Unique visitors" value={stats?.uniqueVisitors} loading={loading} />
            <Stat icon={<Eye className="h-5 w-5" />} label="Page views" value={stats?.pageViews} loading={loading} />
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({ icon, label, value, loading }: { icon: ReactNode; label: string; value?: number; loading: boolean }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="flex items-center gap-3 rounded-2xl border border-line bg-fg/[0.035] px-4 py-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">{icon}</span>
      <div>
        <p className="text-2xl font-semibold tracking-tight text-fg">{loading ? "—" : <AnimatedNumber value={value ?? 0} />}</p>
        <p className="text-xs text-muted">{label}</p>
      </div>
    </motion.div>
  );
}
