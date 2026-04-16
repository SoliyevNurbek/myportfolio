"use client";

import { AlertTriangle, ArrowUpRight, CheckCircle, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import { SafeLink } from "@/components/shared/safe-link";
import { Badge } from "@/components/ui/badge";
import { splitImpactPoints } from "@/lib/security";

const accentMap = {
  blue: {
    border: "group-hover:border-blue-400/40",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(59,130,246,0.25)]",
    gradient: "from-blue-500/15 via-transparent to-transparent",
    badge: "blue" as const,
    dot: "bg-blue-500"
  },
  green: {
    border: "group-hover:border-emerald-400/40",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(16,185,129,0.25)]",
    gradient: "from-emerald-500/15 via-transparent to-transparent",
    badge: "green" as const,
    dot: "bg-emerald-500"
  },
  violet: {
    border: "group-hover:border-purple-400/40",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(147,51,234,0.25)]",
    gradient: "from-purple-500/15 via-transparent to-transparent",
    badge: "violet" as const,
    dot: "bg-purple-500"
  },
  gold: {
    border: "group-hover:border-amber-400/40",
    glow: "group-hover:shadow-[0_0_80px_-20px_rgba(245,158,11,0.25)]",
    gradient: "from-amber-500/15 via-transparent to-transparent",
    badge: "gold" as const,
    dot: "bg-amber-500"
  }
};

type AccentName = keyof typeof accentMap;

type ProjectCardProps = {
  title: string;
  category: string;
  year: string;
  problem: string;
  solution: string;
  impact: string;
  stack: readonly string[];
  metrics: readonly string[];
  repoUrl: string;
  accent: AccentName;
  labels: {
    problem: string;
    solution: string;
    impact: string;
    preview: string;
    sampleMetric: string;
    repo: string;
  };
};

export function ProjectCard({
  title,
  category,
  year,
  problem,
  solution,
  impact,
  stack,
  metrics,
  repoUrl,
  accent,
  labels
}: ProjectCardProps) {
  const accentStyles = accentMap[accent];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card group relative overflow-hidden transition-all duration-500 ${accentStyles.border} ${accentStyles.glow}`}
    >
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentStyles.gradient}`} />
      <div
        className={`absolute left-0 top-0 h-40 w-40 bg-gradient-to-br ${accentStyles.gradient} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100`}
      />

      <div className="relative p-6 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.95fr]">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={accentStyles.badge}>{category}</Badge>
              <span className="rounded-full border border-border bg-card px-3 py-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {year}
              </span>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl">
                {title}
              </h3>
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                {stack.join(" • ")}
              </p>
            </div>

            <div className="space-y-5">
              <div className="group/item rounded-3xl border border-border bg-background/80 p-5 transition-all duration-300 hover:border-red-400/40 hover:bg-slate-950/95">
                <div className="mb-3 flex items-center gap-2">
                  <AlertTriangle className="size-4 text-red-500 transition-colors duration-300 group-hover/item:text-red-400" />
                  <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground transition-colors duration-300 group-hover/item:text-red-400">
                    {labels.problem}
                  </h4>
                </div>
                <p className="pl-1 text-sm leading-6 text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground/80">
                  {problem}
                </p>
              </div>
              <div className="group/item rounded-3xl border border-border bg-background/80 p-5 transition-all duration-300 hover:border-emerald-400/40 hover:bg-slate-950/95">
                <div className="mb-3 flex items-center gap-2">
                  <CheckCircle className="size-4 text-green-500 transition-colors duration-300 group-hover/item:text-green-400" />
                  <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground transition-colors duration-300 group-hover/item:text-green-400">
                    {labels.solution}
                  </h4>
                </div>
                <p className="pl-1 text-sm leading-6 text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground/80">
                  {solution}
                </p>
              </div>
              <div className="group/item rounded-3xl border border-border bg-background/80 p-5 transition-all duration-300 hover:border-blue-400/40 hover:bg-slate-950/95">
                <div className="mb-3 flex items-center gap-2">
                  <TrendingUp className="size-4 text-blue-500 transition-colors duration-300 group-hover/item:text-blue-400" />
                  <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground transition-colors duration-300 group-hover/item:text-blue-400">
                    {labels.impact}
                  </h4>
                </div>
                <ul className="space-y-3 pl-1">
                  {splitImpactPoints(impact).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-6 text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground/85"
                    >
                      <span
                        className={`mt-1 inline-flex h-2.5 w-2.5 rounded-full ${accentStyles.dot}`}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-border bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {labels.preview}
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground/90">{category}</p>
              </div>
              <div className="rounded-full border border-border bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {year}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-[1.5rem] border border-border bg-slate-900 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {labels.sampleMetric}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-foreground">124</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300">
                    <ArrowUpRight className="size-3" />
                    78%
                  </div>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600" />
                </div>
              </div>

              <div className="grid gap-3">
                {metrics.slice(0, 3).map((metric) => (
                  <div
                    key={metric}
                    className="rounded-3xl border border-border bg-slate-900 px-4 py-3 text-xs font-medium text-foreground"
                  >
                    {metric}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
          <SafeLink
            href={repoUrl}
            className="inline-flex items-center gap-2 rounded-full border border-transparent bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <ArrowUpRight className="h-4 w-4" />
            {labels.repo}
          </SafeLink>
        </div>
      </div>
    </motion.div>
  );
}
