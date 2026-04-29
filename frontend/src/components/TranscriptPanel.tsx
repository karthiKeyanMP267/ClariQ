"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type TranscriptPanelProps = {
  title: string;
  text: string;
  typing?: boolean;
  placeholder?: string;
  className?: string;
};

function useTypedText(text: string, enabled: boolean) {
  const [visible, setVisible] = useState(enabled ? 0 : text.length);

  useEffect(() => {
    if (!enabled) {
      const timeout = window.setTimeout(() => setVisible(text.length), 0);
      return () => window.clearTimeout(timeout);
    }

    const reset = window.setTimeout(() => setVisible(0), 0);
    const interval = window.setInterval(() => {
      setVisible((current) => Math.min(text.length, current + 2));
    }, 18);

    return () => {
      window.clearTimeout(reset);
      window.clearInterval(interval);
    };
  }, [enabled, text]);

  return useMemo(() => text.slice(0, visible), [text, visible]);
}

export function TranscriptPanel({
  title,
  text,
  typing = false,
  placeholder = "Waiting for transcript...",
  className,
}: TranscriptPanelProps) {
  const content = text || placeholder;
  const displayed = useTypedText(content, typing && Boolean(text));

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "min-h-40 rounded-2xl border border-white/10 bg-black/[0.35] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-2 text-xs font-medium uppercase text-white/50">
        <FileText className="h-4 w-4 text-cyan-300" />
        {title}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={content}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className={cn(
            "mt-4 break-words text-sm leading-7 text-white/90",
            !text && "text-white/[0.45]"
          )}
        >
          {displayed}
          {typing && text ? <span className="ml-0.5 text-cyan-300">|</span> : null}
        </motion.p>
      </AnimatePresence>
    </motion.section>
  );
}
