"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { SafeImage } from "@/components/shared/safe-image";
import { SafeLink } from "@/components/shared/safe-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const { content } = useSite();
  const hero = content.hero;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-[15%] top-[10%] size-[400px] rounded-full bg-accent-green/[0.08] blur-[120px]" />
        <div className="absolute right-[5%] top-[40%] size-[300px] rounded-full bg-accent-blue/[0.08] blur-[100px]" />
      </div>

      <div
        className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(15,23,42,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15,23,42,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px"
        }}
      />

      <div className="container pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <Badge variant="live" className="mb-6">
                <span className="mr-2 inline-block size-1 animate-pulse rounded-full bg-emerald-400" />
                {hero.status}
              </Badge>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-muted-foreground"
            >
              {hero.name}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="text-3xl font-bold leading-[1.15] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[2.75rem] xl:text-5xl"
            >
              {hero.tagline.split("\n").map((line, i) => (
                <span key={line} className="block">
                  {i === 1 ? <span className="gradient-text-blue">{line}</span> : line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="mt-6 max-w-lg text-justify text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
            >
              {hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <SafeLink href="#systems">
                  {hero.primaryCta}
                  <ArrowRight className="size-4" />
                </SafeLink>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <SafeLink href="#contact">{hero.secondaryCta}</SafeLink>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-14 hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-px bg-gradient-to-b from-border to-transparent" />
                <span className="text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground">
                  {hero.scrollLabel}
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="relative w-full md:max-w-[360px] lg:max-w-none"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent-green/12 via-accent-blue/10 to-accent-gold/8 blur-2xl" />

              <SafeImage
                src="/portrait.png"
                alt={`${hero.name} - ${hero.role}`}
                width={560}
                height={640}
                className="h-auto w-full object-cover"
                priority
              />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/90 to-transparent" />
            </div>

            <div className="absolute -bottom-3 left-3 right-3 sm:left-4 sm:right-4">
              <div className="glass-card flex items-center justify-between px-3 py-3 text-xs sm:px-4 sm:py-3">
                <div>
                  <p className="text-[0.8rem] font-semibold text-foreground">{hero.role}</p>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-right">
                  <p className="text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {hero.basedInLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {hero.basedInValue}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
