"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  Mic2,
  PlayCircle,
  Sparkles,
  Timer,
} from "lucide-react";

import { MotionLink } from "@/components/ui/Button";
import { MotionSurface, fadeUpItem, staggerContainer } from "@/components/ui/MotionSurface";

const featureCards = [
  {
    icon: Mic2,
    title: "Voice-first practice",
    copy: "Record realistic answers, watch live transcript flow, and send clean audio to Whisper.",
  },
  {
    icon: Brain,
    title: "AI coaching loop",
    copy: "Get structured strengths, watchouts, and next moves without leaving the session.",
  },
  {
    icon: BarChart3,
    title: "Progress memory",
    copy: "Track confidence, clarity, grammar, and content across every mock interview.",
  },
];

const scoreRows = [
  { label: "Content", value: 86, color: "from-blue-400 to-cyan-300" },
  { label: "Confidence", value: 79, color: "from-violet-400 to-blue-400" },
  { label: "Clarity", value: 91, color: "from-emerald-300 to-cyan-300" },
];

function ProductPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-12 w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] shadow-[0_28px_110px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/50 sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
          Live coaching console
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase text-white/[0.45]">Interview</p>
              <h2 className="mt-2 max-w-lg text-2xl font-semibold text-white">
                Tell me about a challenging project you delivered.
              </h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-100">
              <Timer className="h-4 w-4" />
              01:42
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-blue-300/30 bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_54px_rgba(59,130,246,0.46)]">
              <Mic2 className="h-12 w-12 text-white" />
            </div>
          </div>

          <div className="mt-8 flex h-16 items-center justify-center gap-1.5">
            {Array.from({ length: 26 }).map((_, index) => (
              <span
                key={index}
                className="wave-bar w-1.5 rounded-full bg-gradient-to-t from-blue-500 via-cyan-300 to-violet-400"
                style={{
                  height: `${18 + ((index * 13) % 38)}px`,
                  animationDelay: `${index * 0.04}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium uppercase text-white/[0.45]">Session score</p>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-6xl font-semibold text-white">8.6</span>
            <span className="pb-2 text-sm text-white/[0.45]">/10 overall</span>
          </div>

          <div className="mt-8 space-y-4">
            {scoreRows.map((row, index) => (
              <div key={row.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-white/70">{row.label}</span>
                  <span className="font-medium text-white">{row.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${row.value}%` }}
                    transition={{ duration: 0.85, delay: 0.45 + index * 0.12 }}
                    className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3 text-sm text-white/70">
            {["Use a sharper result metric.", "Reduce filler words in the opening.", "Strong confidence signal detected."].map(
              (item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                  <span>{item}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-16 sm:px-6">
      <section className="flex min-h-[calc(100svh-9rem)] flex-col justify-center py-12 text-center">
        <motion.div
          variants={staggerContainer(0.04)}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl"
        >
          <motion.div
            variants={fadeUpItem}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/70 shadow-2xl shadow-black/20 backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            AI Interview Assistant
          </motion.div>
          <motion.h1
            variants={fadeUpItem}
            className="mt-7 text-5xl font-semibold leading-[1.05] text-white sm:text-7xl"
          >
            ClariQ
          </motion.h1>
          <motion.p
            variants={fadeUpItem}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/[0.65] sm:text-lg"
          >
            A premium mock interview workspace for voice practice, instant transcript
            analysis, and coaching feedback that feels calm, fast, and focused.
          </motion.p>
          <motion.div variants={fadeUpItem} className="mt-8 flex flex-wrap justify-center gap-3">
            <MotionLink href="/interview">
              <PlayCircle className="h-4 w-4" />
              Start practice
            </MotionLink>
            <MotionLink href="/dashboard" variant="secondary">
              View analytics
              <ArrowRight className="h-4 w-4" />
            </MotionLink>
          </motion.div>
        </motion.div>

        <ProductPreview />
      </section>

      <section className="grid gap-4 py-8 md:grid-cols-3">
        {featureCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <MotionSurface key={card.title} delay={index * 0.08} className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.08]">
                <Icon className="h-6 w-6 text-cyan-300" />
              </div>
              <h2 className="mt-6 text-xl font-semibold text-white">{card.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/[0.62]">{card.copy}</p>
            </MotionSurface>
          );
        })}
      </section>

      <section className="py-8">
        <MotionSurface hover={false} className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase text-white/[0.45]">Ready</p>
              <h2 className="mt-2 max-w-2xl text-3xl font-semibold text-white">
                Run a realistic session and leave with sharper answers.
              </h2>
            </div>
            <MotionLink href="/interview" className="shrink-0">
              <Mic2 className="h-4 w-4" />
              Launch interview
            </MotionLink>
          </div>
        </MotionSurface>
      </section>
    </div>
  );
}
