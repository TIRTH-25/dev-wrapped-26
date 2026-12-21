import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://dev-wrapped-26.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DevWrapped.26 — 2026 GitHub & Developer Wrap Card Generator",
    template: "%s | DevWrapped.26",
  },
  description:
    "Free, no-signup 2026 Developer Wrapped card generator. Auto-fill from GitHub or manually add LeetCode, private repos, and tech stack icons.",
  keywords: [
    "Dev Wrapped 2026",
    "GitHub Wrapped 2026",
    "Developer Wrapped",
    "coding stats card",
    "year in code",
    "Next.js",
  ],
  authors: [{ name: "Tirth Patel", url: "https://github.com/TIRTH-25" }],
  creator: "@TIRTH-25",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "DevWrapped.26",
    title: "DevWrapped.26 — 2026 GitHub & Developer Wrap Card Generator",
    description:
      "Free, no-signup 2026 Developer Wrapped card generator. Auto-fill from GitHub or manually add LeetCode, private repos, and tech stack icons.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DevWrapped.26 Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevWrapped.26 — 2026 GitHub & Developer Wrap Card Generator",
    description:
      "Create a shareable 2026 developer wrap card in seconds. GitHub auto-sync or manual edit.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "2XiUwf45SWlWI1FiuIGvu8YVZddF1IrJ9I0JnOKxpc0",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070B] text-white">
        {children}
      </body>
    </html>
  );
}