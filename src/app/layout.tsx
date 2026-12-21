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
    default: "DevWrapped.26 — Manual Developer Wrapped & GitHub Card Generator",
    template: "%s | DevWrapped.26",
  },
  description:
    "Create a manual dev wrapped card for 2026. Auto-fill from GitHub or manually edit commits, LeetCode stats, private repos, and tech stack icons. Free, no sign-up, zero watermarks.",
  keywords: [
    "dev wrapped manual card",
    "manual developer wrapped",
    "manual github wrapped",
    "Dev Wrapped 2026",
    "GitHub Wrapped 2026",
    "Developer Wrapped",
    "DevWrapped.26",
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
    title: "DevWrapped.26 — Manual Developer Wrapped & GitHub Card Generator",
    description:
      "Create a manual dev wrapped card for 2026. Auto-fill from GitHub or manually edit commits, LeetCode stats, private repos, and tech stack icons. Free, no sign-up, zero watermarks.",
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
    title: "DevWrapped.26 — Manual Developer Wrapped & GitHub Card Generator",
    description:
      "Create a manual dev wrapped card in seconds. GitHub auto-sync or full manual edit for LeetCode & private repos.",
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "DevWrapped.26",
  url: SITE_URL,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description:
    "Free, no-signup 2026 Developer Wrapped generator supporting both GitHub auto-fill and manual card editing for LeetCode stats, private repos, and custom themes.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070B] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}