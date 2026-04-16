const allowedExternalHosts = new Set([
  "github.com",
  "www.github.com",
  "t.me",
  "instagram.com",
  "www.instagram.com",
  "linkedin.com",
  "www.linkedin.com",
  "upwork.com",
  "www.upwork.com"
]);

const localAssetPattern = /^\/[a-zA-Z0-9/_-]+\.(png|jpg|jpeg|webp|svg|avif)$/;

export function deepFreeze<T>(value: T): T {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);

    for (const key of Object.getOwnPropertyNames(value)) {
      const nestedValue = (value as Record<string, unknown>)[key];
      deepFreeze(nestedValue);
    }
  }

  return value;
}

export function isSafeAssetPath(path: string): boolean {
  return localAssetPattern.test(path) && !path.includes("..");
}

export function isSafeHref(href: string): boolean {
  if (href.startsWith("#")) {
    return /^#[a-z0-9-]+$/i.test(href);
  }

  if (href.startsWith("/")) {
    return /^\/[a-z0-9/_-]*$/i.test(href) && !href.includes("..");
  }

  if (href.startsWith("mailto:")) {
    return /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/i.test(href);
  }

  if (href.startsWith("tel:")) {
    return /^tel:\+?[0-9]{7,15}$/i.test(href);
  }

  try {
    const url = new URL(href);
    return url.protocol === "https:" && allowedExternalHosts.has(url.hostname);
  } catch {
    return false;
  }
}

export function getSafeHref(href: string, fallback = "#"): string {
  return isSafeHref(href) ? href : fallback;
}

export function splitImpactPoints(impact: string): string[] {
  return impact
    .split(",")
    .map((point) => point.trim())
    .filter(Boolean);
}
