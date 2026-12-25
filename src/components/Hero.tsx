import { SocialLinks } from "./SocialLinks";
import { useContent } from "../data";
import React from "react";
import { Profile } from "../types";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  const { profile } = useContent();
  const p = profile as Profile;

  // Repeat binary sequence for smooth continuous scrolling
  const binarySnippet = (p.binaryMarquee || "") + "   ";
  const marqueeText = Array(12).fill(binarySnippet).join(" ");

  return (
    <section id="about" className="space-y-6">
      {/* Primary Headline with Scroll/Load Popup */}
      <ScrollReveal direction="up" distance={28} delay={0.05} duration={0.65}>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight text-zinc-900">
            {p.title} <br />
            <span className="text-green-700">{p.tagline.split("·")[0]}</span>
            {p.tagline.includes("·")
              ? " ·" + p.tagline.split("·").slice(1).join("·")
              : ""}
          </h2>
          <SocialLinks />
        </div>
      </ScrollReveal>

      <ScrollReveal direction="none" delay={0.15} duration={0.5}>
        <div className="w-full overflow-hidden select-none relative mask-gradient py-1">
          <div className="whitespace-nowrap animate-marquee text-[11px] text-zinc-400 font-mono tracking-widest">
            {marqueeText}
          </div>
        </div>
      </ScrollReveal>

      {/* Bio Prose Box with popup animation */}
      <ScrollReveal direction="up" distance={20} delay={0.2} duration={0.6}>
        <div className="prose prose-zinc max-w-none text-sm leading-relaxed text-zinc-700 space-y-4">
          <p>{p.bio}</p>
          {p.status && <p className="text-green-800">{p.status}</p>}
          {p.philosophy && (
            <p className="text-zinc-600 font-medium">{p.philosophy}</p>
          )}
        </div>
      </ScrollReveal>

      {/* Education & Location Mini Badges with Stagger Popup */}
      <StaggerContainer
        staggerDelay={0.08}
        initialDelay={0.25}
        className="flex flex-wrap items-center gap-2 pt-1 text-xs text-zinc-600 font-mono"
      >
        <StaggerItem>
          <motion.span
            whileHover={{ y: -2, scale: 1.04 }}
            className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-zinc-700 cursor-default border border-zinc-200/50 shadow-2xs"
          >
            🎓{" "}
            {[p.education, p.institution, p.graduationYear]
              .filter(Boolean)
              .join(" · ")}
          </motion.span>
        </StaggerItem>

        {p.CGPA && (
          <StaggerItem>
            <motion.span
              whileHover={{ y: -2, scale: 1.04 }}
              className="inline-block rounded-full bg-green-50 px-3 py-1 text-green-800 font-semibold cursor-default border border-green-200/60 shadow-2xs"
            >
              CGPA: {p.CGPA}
            </motion.span>
          </StaggerItem>
        )}

        <StaggerItem>
          <motion.span
            whileHover={{ y: -2, scale: 1.04 }}
            className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-zinc-700 cursor-default border border-zinc-200/50 shadow-2xs"
          >
            {p.location && "📍 "}
            {p.location}
          </motion.span>
        </StaggerItem>
      </StaggerContainer>
    </section>
  );
};

export default Hero;
