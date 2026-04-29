"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, MessageSquareText, Mic2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { FeedbackGrid } from "@/components/FeedbackPanel";
import { ScoreCard } from "@/components/ScoreCard";
import { TranscriptPanel } from "@/components/TranscriptPanel";
import { MotionLink } from "@/components/ui/Button";
import { MotionSurface } from "@/components/ui/MotionSurface";
import { Skeleton } from "@/components/ui/Skeleton";
import { loadAnalysis, StoredAnalysis } from "@/lib/storage";

const emptyEvaluation = { strengths: [], weaknesses: [], improvements: [] };

const scoreCards = [
  { key: "content_score", label: "Content", tone: "blue" as const },
  { key: "confidence_score", label: "Confidence", tone: "violet" as const },
  { key: "clarity_score", label: "Clarity", tone: "cyan" as const },
  { key: "grammar_score", label: "Grammar", tone: "emerald" as const },
];

export default function FeedbackPage() {
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setAnalysis(loadAnalysis());
      setLoading(false);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6">
        <Skeleton className="h-28" />
        <div className="grid gap-4 md:grid-cols-4">
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
        </div>
        <Skeleton className="h-72" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] w-full max-w-4xl flex-col items-center justify-center gap-6 px-4 py-16 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.08] shadow-[0_0_35px_rgba(59,130,246,0.24)]"
        >
          <MessageSquareText className="h-8 w-8 text-cyan-300" />
        </motion.div>
        <div>
          <h1 className="text-4xl font-semibold text-white">No feedback yet</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/[0.62]">
            Complete an interview session and your latest coaching summary will appear
            here with animated scores, transcripts, and next steps.
          </p>
        </div>
        <MotionLink href="/interview">
          <Mic2 className="h-4 w-4" />
          Start interview
        </MotionLink>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/[0.65] backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Feedback summary
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            {analysis.prompt}
          </h1>
        </div>
        <MotionLink href="/interview" variant="secondary">
          Practice again
          <ArrowRight className="h-4 w-4" />
        </MotionLink>
      </motion.header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {scoreCards.map((card) => (
          <ScoreCard
            key={card.key}
            label={card.label}
            value={analysis.scores[card.key] ?? 0}
            tone={card.tone}
          />
        ))}
      </div>

      <MotionSurface className="p-6" hover={false}>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-medium uppercase text-white/50">
              Overall performance
            </p>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-6xl font-semibold text-white">
                {(analysis.scores.overall_score ?? 0).toFixed(1)}
              </span>
              <span className="pb-2 text-sm text-white/50">/10</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/[0.65]">
              <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
                Sentiment: {analysis.sentiment}
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
                {analysis.words_per_minute} WPM
              </span>
              <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
                {analysis.filler_words.total ?? 0} fillers
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4">
            {scoreCards.map((card) => {
              const value = Math.max(0, Math.min(10, analysis.scores[card.key] ?? 0));
              return (
                <div key={card.key}>
                  <div className="mb-2 flex justify-between text-sm text-white/[0.65]">
                    <span>{card.label}</span>
                    <span className="text-white">{value.toFixed(1)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value * 10}%` }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-300 to-violet-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSurface>

      <section className="grid gap-4 lg:grid-cols-2">
        <TranscriptPanel title="Transcript" text={analysis.transcript} typing />
        <TranscriptPanel title="Grammar corrected" text={analysis.corrected_transcript} typing />
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-cyan-300" />
          <h2 className="text-2xl font-semibold text-white">Coaching breakdown</h2>
        </div>
        <FeedbackGrid evaluation={analysis.evaluation ?? emptyEvaluation} />
      </section>
    </div>
  );
}
