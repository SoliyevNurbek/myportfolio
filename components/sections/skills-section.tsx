"use client";

import { Bot, Database, Lightbulb, Monitor, Smartphone, Terminal } from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const capabilityIcons = [Monitor, Database, Bot, Smartphone, Terminal, Lightbulb] as const;

export function SkillsSection() {
  const { content } = useSite();

  return (
    <section id="capabilities" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow={content.capabilities.eyebrow}
          title={content.capabilities.title}
          description={content.capabilities.description}
        />
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.capabilities.items.map((cap, index) => {
          const Icon = capabilityIcons[index];

          return (
            <Reveal key={cap.category} delay={index * 0.06}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full rounded-[1.75rem] border border-border bg-card p-6 transition-all duration-300 hover:border-accent-green/45 hover:shadow-[0_20px_60px_-24px_rgba(34,197,94,0.2)]"
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:border-accent-green/40 group-hover:bg-accent-green/10">
                      <Icon className="size-4 text-muted-foreground transition-colors group-hover:text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-emerald-400">
                      {cap.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cap.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent-green/30 hover:bg-accent-green/10 hover:text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
