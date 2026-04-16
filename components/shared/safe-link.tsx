import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { getSafeHref } from "@/lib/security";

type SafeLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: ComponentPropsWithoutRef<typeof Link>["onClick"];
};

export function SafeLink({ href, children, className, onClick }: SafeLinkProps) {
  const safeHref = getSafeHref(href);

  if (safeHref.startsWith("#") || safeHref.startsWith("/")) {
    return (
      <Link href={safeHref} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={safeHref}
      className={className}
      onClick={onClick}
      target={safeHref.startsWith("https://") ? "_blank" : undefined}
      rel={safeHref.startsWith("https://") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
