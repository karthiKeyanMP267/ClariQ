import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "skeleton-shimmer rounded-xl border border-white/5 bg-white/[0.055]",
        className
      )}
    />
  );
}
