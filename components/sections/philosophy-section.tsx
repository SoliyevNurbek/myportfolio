"use client";

import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";

export function PhilosophySection() {
  const { content } = useSite();
  const philosophy = content.philosophy;
  const [beforeEmphasis, afterEmphasis] = philosophy.title.split(philosophy.emphasis);

  return (
    <section id="thinking" className="section-shell relative">
      <div className="absolute left-0 top-1/2 hidden h-64 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-accent-blue/20 to-transparent lg:block" />

      <Reveal>
        <div className="mb-16 max-w-3xl">
          <span className="section-label mb-5 inline-block">{philosophy.eyebrow}</span>
          <h2 className="text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
            {beforeEmphasis}
            <span className="gradient-text-blue">{philosophy.emphasis}</span>
            {afterEmphasis}
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-0 divide-y divide-border">
        {philosophy.items.map((item, index) => (
          <Reveal key={item.number} delay={index * 0.12}>
            <motion.div
              whileHover={{ x: 8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group grid items-start gap-6 py-10 sm:py-12 lg:grid-cols-[120px_1fr_1.2fr] lg:gap-12"
            >
              <span className="text-5xl font-black tracking-[-0.08em] text-slate-300/50 transition-colors duration-500 group-hover:text-accent-blue/40 lg:text-6xl dark:text-neutral-800">
                {item.number}
              </span>
              <h3 className="text-xl font-bold tracking-[-0.03em] text-foreground sm:text-2xl">
                {item.title}
              </h3>
              <p className="text-sm leading-8 text-muted-foreground sm:text-base">
                {item.body}
              </p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
