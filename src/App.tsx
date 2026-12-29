import { useEffect, useMemo } from "react";
import { MotionConfig } from "framer-motion";
import { navItems, showPlaceholderNotice } from "./data/portfolio";
import { IslandProvider, useIsland } from "./context/IslandContext";
import { useTheme } from "./hooks/useTheme";
import { useActiveSection } from "./hooks/useActiveSection";
import { Background } from "./components/layout/Background";
import { Loader } from "./components/layout/Loader";
import { Navbar } from "./components/layout/Navbar";
import { MobileDock } from "./components/layout/MobileDock";
import { ScrollProgress } from "./components/layout/ScrollProgress";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Highlights } from "./components/sections/Highlights";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Education } from "./components/sections/Education";
import { Contact } from "./components/sections/Contact";

function Portfolio() {
  const { theme, toggle } = useTheme();
  const ids = useMemo(() => navItems.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const { notify } = useIsland();

  // Dynamic Island welcome notice about unfilled placeholders
  useEffect(() => {
    if (!showPlaceholderNotice) return;
    const t = window.setTimeout(
      () =>
        notify({
          title: "Template content",
          message: "No résumé was supplied. Items in [brackets] are placeholders — edit src/data/portfolio.ts.",
          tone: "info",
          duration: 7000,
        }),
      2600
    );
    return () => window.clearTimeout(t);
  }, [notify]);

  return (
    <>
      <a
        href="#about"
        className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Loader />
      <Background />
      <ScrollProgress />
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <MobileDock active={active} />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IslandProvider>
        <Portfolio />
      </IslandProvider>
    </MotionConfig>
  );
}
