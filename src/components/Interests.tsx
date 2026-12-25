import { useContent } from "../data";
import React from "react";
import { InterestItem } from "../types";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";
import { motion } from "motion/react";

export const Interests: React.FC = () => {
  const { interests } = useContent();
  const items = interests as InterestItem[];

  return (
    <ScrollReveal direction="up" distance={24} duration={0.6}>
      <section className="glass rounded-2xl p-6 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center justify-between">
          <span>my interests</span>
          <span className="text-[10px] font-mono text-zinc-400 font-normal">
            beyond the terminal
          </span>
        </h3>

        <StaggerContainer
          staggerDelay={0.09}
          initialDelay={0.1}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
        >
          {items.map((item, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                whileHover={{ y: -3, scale: 1.015 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-xl bg-white/70 border border-white/90 p-3.5 hover:bg-white/90 transition-colors shadow-2xs h-full"
              >
                <h4 className="text-xs font-bold text-zinc-900 mb-1 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                  {item.title}
                </h4>
                <p className="text-[11px] text-zinc-600 leading-relaxed">
                  {item.title && (
                    <strong className="block">{item.title}</strong>
                  )}
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </ScrollReveal>
  );
};

export default Interests;
