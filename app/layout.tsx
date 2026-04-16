import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Providers } from "@/app/providers";
import { cn } from "@/lib/utils";
import { defaultLocale, siteContent } from "@/data/translations";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

const defaultContent = siteContent[defaultLocale];

export const metadata: Metadata = {
  title: defaultContent.meta.title,
  description: defaultContent.meta.description,
  keywords: [
    "Nurbek Soliyev",
    "Machine Learning",
    "Computer Vision",
    "LLM",
    "Systems Developer",
    "Next.js portfolio"
  ],
  metadataBase: new URL("https://nurbeksoliyev.com")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={defaultLocale} className="dark" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground antialiased",
          inter.variable
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
