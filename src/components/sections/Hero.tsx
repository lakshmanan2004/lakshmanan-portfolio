import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Download, Eye, MapPin, Smartphone, Sparkles } from "lucide-react";
import { isPlaceholder, profile } from "../../data/portfolio";
import { scrollToSection } from "../../hooks/useActiveSection";
import { useResumeDownload } from "../../hooks/useResumeDownload";
import { useVisitorCount } from "../../hooks/useVisitorCount";
import { MagneticButton } from "../ui/MagneticButton";
import { Txt } from "../ui/Txt";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

const spring = { type: "spring", stiffness: 90, damping: 18, mass: 1 } as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};
const rise = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: spring },
};

export function Hero() {
  const resume = useResumeDownload();
  const visitorCount = useVisitorCount();
  const nameWords = profile.name.split(" ");
  const namePh = isPlaceholder(profile.name);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-28 pt-32 lg:pb-16"
    >
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={rise}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-4 text-[13px] font-medium">
              <span className="relative flex h-2.5 w-2.5">
                {profile.availability.open && (
                  <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                )}
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                    profile.availability.open ? "bg-emerald-400" : "bg-subtle"
                  }`}
                />
              </span>
              <Txt>{profile.availability.label}</Txt>
            </span>
          </motion.div>

          <p className="mt-7 text-lg font-medium text-muted">Hi, I'm</p>
          <h1 id="hero-title" className="mt-1 text-[44px] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-7xl lg:text-[84px]">
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden className="flex flex-wrap gap-x-[0.28em]">
              {nameWords.map((word, i) => (
                <span key={i} className="overflow-hidden pb-[0.08em]">
                  <motion.span
                    className={`inline-block ${namePh ? "text-accent" : "text-shine"}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ ...spring, delay: 0.3 + i * 0.1 }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p variants={rise} className="mt-5 max-w-xl text-xl font-medium tracking-tight text-fg/90 sm:text-2xl">
            <Txt>{profile.headline}</Txt>
          </motion.p>
          <motion.p variants={rise} className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
            <Txt>{profile.intro}</Txt>
          </motion.p>

          <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="primary"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("projects");
              }}
            >
              View Projects <ArrowRight className="h-4 w-4" aria-hidden />
            </MagneticButton>
            <MagneticButton
              href={resume.href}
              download={resume.available}
              onClick={resume.onClick}
            >
              <Download className="h-4 w-4" aria-hidden /> Download Resume
            </MagneticButton>
          </motion.div>

          <motion.ul variants={rise} className="mt-8 flex items-center gap-2" aria-label="Social links">
            {profile.github && (
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition hover:text-fg"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                </a>
              </li>
            )}
            {profile.linkedin && (
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition hover:text-fg"
                >
                  <LinkedinIcon className="h-[18px] w-[18px]" />
                </a>
              </li>
            )}
            <li className="flex items-center gap-1.5 pl-2 text-sm text-muted">
              <MapPin className="h-4 w-4" aria-hidden /> <Txt>{profile.location}</Txt>
            </li>
            {visitorCount !== null && (
              <li className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-muted">
                <Eye className="h-3.5 w-3.5 text-accent" aria-hidden />
                {visitorCount.toLocaleString()} visitors
              </li>
            )}
          </motion.ul>
        </motion.div>

        {/* Profile visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...spring, delay: 0.55 }}
          className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]"
        >
          <div className="float-y">
            <div className="glass-strong relative aspect-[4/5] overflow-hidden rounded-[40px] p-3">
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[30px] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--accent)_22%,transparent),color-mix(in_srgb,var(--accent)_4%,transparent))]">
                {profile.photo ? (
                  <div className="relative h-full w-full">
                    <img
                      src={profile.photo}
                      alt={`Portrait of ${profile.name}`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-[#0b1530]/65 px-4 py-3 text-left text-white backdrop-blur-xl">
                      <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
                      <p className="mt-0.5 text-sm text-white/70">{profile.title}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative flex h-32 w-32 items-center justify-center">
                      <span className="absolute inset-0 rounded-full border border-accent/30" />
                      <span className="absolute inset-4 rounded-full border border-accent/20" />
                      <span className="glass flex h-20 w-20 items-center justify-center rounded-full text-accent">
                        <span className="text-2xl font-semibold tracking-tight">{profile.initials}</span>
                      </span>
                    </div>
                    <p className="text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
                    <p className="text-sm text-muted">{profile.title}</p>
                  </div>
                )}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 1.1 }}
              className="mt-4 ml-2 flex w-fit items-center gap-2 rounded-2xl px-3.5 py-2.5 text-[13px] font-medium text-muted glass-strong"
            >
              <MapPin className="h-4 w-4 text-accent" aria-hidden />
              <Txt>{profile.location}</Txt>
            </motion.div>

            <div className="mt-3 flex flex-wrap items-center gap-2 px-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] px-3 py-2"><Code2 className="h-3.5 w-3.5 text-accent" /> Web Engineering</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] px-3 py-2"><Smartphone className="h-3.5 w-3.5 text-accent" /> Mobile Development</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] px-3 py-2"><Sparkles className="h-3.5 w-3.5 text-accent" /> AI &amp; Data</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        aria-label="Scroll to About"
        onClick={() => scrollToSection("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-subtle transition hover:text-fg lg:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </motion.button>
    </section>
  );
}
