"use client";

import { LucideIcon } from "lucide-react";

import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { MotionSurface } from "@/components/ui/MotionSurface";

type StatCardProps = {
  label: string;
  value: string | number;
  caption?: string;
  icon?: LucideIcon;
  numeric?: boolean;
};

export function StatCard({
  label,
  value,
  caption,
  icon: Icon,
  numeric = false,
}: StatCardProps) {
  const numberValue = typeof value === "number" ? value : Number(value);

  return (
    <MotionSurface className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase text-white/50">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">
            {numeric && Number.isFinite(numberValue) ? (
              <AnimatedNumber value={numberValue} />
            ) : (
              value
            )}
          </p>
          {caption ? <p className="mt-2 text-sm text-white/50">{caption}</p> : null}
        </div>
        {Icon ? (
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.08]">
            <Icon className="h-5 w-5 text-cyan-300" />
          </span>
        ) : null}
      </div>
    </MotionSurface>
  );
}
