import React from "react";
import { Project } from "../types";
import { motion } from "motion/react";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div
      id={`project-${project.id}`}
      whileHover={{ y: -4, scale: 1.012 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="glass glass-hover p-5 rounded-2xl flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex justify-between items-baseline mb-2">
          <h4 className="font-bold text-zinc-900 group-hover:text-green-700 transition-colors">
            {project.title}
          </h4>
          <div className="flex space-x-3 text-[10px] uppercase font-bold text-zinc-400 font-mono">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="link-glow hover:text-green-700 transition-colors"
              >
                live ↗
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-glow hover:text-green-700 transition-colors"
              >
                github ↗
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.technologies.map((tech, idx) => (
            <motion.span
              key={tech}
              whileHover={{ y: -1, scale: 1.05 }}
              className={`pill-lift text-[10px] px-2 py-0.5 rounded-full font-mono cursor-default ${
                idx === 0
                  ? "bg-green-50 text-green-800 font-medium border border-green-200/50"
                  : "bg-zinc-100 text-zinc-700 border border-zinc-200/40"
              }`}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <p className="text-xs text-zinc-600 leading-relaxed">
          {project.description}
        </p>
      </div>

      {project.highlights && project.highlights.length > 0 && (
        <div className="mt-3 pt-2 border-t border-zinc-200/50">
          <p className="text-[11px] text-zinc-500 font-mono flex items-center gap-1">
            <span className="text-green-700 font-bold">›</span>
            <span>{project.highlights[0]}</span>
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default ProjectCard;
