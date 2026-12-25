import { useContent } from "../data";
import React, { useState } from "react";
import { Profile, UpdateItem, SkillsData } from "../types";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";
import { motion } from "motion/react";

interface AsideProps {
  onNavigateToBlogs: () => void;
}

export const Aside: React.FC<AsideProps> = ({ onNavigateToBlogs }) => {
  const { profile, updates, skills } = useContent();
  const p = profile as Profile;
  const newsList = updates as UpdateItem[];

  const [imgSrc, setImgSrc] = useState<string>(p.avatar || "./favourite1.png");

  return (
    <aside className="space-y-8">
      {/* 1. Avatar with subtle hover neon conic glow & popup reveal */}
      <ScrollReveal direction="pop" delay={0.08} duration={0.65}>
        <div className="flex justify-start">
          <div className="avatar-ring inline-block rounded-full group cursor-pointer">
            <motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-32 h-32 rounded-full bg-zinc-950 overflow-hidden border-2 border-zinc-800/80 shadow-md transition-all duration-500 relative"
            >
              <img
                src={imgSrc}
                alt={p.name}
                className="w-full h-full object-cover select-none"
                onError={() => {
                  if (imgSrc !== "./favourite1.png") {
                    setImgSrc("./favourite1.png");
                  }
                }}
              />
              {/* Subtle ambient lighting inner rim */}
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </ScrollReveal>

      {/* 2. News Milestones with Scroll-Triggered Popup Box */}
      {!!updates.length && (
        <ScrollReveal direction="up" distance={28} delay={0.15} duration={0.6}>
          <div className="glass rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-200/50 pb-2">
              <h3 className="font-bold text-sm text-zinc-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>news</span>
              </h3>
              <span className="text-[10px] font-mono text-zinc-400">
                updates
              </span>
            </div>

            <StaggerContainer
              staggerDelay={0.08}
              initialDelay={0.1}
              className="space-y-4 text-xs leading-relaxed text-zinc-600"
            >
              {newsList.map((item, index) => (
                <StaggerItem key={index}>
                  <div className="border-b border-zinc-200/40 pb-3 last:border-0 last:pb-0">
                    <span className="block text-green-700 font-mono mb-1 font-medium text-[11px]">
                      {item.date}
                    </span>
                    <p className="text-zinc-600">
                      {item.title && (
                        <strong className="block">{item.title}</strong>
                      )}
                      {item.description}
                    </p>
                    {item.link && (
                      <div className="mt-1.5">
                        {item.link === "#blogs" ? (
                          <button
                            type="button"
                            onClick={onNavigateToBlogs}
                            className="text-zinc-700 hover:text-green-700 underline font-mono text-[11px] cursor-pointer inline-flex items-center gap-0.5"
                          >
                            <span>{item.linkText || "view blogs"}</span>
                            <span>↗</span>
                          </button>
                        ) : (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-700 hover:text-green-700 underline font-mono text-[11px] inline-flex items-center gap-0.5"
                          >
                            <span>{item.linkText || "link"}</span>
                            <span>↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>
      )}
      {/* 3. Links with Scroll-Triggered Popup Box */}
      <ScrollReveal direction="up" distance={28} delay={0.22} duration={0.6}>
        <div className="glass rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-200/50 pb-2">
            <h3 className="font-bold text-sm text-zinc-900">links</h3>
            <span className="text-[10px] font-mono text-zinc-400">connect</span>
          </div>

          <ul className="space-y-2 text-sm">
            {p.resumeUrl && (
              <li>
                <a
                  className="link-glow"
                  href={p.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  résumé ↗
                </a>
              </li>
            )}
            <motion.li whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
              <button
                type="button"
                onClick={onNavigateToBlogs}
                className="link-glow hover:text-green-700 text-zinc-700 font-medium cursor-pointer text-left inline-block"
              >
                blogs
              </button>{" "}
              <span className="text-zinc-400 text-xs">↗</span>
            </motion.li>

            {p.email && (
              <motion.li whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                <a
                  href={`mailto:${p.email}`}
                  className="link-glow hover:text-green-700 text-zinc-700 font-medium inline-block"
                >
                  email
                </a>{" "}
                <span className="text-zinc-400 text-xs">↗</span>
              </motion.li>
            )}
          </ul>
        </div>
      </ScrollReveal>

      {/* 4. Skills Summary Box with Scroll-Triggered Popup */}
      {!!skills.length && (
        <ScrollReveal direction="up" distance={28} delay={0.28} duration={0.6}>
          <div className="glass rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-200/50 pb-2">
              <h3 className="font-bold text-sm text-zinc-900">skills</h3>
              <span className="text-[10px] font-mono text-zinc-400">stack</span>
            </div>

            <div className="space-y-3.5 text-xs">
              {skills.map(({ category, items }) => {
                if (!items || items.length === 0) return null;
                return (
                  <div key={category} className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block font-semibold">
                      {category}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {items.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -1, scale: 1.05 }}
                          className="pill-lift bg-white/80 border border-zinc-200/60 text-zinc-700 text-[10px] px-2 py-0.5 rounded-md font-mono cursor-default shadow-3xs"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      )}
    </aside>
  );
};

export default Aside;
