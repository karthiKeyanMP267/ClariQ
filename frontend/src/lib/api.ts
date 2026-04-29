import { AnalysisResponse, DashboardResponse, Question, SessionCreate } from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:8000";

async function getErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const payload = await response.json();
    if (typeof payload?.detail === "string") {
      return payload.detail;
    }
  } catch {
    // Fall back to the caller's generic message when the API does not return JSON.
  }
  return fallback;
}

export async function getQuestions(): Promise<Question[]> {
  const response = await fetch(`${API_BASE}/questions`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(await getErrorMessage(response, "Failed to load questions"));
  }
  return response.json();
}

export async function analyzeAudio(params: {
  audio: Blob;
  questionId?: number | null;
  question?: string;
  idealAnswer?: string;
}): Promise<AnalysisResponse> {
  const form = new FormData();
  form.append("audio", params.audio, "answer.webm");
  if (params.questionId) {
    form.append("question_id", String(params.questionId));
  }
  if (params.question) {
    form.append("question", params.question);
  }
  if (params.idealAnswer) {
    form.append("ideal_answer", params.idealAnswer);
  }
  const response = await fetch(`${API_BASE}/analyze`, {
    method: "POST",
    body: form,
  });
  if (!response.ok) {
    throw new Error(await getErrorMessage(response, "Analysis failed"));
  }
  return response.json();
}

export async function createSession(payload: SessionCreate): Promise<{ id: string }> {
  const response = await fetch(`${API_BASE}/session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(await getErrorMessage(response, "Failed to save session"));
  }
  return response.json();
}

export async function getDashboard(): Promise<DashboardResponse> {
  const response = await fetch(`${API_BASE}/dashboard`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(await getErrorMessage(response, "Failed to load dashboard"));
  }
  return response.json();
}
