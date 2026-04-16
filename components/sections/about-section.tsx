"use client";

import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Compass,
  LayoutDashboard,
  ShieldCheck,
  UtensilsCrossed,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SafeLink } from "@/components/shared/safe-link";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const directionIcons = [Bot, LayoutDashboard, UtensilsCrossed, Zap] as const;
const aboutPillarIcons = [Compass, ShieldCheck, BarChart3] as const;

export function AboutSection() {
  const { content } = useSite();
  const about = content.about;

  return (
    <section id="about" className="section-shell">
      <div className="flex flex-col gap-8">
        <Reveal>
          <SectionHeading
            eyebrow={about.eyebrow}
            title={about.title}
            description={about.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-card overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-5">
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-5 sm:p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  {about.coreLabel}
                </p>
                <p className="mt-4 text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">
                  {about.coreTitle}
                </p>

                <div className="mt-6 rounded-[1.5rem] border border-border bg-background px-5 py-5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {about.focusLabel}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {about.focusItems.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex h-full flex-col">
                <div className="neo-card h-full">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {about.cvTitle}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    {about.cvText}
                  </p>
                  <Button asChild variant="ghost" className="mt-5">
                    <SafeLink href={about.cvLink}>
                      {about.cvButton}
                      <ArrowUpRight className="size-4" />
                    </SafeLink>
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="h-full rounded-[1.75rem] border border-border bg-card p-5 sm:p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {about.directionsLabel}
                </p>
                <div className="mt-5 grid gap-3">
                  {about.directions.map((item, index) => {
                    const Icon = directionIcons[index];
                    if (!Icon) {
                      return null;
                    }

                    return (
                      <motion.div
                        key={item}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-[1.35rem] border border-border bg-background p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-card">
                            <Icon className="size-4 text-emerald-400" />
                          </div>
                          <p className="text-sm leading-6 text-foreground">{item}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="h-full rounded-[1.75rem] border border-border bg-card p-5 sm:p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {about.pillarsLabel}
                </p>
                <div className="mt-5 grid gap-3">
                  {about.pillars.map((pillar, index) => {
                    const Icon = aboutPillarIcons[index];
                    if (!Icon) {
                      return null;
                    }

                    return (
                      <motion.div
                        key={pillar.title}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-[1.35rem] border border-border bg-background p-4"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-card">
                            <Icon className="size-4 text-emerald-400" />
                          </div>
                          <div>
                            <h3 className="text-base font-semibold text-foreground">
                              {pillar.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                              {pillar.copy}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
