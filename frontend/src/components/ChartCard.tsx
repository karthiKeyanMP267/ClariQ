"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function ChartCard({ title, eyebrow, children }: ChartCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/25 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          {eyebrow ? (
            <p className="text-xs font-medium uppercase text-white/[0.45]">{eyebrow}</p>
          ) : null}
          <h2 className="mt-1 text-lg font-semibold text-white">{title}</h2>
        </div>
      </div>
      <div className="mt-5 h-72">{children}</div>
    </motion.section>
  );
}
