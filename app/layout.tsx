import type { Metadata, Viewport } from "next";
import { brand } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.tagline,
};

export const viewport: Viewport = { themeColor: "#f1e9d6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Body text uses the device system font. Headings use Fraunces from public/fonts (see globals.css); the Latin
  // file is preloaded so headings do not flash in the fallback font.
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
