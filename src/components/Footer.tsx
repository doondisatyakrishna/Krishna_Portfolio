import { useContent } from "../data";
import React from "react";
import { ScrollReveal } from "./motion/MotionWrapper";

export const Footer: React.FC = () => {
  const { profile } = useContent();
  return (
    <ScrollReveal direction="up" distance={20} duration={0.5}>
      <footer className="mt-20 border-t border-zinc-200/80 py-8 text-center text-xs text-zinc-500 font-mono">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. built to learn.
        </p>
      </footer>
    </ScrollReveal>
  );
};

export default Footer;
