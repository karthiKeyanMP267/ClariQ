"use client";

import { motion } from "framer-motion";

import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { clampScore, cn } from "@/lib/utils";

type ScoreCardProps = {
  label: string;
  value: number;
  caption?: string;
  tone?: "blue" | "cyan" | "violet" | "emerald";
};

const toneClasses = {
  blue: "from-blue-500 to-cyan-300",
  cyan: "from-cyan-300 to-blue-500",
  violet: "from-violet-400 to-blue-500",
  emerald: "from-emerald-300 to-cyan-400",
};

export function ScoreCard({
  label,
  value,
  caption,
  tone = "blue",
}: ScoreCardProps) {
  const score = clampScore(value);
  const progress = score / 10;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/25 backdrop-blur-xl"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase text-white/50">{label}</p>
          <p className="mt-3 text-4xl font-semibold text-white">
            <AnimatedNumber value={score} />
          </p>
          <p className="mt-1 text-xs text-white/[0.45]">{caption ?? "Score out of 10"}</p>
        </div>

        <div className="relative h-16 w-16 shrink-0">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="26"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
              fill="none"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="26"
              stroke="url(#score-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              pathLength={1}
              strokeDasharray="1 1"
              // Score animation: pathLength lets the ring draw smoothly from 0.
              initial={{ strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 1 - progress }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <defs>
              <linearGradient id="score-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#60a5fa" />
                <stop offset="0.55" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs text-white/[0.55]">
            /10
          </span>
        </div>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className={cn("h-full rounded-full bg-gradient-to-r", toneClasses[tone])}
        />
      </div>
    </motion.div>
  );
}
