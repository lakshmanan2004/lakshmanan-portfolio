import { ArrowUp } from "lucide-react";
import { profile } from "../../data/portfolio";
import { Txt } from "../ui/Txt";
import { VisitorStatsCard } from "./VisitorStatsCard";

export function Footer() {
  return (
    <>
      <VisitorStatsCard />
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 pb-32 pt-10 text-sm text-subtle sm:flex-row lg:pb-12">
        <p>© {new Date().getFullYear()} <Txt>{profile.name}</Txt>. All rights reserved.</p>
        <p className="text-center">Designed &amp; built with React, Tailwind CSS and Framer Motion.</p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-muted transition hover:text-fg"
        >
          Back to top <ArrowUp className="h-4 w-4" aria-hidden />
        </a>
      </footer>
    </>
  );
}
