import React from "react";
import { ExperienceItem } from "../types";
import { motion } from "motion/react";

interface ExperienceCardProps {
  item: ExperienceItem;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.008 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group glass glass-hover rounded-2xl p-5"
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1 gap-1">
        <h4 className="font-bold text-zinc-900 group-hover:text-green-700 transition-colors">
          {item.role}
        </h4>
        <span className="text-xs text-zinc-500 font-mono">{item.date}</span>
      </div>
      <div className="text-sm text-zinc-600 mb-2 font-mono">
        {item.organization} {item.location ? `· ${item.location}` : ""}
      </div>
      <p className="text-sm leading-relaxed text-zinc-700">
        {item.description}
      </p>
      {item.technologies && item.technologies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-zinc-200/50">
          {item.technologies.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ y: -1, scale: 1.05 }}
              className="pill-lift bg-zinc-100/80 text-zinc-600 text-[10px] px-2 py-0.5 rounded-full font-mono cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default ExperienceCard;
