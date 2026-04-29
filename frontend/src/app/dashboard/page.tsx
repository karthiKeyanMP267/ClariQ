"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, CalendarClock, Gauge, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard } from "@/components/ChartCard";
import { StatCard } from "@/components/StatCard";
import { MotionSurface } from "@/components/ui/MotionSurface";
import { Skeleton } from "@/components/ui/Skeleton";
import { getDashboard } from "@/lib/api";
import { DashboardResponse } from "@/lib/types";
import { formatScoreLabel } from "@/lib/utils";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then((response) => setData(response))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Unable to load analytics.")
      )
      .finally(() => setLoading(false));
  }, []);

  const trend = useMemo(
    () =>
      (data?.trend ?? []).map((item) => ({
        ...item,
        dateLabel: formatDate(item.date),
      })),
    [data]
  );

  const averages = useMemo(() => {
    if (!data) return [];
    return Object.entries(data.averages)
      .filter(([label]) => label !== "overall_score")
      .map(([label, value]) => ({
        label: formatScoreLabel(label),
        value: Number(value),
      }));
  }, [data]);

  const sessions = data?.history ?? [];
  const latest = sessions[0];
  const averageOverall = Number(data?.averages?.overall_score ?? 0);
  const latestOverall = Number(latest?.overall_score ?? 0);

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
            <BarChart3 className="h-4 w-4 text-cyan-300" />
            Analytics dashboard
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Performance trends that make improvement obvious.
          </h1>
        </div>
      </motion.header>

      {error ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-rose-400/25 bg-rose-500/10 p-4 text-sm text-rose-100"
        >
          {error}
        </motion.div>
      ) : null}

      {loading ? (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Sessions"
              value={sessions.length}
              caption="Recorded interviews"
              icon={CalendarClock}
              numeric
            />
            <StatCard
              label="Latest overall"
              value={latestOverall}
              caption="Most recent score"
              icon={Gauge}
              numeric
            />
            <StatCard
              label="Average overall"
              value={averageOverall}
              caption="Rolling 30 sessions"
              icon={TrendingUp}
              numeric
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.35fr_0.85fr]">
            <ChartCard title="Overall score trend" eyebrow="Trajectory">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trend} margin={{ left: -18, right: 12, top: 8 }}>
                  <defs>
                    <linearGradient id="overall-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.38} />
                      <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                  <XAxis
                    dataKey="dateLabel"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 10]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "rgba(255,255,255,0.48)", fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ stroke: "rgba(96,165,250,0.38)" }}
                    contentStyle={{
                      background: "rgba(10,10,10,0.92)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 16,
                      color: "#fff",
                      boxShadow: "0 18px 60px rgba(0,0,0,0.4)",
                    }}
                    labelStyle={{ color: "rgba(255,255,255,0.66)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="overall_score"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    fill="url(#overall-gradient)"
                    activeDot={{ r: 5, fill: "#22d3ee", stroke: "#fff" }}
                    isAnimationActive
                    animationDuration={900}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Score averages" eyebrow="Skill mix">
              <div className="flex h-full flex-col justify-center gap-5">
                {averages.length === 0 ? (
                  <p className="text-sm text-white/[0.55]">
                    Complete a session to populate score averages.
                  </p>
                ) : (
                  averages.map((item, index) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-white/70">{item.label}</span>
                        <span className="font-medium text-white">{item.value.toFixed(1)}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(0, Math.min(10, item.value)) * 10}%` }}
                          transition={{
                            duration: 0.85,
                            delay: index * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-300 to-violet-400"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ChartCard>
          </div>

          <MotionSurface className="overflow-hidden p-0" hover={false}>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Activity className="h-5 w-5 text-cyan-300" />
                <h2 className="text-lg font-semibold text-white">Recent sessions</h2>
              </div>
              <span className="text-sm text-white/[0.45]">{sessions.length} total</span>
            </div>

            <div className="divide-y divide-white/10">
              {sessions.length === 0 ? (
                <p className="p-5 text-sm text-white/[0.55]">
                  No recorded sessions yet. Your interview history will appear here.
                </p>
              ) : (
                sessions.slice(0, 6).map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_auto_auto]"
                  >
                    <div>
                      <p className="line-clamp-1 text-sm font-medium text-white">
                        {session.prompt}
                      </p>
                      <p className="mt-1 text-xs text-white/[0.45]">
                        {new Date(session.created_at).toLocaleString()}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-sm text-white/70">
                      Overall {Number(session.overall_score).toFixed(1)}
                    </span>
                    <span className="rounded-full border border-blue-300/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-100">
                      {Number(session.scores.confidence_score ?? 0).toFixed(1)} confidence
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </MotionSurface>
        </>
      )}
    </div>
  );
}
