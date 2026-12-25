import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";

// Smooth spring-like cubic bezier curve for high-end tactile feel
export const easeOutBack = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "pop" | "none";
  distance?: number;
  scale?: number;
  className?: string;
  once?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 32,
  scale = 0.95,
  className = "",
  once = true,
  ...props
}) => {
  const getInitialState = () => {
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance, scale };
      case "down":
        return { opacity: 0, y: -distance, scale };
      case "left":
        return { opacity: 0, x: distance, scale };
      case "right":
        return { opacity: 0, x: -distance, scale };
      case "pop":
        return { opacity: 0, scale: 0.88, y: 16 };
      case "none":
        return { opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialState()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once, amount: "some", margin: "-40px" }}
      transition={{
        duration,
        delay,
        ease: easeOutBack,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Container that coordinates staggered popup animations for its children
interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  staggerDelay?: number;
  initialDelay?: number;
  className?: string;
  once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.09,
  initialDelay = 0.05,
  className = "",
  once = true,
  ...props
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: "some", margin: "-30px" }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            delayChildren: initialDelay,
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Item inside a StaggerContainer that pops up
interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  duration?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = "",
  duration = 0.55,
  ...props
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.94 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration,
            ease: easeOutBack,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
