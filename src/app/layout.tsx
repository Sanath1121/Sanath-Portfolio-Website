import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolio.profile.name} — ${portfolio.profile.role}`,
  description: portfolio.profile.headline,
  keywords: [
    "V. Sanath Chandra",
    "AI Engineer",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Multi-Agent Systems",
    "Vertex AI",
    "FastAPI",
    "Anurag University",
  ],
  authors: [{ name: portfolio.profile.name }],
  openGraph: {
    title: `${portfolio.profile.name} — ${portfolio.profile.role}`,
    description: portfolio.profile.headline,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#141414",
              border: "1px solid #262626",
              color: "#F5F5F5",
              fontFamily: "var(--font-geist-sans), sans-serif",
            },
            classNames: {
              description: "text-[#A3A3A3]",
              icon: "text-[#10B981]",
            },
          }}
        />
      </body>
    </html>
  );
}
