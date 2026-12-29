import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Tone = "info" | "success" | "error";

interface IslandMessage {
  title: string;
  message?: string;
  tone?: Tone;
  duration?: number;
}

interface IslandContextValue {
  notify: (msg: IslandMessage) => void;
  dismiss: () => void;
}

const IslandContext = createContext<IslandContextValue | null>(null);

export function useIsland() {
  const ctx = useContext(IslandContext);
  if (!ctx) throw new Error("useIsland must be used inside <IslandProvider>");
  return ctx;
}

const toneIcon: Record<Tone, { Icon: LucideIcon; color: string }> = {
  info: { Icon: Info, color: "text-sky-400" },
  success: { Icon: CheckCircle2, color: "text-emerald-400" },
  error: { Icon: AlertTriangle, color: "text-amber-400" },
};

export function IslandProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<(IslandMessage & { key: number }) | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const counter = useRef(0);

  const dismiss = useCallback(() => {
    window.clearTimeout(timer.current);
    setCurrent(null);
  }, []);

  const notify = useCallback((msg: IslandMessage) => {
    window.clearTimeout(timer.current);
    counter.current += 1;
    setCurrent({ ...msg, key: counter.current });
    timer.current = window.setTimeout(() => setCurrent(null), msg.duration ?? 3800);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss]);
  const tone = current?.tone ?? "info";
  const { Icon, color } = toneIcon[tone];

  return (
    <IslandContext.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-[72px] z-[90] flex justify-center px-4 lg:top-[84px]"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout">
          {current && (
            <motion.div
              key={current.key}
              style={{ maxWidth: "92vw" }}
              initial={{ width: 120, height: 34, opacity: 0, scale: 0.6, borderRadius: 999 }}
              animate={{ width: 400, height: "auto", opacity: 1, scale: 1, borderRadius: 28 }}
              exit={{ width: 120, height: 34, opacity: 0, scale: 0.6, borderRadius: 999 }}
              transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.9 }}
              className="pointer-events-auto overflow-hidden bg-black text-white shadow-[0_18px_50px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
            >
              <motion.div
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ delay: 0.12, duration: 0.3 }}
                className="flex items-start gap-3 px-4 py-3"
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-5">{current.title}</p>
                  {current.message && (
                    <p className="mt-0.5 text-[12.5px] leading-[18px] text-white/65">{current.message}</p>
                  )}
                </div>
                <button
                  onClick={dismiss}
                  aria-label="Dismiss notification"
                  className="-mr-1 rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </IslandContext.Provider>
  );
}
