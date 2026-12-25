import { useContent } from "../data";
import React from "react";
import { BookOpen, User } from "lucide-react";
import { motion } from "motion/react";

interface NavbarProps {
  currentView: "portfolio" | "blogs";
  onViewChange: (view: "portfolio" | "blogs") => void;
  blogCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onViewChange,
  blogCount = 0,
}) => {
  const { profile } = useContent();
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="glass-nav sticky top-4 z-30 mb-12 rounded-2xl px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs"
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onViewChange("portfolio")}
          className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900 hover:text-green-700 transition-colors cursor-pointer text-left"
        >
          {profile.name}
        </button>

        {currentView === "blogs" && (
          <div className="flex items-center text-sm md:text-base font-bold">
            <span className="text-zinc-400 mx-1.5">/</span>
            <span className="text-zinc-900 font-mono">blogs</span>
          </div>
        )}
      </div>

      {/* Navigation Switcher */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="inline-flex rounded-xl bg-zinc-100/80 p-1 text-xs font-mono">
          <button
            type="button"
            onClick={() => onViewChange("portfolio")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1 transition-all ${
              currentView === "portfolio"
                ? "bg-white font-bold text-zinc-900 shadow-xs"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <User className="h-3.5 w-3.5 text-zinc-600" />
            <span>portfolio</span>
          </button>

          <button
            type="button"
            onClick={() => onViewChange("blogs")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1 transition-all ${
              currentView === "blogs"
                ? "bg-white font-bold text-green-700 shadow-xs"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-zinc-600" />
            <span>blogs</span>
            <span className="rounded-full bg-green-100 px-1.5 text-[10px] text-green-800">
              {blogCount}
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;
