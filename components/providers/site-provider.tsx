"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

import {
  defaultLocale,
  defaultTheme,
  siteContent,
  type Locale,
  type ThemeMode
} from "@/data/translations";

type SiteContextValue = {
  locale: Locale;
  theme: ThemeMode;
  setLocale: (locale: Locale) => void;
  toggleTheme: () => void;
  content: (typeof siteContent)[Locale];
};

const SiteContext = createContext<SiteContextValue | null>(null);

const THEME_KEY = "portfolio-theme";
const LOCALE_KEY = "portfolio-locale";

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [theme, setTheme] = useState<ThemeMode>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_KEY) as ThemeMode | null;
    const storedLocale = window.localStorage.getItem(LOCALE_KEY) as Locale | null;

    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }

    if (storedLocale && storedLocale in siteContent) {
      setLocale(storedLocale);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    window.localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  }, [mounted, theme]);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    window.localStorage.setItem(LOCALE_KEY, locale);
    document.documentElement.lang = locale;
  }, [mounted, locale]);

  const value = useMemo(
    () => ({
      locale,
      theme,
      setLocale,
      toggleTheme: () =>
        setTheme((current) => (current === "dark" ? "light" : "dark")),
      content: siteContent[locale]
    }),
    [locale, theme]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);

  if (!context) {
    throw new Error("useSite must be used within SiteProvider");
  }

  return context;
}
