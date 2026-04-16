"use client";

import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ThinkingSection() {
  const { content } = useSite();

  return (
    <section id="thinking" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow={content.thinking.eyebrow}
          title={content.thinking.title}
          description={content.thinking.description}
        />
      </Reveal>

      <Reveal delay={0.2}>
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card group relative mt-14 overflow-hidden p-8 transition-all duration-300"
        >
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-accent-blue/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="max-w-3xl">
            <blockquote className="text-lg leading-8 text-foreground font-medium">
              &ldquo;{content.thinking.quote}&rdquo;
            </blockquote>
            <div className="mt-6 space-y-4">
              {content.thinking.points.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <p className="text-sm leading-6 text-muted-foreground">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
