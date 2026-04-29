"use client";

import { motion, type Variants } from "framer-motion";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

const smoothEase = [0.22, 1, 0.36, 1] as const;

type MotionSurfaceProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
};

export function MotionSurface({
  children,
  className,
  delay = 0,
  hover = true,
}: MotionSurfaceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: smoothEase }}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow: "0 22px 80px rgba(59, 130, 246, 0.14)",
            }
          : undefined
      }
      className={cn(
        "rounded-2xl border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/30 backdrop-blur-xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function staggerContainer(delay = 0): Variants {
  return {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        delay,
        staggerChildren: 0.08,
      },
    },
  };
}

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: smoothEase },
  },
};
