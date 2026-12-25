import { useContent } from "../data";
import React from "react";
import { ExperienceCard } from "./ExperienceCard";
import { ExperienceItem } from "../types";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";

export const Experience: React.FC = () => {
  const { experience } = useContent();
  const items = experience as ExperienceItem[];

  return (
    <section id="history" className="space-y-4">
      <ScrollReveal direction="up" distance={16} duration={0.45}>
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-200 pb-2 flex items-center justify-between">
          <span>history</span>
          <span className="text-[10px] font-mono text-zinc-400 font-normal">
            research & industry
          </span>
        </h3>
      </ScrollReveal>

      <StaggerContainer staggerDelay={0.12} className="space-y-4">
        {items.map((item, index) => (
          <StaggerItem key={index}>
            <ExperienceCard item={item} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
};

export default Experience;
