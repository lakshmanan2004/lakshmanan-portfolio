import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../types";
import { GlassCard } from "../ui/GlassCard";
import { Badge } from "../ui/Badge";
import { Txt } from "../ui/Txt";
import { GithubIcon } from "../ui/BrandIcons";
import { ScreenshotMock } from "./ScreenshotMock";
import { cn } from "../../utils/cn";

interface Props {
  project: Project;
  index: number;
  wide?: boolean;
  onOpen: (id: string) => void;
}

export function ProjectCard({ project, index, wide, onOpen }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: (index % 2) * 0.08 }}
      className="h-full"
    >
      <GlassCard
        layoutId={`project-${project.id}`}
        style={{ borderRadius: 32 }}
        role="button"
        tabIndex={0}
        aria-label={`Open details for ${project.title}`}
        onClick={() => onOpen(project.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(project.id);
          }
        }}
        whileTap={{ scale: 0.985 }}
        strength={4}
        className={cn("group flex h-full cursor-pointer flex-col gap-6 p-4 sm:p-5", wide && "sm:flex-row sm:items-center")}
      >
        <div className={cn("overflow-hidden rounded-2xl", wide ? "sm:w-1/2" : "")}>
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ScreenshotMock project={project} />
          </div>
        </div>
        <div className={cn("flex flex-1 flex-col px-1.5 pb-2", wide && "sm:px-4")}>
          <div className="flex items-center justify-between text-[13px] text-subtle">
            <span className="font-medium uppercase tracking-[0.14em] text-accent">
              <Txt>{project.category}</Txt>
            </span>
            <span>
              <Txt>{project.year}</Txt>
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">
            <Txt>{project.title}</Txt>
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            <Txt>{project.summary}</Txt>
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t, i) => (
              <li key={i}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4 pt-1">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              View case study
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-fg/75 transition hover:text-accent"
                aria-label={`Open ${project.title} GitHub repository`}
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
            )}
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
