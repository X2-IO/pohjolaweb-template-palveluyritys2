import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SmoothScroll } from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ──────────────────────────────────────────────────────────────────────────
   METADATA — swap these placeholders when re-skinning.
   The OG image points at /opengraph-image (Next will use an opengraph-image
   file in this folder if present; drop one in or remove the `images` line).
   ────────────────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Aurora — Digital studio",
    template: "%s · Aurora",
  },
  description:
    "Strategy, design and technology from one team. We help growth companies stand out and scale online.",
  openGraph: {
    title: "Aurora — Digital studio",
    description:
      "Strategy, design and technology from one team. We help growth companies stand out and scale online.",
    type: "website",
    locale: "fi_FI",
    siteName: "Aurora",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurora — Digital studio",
    description:
      "Strategy, design and technology from one team. We help growth companies stand out and scale online.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // `lang` defaults to fi here (server render) and is updated client-side by
  // LanguageProvider to match the user's saved preference.
  return (
    <html
      lang="fi"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-bg text-fg">
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
