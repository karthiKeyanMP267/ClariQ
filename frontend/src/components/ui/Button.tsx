"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 text-white shadow-[0_0_28px_rgba(59,130,246,0.42)]",
  secondary:
    "border border-white/[0.12] bg-white/[0.07] text-white shadow-xl shadow-black/20 backdrop-blur-xl",
  ghost: "text-white/80 hover:text-white",
  danger:
    "bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-[0_0_26px_rgba(244,63,94,0.36)]",
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:ring-offset-2 focus:ring-offset-black disabled:pointer-events-none disabled:opacity-50";

export function MotionButton({
  className,
  variant = "primary",
  children,
  ...props
}: HTMLMotionProps<"button"> & {
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function MotionLink({
  href,
  className,
  variant = "primary",
  children,
}: {
  href: string;
  className?: string;
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className="inline-flex"
    >
      <Link href={href} className={cn(baseClasses, variantClasses[variant], className)}>
        {children}
      </Link>
    </motion.div>
  );
}
