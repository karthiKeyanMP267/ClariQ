"use client";

import { motion } from "framer-motion";
import { Mic, Square } from "lucide-react";

import { cn } from "@/lib/utils";

type RecordButtonProps = {
  isRecording: boolean;
  onClick: () => void;
};

export function RecordButton({ isRecording, onClick }: RecordButtonProps) {
  const Icon = isRecording ? Square : Mic;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative">
        {isRecording ? (
          <>
            <motion.span
              className="absolute inset-[-18px] rounded-full border border-rose-400/25"
              animate={{ scale: [1, 1.28, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute inset-[-34px] rounded-full border border-rose-400/[0.15]"
              animate={{ scale: [1, 1.25, 1], opacity: [0.45, 0, 0.45] }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.22,
              }}
            />
          </>
        ) : null}

        <motion.button
          type="button"
          aria-label={isRecording ? "Stop recording" : "Start recording"}
          title={isRecording ? "Stop recording" : "Start recording"}
          onClick={onClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className={cn(
            "relative flex h-28 w-28 items-center justify-center rounded-full border text-white transition",
            isRecording
              ? "border-rose-300/30 bg-gradient-to-br from-rose-500 to-red-600 shadow-[0_0_52px_rgba(244,63,94,0.5)]"
              : "border-blue-300/30 bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 shadow-[0_0_52px_rgba(59,130,246,0.48)]"
          )}
        >
          <Icon className="h-10 w-10" fill={isRecording ? "currentColor" : "none"} />
        </motion.button>
      </div>

      <AudioWave active={isRecording} />
    </div>
  );
}

export function AudioWave({ active }: { active: boolean }) {
  return (
    <div className="flex h-12 items-center justify-center gap-1.5">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className={cn(
            "wave-bar block w-1.5 rounded-full bg-gradient-to-t from-blue-500 via-cyan-300 to-violet-400",
            active ? "h-10 opacity-100" : "h-5 opacity-30"
          )}
          style={{
            animationDelay: `${index * 0.045}s`,
            animationPlayState: active ? "running" : "paused",
          }}
        />
      ))}
    </div>
  );
}
