"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  Brain,
  CheckCircle2,
  Gauge,
  Loader2,
  MessageSquareText,
  Sparkles,
  Timer,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { FeedbackGrid } from "@/components/FeedbackPanel";
import { RecordButton } from "@/components/RecordButton";
import { ScoreCard } from "@/components/ScoreCard";
import { TranscriptPanel } from "@/components/TranscriptPanel";
import { MotionSurface } from "@/components/ui/MotionSurface";
import { Skeleton } from "@/components/ui/Skeleton";
import { useLiveTranscript } from "@/hooks/useLiveTranscript";
import { useRecorder } from "@/hooks/useRecorder";
import { analyzeAudio, createSession, getQuestions } from "@/lib/api";
import { saveAnalysis } from "@/lib/storage";
import { AnalysisResponse, Question } from "@/lib/types";

const emptyEvaluation = { strengths: [], weaknesses: [], improvements: [] };

type Status = "idle" | "recording" | "analyzing" | "done" | "error";

const scoreCards = [
  { key: "content_score", label: "Content", tone: "blue" as const },
  { key: "confidence_score", label: "Confidence", tone: "violet" as const },
  { key: "clarity_score", label: "Clarity", tone: "cyan" as const },
  { key: "grammar_score", label: "Grammar", tone: "emerald" as const },
];

function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function InterviewPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionId, setQuestionId] = useState<number | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");
  const [idealAnswer, setIdealAnswer] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [questionsLoading, setQuestionsLoading] = useState(true);

  const recorder = useRecorder();
  const liveTranscript = useLiveTranscript();

  useEffect(() => {
    getQuestions()
      .then((data) => {
        setQuestions(data);
        setQuestionId(data[0]?.id ?? null);
      })
      .catch(() => setQuestions([]))
      .finally(() => setQuestionsLoading(false));
  }, []);

  const selectedQuestion = useMemo(
    () => questions.find((question) => question.id === questionId) ?? null,
    [questionId, questions]
  );

  const prompt = selectedQuestion?.prompt ?? customQuestion;
  const isAnalyzing = status === "analyzing";
  const statusCopy =
    status === "recording"
      ? "Recording in progress"
      : status === "analyzing"
        ? "Analyzing your answer"
        : status === "done"
          ? "Feedback ready"
          : status === "error"
            ? "Needs attention"
            : "Ready to record";

  useEffect(() => {
    const audioBlob = recorder.audioBlob;
    if (!audioBlob) {
      return;
    }

    const runAnalysis = async () => {
      if (!prompt) {
        setError("Select a question or add a custom prompt first.");
        setStatus("error");
        return;
      }

      setStatus("analyzing");
      setError(null);

      try {
        const result = await analyzeAudio({
          audio: audioBlob,
          questionId: selectedQuestion?.id,
          question: prompt,
          idealAnswer,
        });
        setAnalysis(result);
        saveAnalysis({
          ...result,
          prompt,
          questionId: selectedQuestion?.id ?? null,
        });
        await createSession({
          question_id: selectedQuestion?.id ?? null,
          prompt,
          transcript: result.transcript,
          corrected_transcript: result.corrected_transcript,
          sentiment: result.sentiment,
          analysis: {
            evaluation: result.evaluation,
            similarity_score: result.similarity_score,
          },
          scores: result.scores,
          duration_seconds: result.duration_seconds,
          words_per_minute: result.words_per_minute,
          filler_words: result.filler_words,
        });
        setStatus("done");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Analysis failed. Please try again."
        );
        setStatus("error");
      }
    };

    runAnalysis();
  }, [recorder.audioBlob, prompt, selectedQuestion?.id, idealAnswer]);

  const handleRecord = async () => {
    if (recorder.isRecording) {
      recorder.stopRecording();
      liveTranscript.stop();
      setStatus("idle");
      return;
    }

    recorder.resetRecording();
    liveTranscript.reset();
    setAnalysis(null);
    setError(null);
    setStatus("recording");

    try {
      await recorder.startRecording();
      liveTranscript.start();
    } catch {
      setStatus("error");
      setError("Microphone access is required to record your answer.");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/[0.65] backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Live interview console
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Record a response and get instant coaching feedback.
          </h1>
        </div>
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/70 backdrop-blur-xl">
          {isAnalyzing ? (
            <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
          ) : status === "done" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-300" />
          ) : (
            <Activity className="h-4 w-4 text-blue-300" />
          )}
          {statusCopy}
        </div>
      </motion.header>

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.25fr_0.8fr]">
        <MotionSurface className="p-5" hover={false}>
          <div className="flex items-center gap-3">
            <MessageSquareText className="h-5 w-5 text-cyan-300" />
            <div>
              <p className="text-xs font-medium uppercase text-white/50">Question</p>
              <h2 className="text-lg font-semibold text-white">Prompt setup</h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {questionsLoading ? (
              <>
                <Skeleton className="h-12" />
                <Skeleton className="h-24" />
              </>
            ) : (
              <>
                <select
                  value={questionId ?? ""}
                  onChange={(event) =>
                    setQuestionId(
                      event.target.value ? Number(event.target.value) : null
                    )
                  }
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm"
                >
                  {questions.map((question) => (
                    <option key={question.id} value={question.id}>
                      {question.prompt}
                    </option>
                  ))}
                  <option value="">Custom question</option>
                </select>

                {!selectedQuestion ? (
                  <textarea
                    rows={4}
                    value={customQuestion}
                    onChange={(event) => setCustomQuestion(event.target.value)}
                    placeholder="Add a custom prompt for analysis"
                    className="glass-input w-full resize-none rounded-2xl px-4 py-3 text-sm"
                  />
                ) : (
                  <div className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm leading-6 text-white/75">
                    {selectedQuestion.prompt}
                  </div>
                )}

                <textarea
                  rows={4}
                  value={idealAnswer}
                  onChange={(event) => setIdealAnswer(event.target.value)}
                  placeholder="Optional: add an ideal answer for semantic scoring"
                  className="glass-input w-full resize-none rounded-2xl px-4 py-3 text-sm"
                />
              </>
            )}
          </div>
        </MotionSurface>

        <MotionSurface className="p-6 sm:p-8" hover={false}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase text-white/50">Recorder</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">
                Speak naturally
              </h2>
            </div>
            <motion.div
              animate={recorder.isRecording ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={{ duration: 1.2, repeat: recorder.isRecording ? Infinity : 0 }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-white/70"
            >
              <Timer className="h-4 w-4 text-cyan-300" />
              {formatDuration(recorder.duration)}
            </motion.div>
          </div>

          <div className="flex min-h-[20rem] flex-col items-center justify-center gap-6 py-8">
            <RecordButton isRecording={recorder.isRecording} onClick={handleRecord} />
            <div className="text-center">
              <p className="text-lg font-semibold text-white">
                {recorder.isRecording ? "Tap to finish recording" : "Tap the mic to begin"}
              </p>
              <p className="mt-2 text-sm text-white/[0.55]">
                {liveTranscript.supported
                  ? "Live transcript will appear while you speak."
                  : "Live transcript is unavailable in this browser."}
              </p>
            </div>
          </div>

          <AnimatePresence>
            {error ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mb-5 flex gap-3 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 text-sm text-rose-100"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {isAnalyzing ? (
            <div className="space-y-3 rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
                Analyzing transcript, sentiment, clarity, and answer quality
              </div>
              <Skeleton className="h-4" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ) : (
            <TranscriptPanel
              title={liveTranscript.supported ? "Live transcript" : "Live transcript unavailable"}
              text={liveTranscript.supported ? liveTranscript.transcript : ""}
              typing
            />
          )}
        </MotionSurface>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          {scoreCards.map((card) => (
            <ScoreCard
              key={card.key}
              label={card.label}
              value={analysis?.scores[card.key] ?? 0}
              tone={card.tone}
            />
          ))}
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <TranscriptPanel title="Whisper transcript" text={analysis?.transcript ?? ""} typing />
        <TranscriptPanel
          title="Grammar corrected"
          text={analysis?.corrected_transcript ?? ""}
          typing
        />
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/[0.65] backdrop-blur-xl">
              <Brain className="h-4 w-4 text-violet-300" />
              AI feedback
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white">
              Overall score {analysis?.scores.overall_score?.toFixed(1) ?? "0.0"}/10
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-white/[0.65]">
            <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
              Sentiment: {analysis?.sentiment ?? "Pending"}
            </span>
            <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
              WPM: {analysis?.words_per_minute ?? 0}
            </span>
            <span className="rounded-full border border-white/10 bg-black/30 px-4 py-2">
              Fillers: {analysis?.filler_words.total ?? 0}
            </span>
          </div>
        </div>

        <FeedbackGrid evaluation={analysis?.evaluation ?? emptyEvaluation} />
      </section>

      <MotionSurface className="p-5" hover={false}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Gauge className="h-5 w-5 text-cyan-300" />
            <span className="text-sm text-white/70">
              Tip: add an ideal answer to unlock semantic content scoring.
            </span>
          </div>
          <span className="text-sm text-white/[0.45]">
            Duration analyzed: {analysis?.duration_seconds?.toFixed(1) ?? "0.0"}s
          </span>
        </div>
      </MotionSurface>
    </div>
  );
}
