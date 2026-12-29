import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/portfolio";

const monogram = profile.initials.replace(/[[\]]/g, "");

/** Brief branded page-entry transition. Shown once per session; skipped for reduced motion. */
export function Loader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("intro-seen");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!show) return;
    if (reduce) {
      setShow(false);
      return;
    }
    const t = window.setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        /* ignore */
      }
    }, 1100);
    return () => window.clearTimeout(t);
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          aria-hidden
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050b1a]"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, filter: "blur(12px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 140, damping: 16 }}
            className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/15 bg-white/5 text-3xl font-bold tracking-tight text-white shadow-[0_0_80px_-10px_#2f7bff] backdrop-blur-xl"
          >
            {monogram}
            <motion.span
              className="absolute -bottom-6 h-[3px] rounded-full bg-[#4b93ff]"
              initial={{ width: 0 }}
              animate={{ width: 56 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
