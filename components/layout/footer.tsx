"use client";

import { useSite } from "@/components/providers/site-provider";
import { SafeLink } from "@/components/shared/safe-link";

export function Footer() {
  const { content } = useSite();

  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">{content.hero.name}</p>
          <p className="text-xs text-muted-foreground">{content.footer.role}</p>
        </div>

        <nav className="flex flex-wrap gap-6">
          {content.navItems.map((item) => (
            <SafeLink
              key={item.href}
              href={item.href}
              className="text-xs text-muted-foreground transition-colors hover:text-emerald-400"
            >
              {item.label}
            </SafeLink>
          ))}
        </nav>

        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          © {new Date().getFullYear()} · {content.footer.rights}
        </p>
      </div>
    </footer>
  );
}
