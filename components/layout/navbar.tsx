"use client";

import { Globe2, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { useSite } from "@/components/providers/site-provider";
import { SafeLink } from "@/components/shared/safe-link";
import { Button } from "@/components/ui/button";
import { languageOptions } from "@/data/site";
import { uiContent } from "@/data/ui-translations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { content, locale, setLocale, theme, toggleTheme } = useSite();
  const ui = uiContent[locale];
  const ThemeIcon = theme === "dark" ? Moon : Sun;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="container">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 sm:px-5",
            scrolled
              ? "border-border bg-background shadow-[0_20px_80px_-20px_rgba(15,23,42,0.35)] backdrop-blur-2xl"
              : "border-transparent bg-transparent"
          )}
        >
          <SafeLink href="/" className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl border border-border bg-card text-xs font-black tracking-wider text-foreground">
              {content.hero.name
                .split(" ")
                .map((item) => item[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div className="hidden min-[420px]:block">
              <p className="text-sm font-bold tracking-[-0.02em] text-foreground">
                {content.hero.name}
              </p>
            </div>
          </SafeLink>

          <nav className="hidden items-center gap-1 md:flex">
            {content.navItems.map((item) => (
              <SafeLink
                key={item.href}
                href={item.href}
                className="rounded-lg px-4 py-2 text-[0.8rem] font-medium text-muted-foreground transition-all duration-300 hover:bg-accent-green/10 hover:text-emerald-400"
              >
                {item.label}
              </SafeLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              aria-label={content.navbar.themeLabel}
              onClick={toggleTheme}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-accent-green/35 hover:bg-accent-green/10 hover:text-emerald-400"
            >
              <ThemeIcon className="size-4" />
            </button>

            <div className="relative">
              <button
                type="button"
                aria-label={content.navbar.languageLabel}
                onClick={() => setShowLangs((value) => !value)}
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-accent-green/35 hover:bg-accent-green/10 hover:text-emerald-400"
              >
                <Globe2 className="size-4" />
              </button>

              <AnimatePresence>
                {showLangs ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-12 min-w-28 rounded-2xl border border-border bg-background p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.45)] backdrop-blur-xl"
                  >
                    {languageOptions.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLocale(item.code);
                          setShowLangs(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm",
                          locale === item.code
                            ? "bg-accent-green/10 text-emerald-400"
                            : "text-muted-foreground hover:bg-accent-green/10 hover:text-emerald-400"
                        )}
                      >
                        <span>{ui.navbar.languages[item.code]}</span>
                        {locale === item.code ? <span className="text-xs">•</span> : null}
                      </button>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Button asChild variant="ghost" size="sm">
              <SafeLink href="#contact">{content.navbar.cta}</SafeLink>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              aria-label={content.navbar.themeLabel}
              onClick={toggleTheme}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground"
            >
              <ThemeIcon className="size-4" />
            </button>
            <button
              aria-label={ui.navbar.menuToggleLabel}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="container md:hidden"
          >
            <div className="mt-3 rounded-2xl border border-border bg-background p-4 shadow-[0_32px_100px_-40px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
              <div className="space-y-1">
                {content.navItems.map((item) => (
                  <SafeLink
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-accent-green/10 hover:text-emerald-400"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </SafeLink>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3">
                {languageOptions.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-sm",
                      locale === item.code
                        ? "border-accent-green/35 bg-accent-green/10 text-emerald-400"
                        : "border-border bg-transparent text-muted-foreground"
                    )}
                  >
                    {ui.navbar.languages[item.code]}
                  </button>
                ))}
              </div>

              <div className="mt-3 border-t border-border pt-3">
                <Button asChild variant="glow" className="w-full">
                  <SafeLink href="#contact" onClick={() => setOpen(false)}>
                    {content.navbar.cta}
                  </SafeLink>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
