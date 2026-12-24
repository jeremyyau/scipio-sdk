import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SCIPIO SDK — Zero-Hydration Anti-Scraping Defense for React Server Components",
  description:
    "Time-based isomorphic DOM obfuscation and Markov honeypot injection for Next.js App Router. Stop AI scrapers and LLM data harvesters with 0 KB client JS and 100% SEO preservation.",
  openGraph: {
    title: "SCIPIO SDK — Zero-Hydration Anti-Scraping Defense",
    description:
      "Stop LLM scrapers without shipping JS decryption or breaking SEO. Built for React Server Components.",
    url: "https://scipio.kwokyingfai.com",
    siteName: "SCIPIO SDK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
