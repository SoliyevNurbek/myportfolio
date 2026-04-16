"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send
} from "lucide-react";
import { motion } from "framer-motion";

import { useSite } from "@/components/providers/site-provider";
import { Reveal } from "@/components/shared/reveal";
import { SafeLink } from "@/components/shared/safe-link";

const contactIcons = {
  telegram: Send,
  instagram: Instagram,
  linkedin: Linkedin,
  upwork: BriefcaseBusiness,
  phone: Phone,
  email: Mail
} as const;

export function ContactSection() {
  const { content } = useSite();
  const contact = content.contact;
  const [beforeAccent, afterAccent] = contact.title.split(contact.accent);

  return (
    <section id="contact" className="section-shell relative">
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="size-[500px] rounded-full bg-accent-green/[0.08] blur-[128px]" />
      </div>

      <Reveal>
        <div className="glass-card overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <span className="section-label mb-8 inline-block">{contact.eyebrow}</span>

              <h2 className="text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl">
                {beforeAccent}
                <span className="gradient-text-blue">{contact.accent}</span>
                {afterAccent}
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                {contact.description}
              </p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-10 text-xs text-muted-foreground"
              >
                {contact.response}
              </motion.p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {contact.channels.map((channel, index) => {
                const Icon = contactIcons[channel.key];

                return (
                  <motion.div
                    key={channel.key}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                  >
                    <SafeLink
                      href={channel.href}
                      className="group flex h-full items-start gap-4 rounded-[1.35rem] border border-border bg-background px-4 py-4 hover:-translate-y-0.5 hover:border-accent-green/35 hover:bg-accent-green/10"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card transition-all duration-300 group-hover:border-accent-green/30 group-hover:bg-accent-green/10">
                        <Icon className="size-4 text-foreground transition-colors duration-300 group-hover:text-emerald-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                          {channel.label}
                        </p>
                        <p className="mt-2 break-all text-sm font-medium text-foreground">
                          {channel.value}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
                    </SafeLink>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
