import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatScoreLabel(label: string) {
  return label.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function clampScore(value: number) {
  return Math.max(0, Math.min(10, Number.isFinite(value) ? value : 0));
}
