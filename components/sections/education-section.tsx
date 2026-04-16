"use client";

import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SafeImage } from "@/components/shared/safe-image";
import { SectionHeading } from "@/components/shared/section-heading";

export function EducationSection() {
  const { content } = useSite();
  const education = content.education;

  return (
    <section id="education" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
        <Reveal>
          <SectionHeading
            eyebrow={education.eyebrow}
            title={education.title}
            description={education.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-[2rem] border border-border bg-card p-6 transition-all duration-300 sm:p-8"
          >
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-green/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="mb-6 flex items-start gap-4 sm:gap-5">
              {education.universityLogo ? (
                <div className="relative shrink-0">
                  <div className="flex size-16 items-center justify-center rounded-xl border border-border/50 bg-card p-2 sm:size-20">
                    <SafeImage
                      src={education.universityLogo}
                      alt={education.university}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              ) : null}

              <div className="min-w-0 flex-1">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  {education.universityLabel}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-xl">
                  {education.university}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{education.field}</p>
              </div>
            </div>

            <div className="mb-6 space-y-3 border-b border-border/50 pb-6">
              {education.focuses.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <p className="text-sm leading-6 text-foreground">{item}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {education.statusLabel}
              </p>
              <p className="text-sm italic leading-6 text-muted-foreground">
                &ldquo;{education.footer}&rdquo;
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
