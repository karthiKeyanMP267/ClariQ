"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Evaluation } from "@/lib/types";
import { cn } from "@/lib/utils";

type FeedbackPanelProps = {
  title: string;
  items: string[];
  tone: "strength" | "risk" | "growth";
};

const panelMeta = {
  strength: {
    icon: CheckCircle2,
    color: "text-emerald-300",
    bar: "from-emerald-300 to-cyan-300",
  },
  risk: {
    icon: AlertTriangle,
    color: "text-amber-300",
    bar: "from-amber-300 to-orange-300",
  },
  growth: {
    icon: Lightbulb,
    color: "text-violet-300",
    bar: "from-blue-400 to-violet-400",
  },
};

function useTypingLine(text: string, active: boolean) {
  const [visible, setVisible] = useState(active ? 0 : text.length);

  useEffect(() => {
    if (!active) {
      const timeout = window.setTimeout(() => setVisible(text.length), 0);
      return () => window.clearTimeout(timeout);
    }

    const reset = window.setTimeout(() => setVisible(0), 0);
    const interval = window.setInterval(() => {
      setVisible((current) => Math.min(text.length, current + 1));
    }, 16);

    return () => {
      window.clearTimeout(reset);
      window.clearInterval(interval);
    };
  }, [active, text]);

  return useMemo(() => text.slice(0, visible), [text, visible]);
}

function FeedbackItem({ item, active }: { item: string; active: boolean }) {
  const text = useTypingLine(item, active);

  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      className="flex gap-3 text-sm leading-6 text-white/80"
    >
      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-300" />
      <span>{text}</span>
    </motion.li>
  );
}

export function FeedbackPanel({ title, items, tone }: FeedbackPanelProps) {
  const [open, setOpen] = useState(true);
  const meta = panelMeta[tone];
  const Icon = meta.icon;
  const visibleItems = items.length > 0 ? items : ["Insights will appear after analysis."];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/20 backdrop-blur-xl"
    >
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.08]">
            <Icon className={cn("h-5 w-5", meta.color)} />
          </span>
          <span>
            <span className="block text-xs font-medium uppercase text-white/50">
              AI Feedback
            </span>
            <span className="mt-1 block text-lg font-semibold text-white">{title}</span>
          </span>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }}>
          <ChevronDown className="h-5 w-5 text-white/[0.45]" />
        </motion.span>
      </button>

      <div className={cn("h-px bg-gradient-to-r", meta.bar, "opacity-[0.35]")} />

      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 overflow-hidden p-5"
          >
            {visibleItems.map((item) => (
              <FeedbackItem key={item} item={item} active={open && items.length > 0} />
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}

export function FeedbackGrid({ evaluation }: { evaluation: Evaluation }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <FeedbackPanel title="Strengths" items={evaluation.strengths} tone="strength" />
      <FeedbackPanel title="Watchouts" items={evaluation.weaknesses} tone="risk" />
      <FeedbackPanel title="Next moves" items={evaluation.improvements} tone="growth" />
    </div>
  );
}
