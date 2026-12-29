import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../../data/portfolio";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "../projects/ProjectCard";
import { ProjectModal } from "../projects/ProjectModal";

/** Column spans (out of 6) on large screens — creates the bento rhythm. */
export function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const selected = projects.find((p) => p.id === selectedId) ?? null;
  const close = useCallback(() => setSelectedId(null), []);
  const filters = ["All", "Web", "Mobile", "AI"];
  const visibleProjects = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        id="projects-title"
        eyebrow="Featured projects"
        title="Selected work."
        description="Product work across web, mobile, and AI - grounded in real workflows and verified details."
      />

      <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${filter === item ? "text-white" : "glass text-muted hover:text-fg"}`}
          >
            {filter === item && (
              <motion.span
                layoutId="project-filter-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative">{item}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5">
        {visibleProjects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} wide onOpen={setSelectedId} />
        ))}
      </div>

      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
}
