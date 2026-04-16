"use client";

import { Activity, Code2, Globe, LayoutDashboard, Layers, Rocket, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";

const accentColors: Record<number, string> = {
  0: "from-accent-green/16 to-transparent",
  1: "from-accent-violet/15 to-transparent",
  2: "from-accent-gold/10 to-transparent",
  3: "from-accent-blue/12 to-transparent"
};

const signalIcons = [Rocket, Layers, Activity, Sparkles] as const;
const bentoIcons = [Globe, Code2, Zap, LayoutDashboard] as const;

export function BentoSection() {
  const { content } = useSite();

  return (
    <section className="section-shell">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {content.bento.signals.map((stat, i) => {
            const Icon = signalIcons[i];

            return (
              <Reveal key={stat.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card group relative overflow-hidden p-5 sm:p-6"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${accentColors[i]} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                  <div className="relative space-y-3">
                    <Icon className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
                    <p className="text-3xl font-bold tracking-[-0.06em] text-foreground sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{stat.label}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {content.bento.items.map((item, i) => {
            const Icon = bentoIcons[i];
            const isLarge = item.size === "large";
            const isMedium = item.size === "medium";

            return (
              <Reveal
                key={item.id}
                delay={0.3 + i * 0.08}
                className={isLarge ? "sm:col-span-2" : isMedium ? "lg:col-span-1" : ""}
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="neo-card group h-full"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card transition-all duration-300 group-hover:border-accent-green/30 group-hover:bg-accent-green/10">
                      <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-emerald-400" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                        {item.label}
                      </p>
                      <p
                        className={`font-semibold tracking-[-0.02em] text-foreground ${isLarge ? "text-lg sm:text-xl" : "text-sm sm:text-base"}`}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
