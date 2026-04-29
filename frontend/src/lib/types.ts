export type Question = {
  id: number;
  prompt: string;
  category: string;
};

export type Evaluation = {
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
};

export type AnalysisResponse = {
  transcript: string;
  corrected_transcript: string;
  sentiment: string;
  evaluation: Evaluation;
  similarity_score: number;
  filler_words: Record<string, number>;
  words_per_minute: number;
  duration_seconds: number;
  scores: Record<string, number>;
};

export type SessionCreate = {
  question_id?: number | null;
  prompt: string;
  transcript: string;
  corrected_transcript: string;
  sentiment: string;
  analysis: Record<string, unknown>;
  scores: Record<string, number>;
  duration_seconds: number;
  words_per_minute: number;
  filler_words: Record<string, number>;
};

export type SessionHistory = {
  id: string;
  created_at: string;
  prompt: string;
  transcript: string;
  scores: Record<string, number>;
  overall_score: number;
};

export type DashboardResponse = {
  history: SessionHistory[];
  averages: Record<string, number>;
  trend: { date: string; overall_score: number }[];
};
