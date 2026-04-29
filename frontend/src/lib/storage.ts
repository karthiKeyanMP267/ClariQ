import { AnalysisResponse } from "./types";

const STORAGE_KEY = "ai-interview:last-analysis";

export type StoredAnalysis = AnalysisResponse & {
  prompt: string;
  questionId?: number | null;
};

export function saveAnalysis(payload: StoredAnalysis): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function loadAnalysis(): StoredAnalysis | null {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  return JSON.parse(raw) as StoredAnalysis;
}
