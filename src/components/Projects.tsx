import { useContent } from "../data";
import React, { useState, useMemo } from "react";
import { ProjectCard } from "./ProjectCard";
import { Project } from "../types";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";
import { AnimatePresence } from "motion/react";

export const Projects: React.FC = () => {
  const { projects } = useContent();
  const allProjects = projects as Project[];
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    tags.add("all");
    allProjects.forEach((p) => {
      if (p.category) tags.add(p.category.toLowerCase());
    });
    return Array.from(tags);
  }, [allProjects]);

  const filtered = useMemo(() => {
    if (selectedTag === "all") return allProjects;
    return allProjects.filter((p) => p.category?.toLowerCase() === selectedTag);
  }, [allProjects, selectedTag]);

  return (
    <section id="projects" className="space-y-4">
      <ScrollReveal direction="up" distance={16} duration={0.45}>
        <div className="flex flex-wrap gap-2 justify-between items-baseline border-b border-zinc-200 pb-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            selected works
          </h3>
          {availableTags.length > 2 && (
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              {availableTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-2.5 py-0.5 rounded-full transition-all duration-200 cursor-pointer ${
                    selectedTag === tag
                      ? "bg-zinc-900 text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Grid of cards that popup as user scrolls into view */}
      <StaggerContainer
        key={selectedTag}
        staggerDelay={0.08}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </AnimatePresence>
      </StaggerContainer>
    </section>
  );
};

export default Projects;
