"use client";

import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function ProofSection() {
  const { content } = useSite();

  return (
    <section id="proof" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow={content.proof.eyebrow}
          title={content.proof.title}
          description={content.proof.description}
        />
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {content.proof.items.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.1}>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card group relative overflow-hidden p-6 transition-all duration-300"
            >
              <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-accent-green/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400 mb-2">
                  {item.value}
                </div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground">
                  {item.description}
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
