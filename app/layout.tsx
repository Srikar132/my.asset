import type { Metadata } from "next";
import { Space_Grotesk, Unica_One, DM_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/providers/ScrollSmoothProvider";
import SiteNav from "@/components/site/SiteNav";
import TransitionProvider from "@/components/site/TransitionProvider";
import Cursor from "@/components/site/Cursor";

const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-grotesk",
});

// Condensed display face for the huge hero words (matches reference)
const display = Unica_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});

// Mono face for labels (HELLO!, tags) — matches reference
const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});



export const metadata: Metadata = {
  title: "Srikar.dev — Developer Portfolio",
  description:
    "Hey, I'm Srikar — a passionate developer crafting clean, intelligent, and impactful web applications using React, Tailwind, and Next.js.",
  keywords: [
    "Srikar",
    "Srikar.dev",
    "Portfolio",
    "React Developer",
    "Full Stack Developer",
    "Next.js",
    "Tailwind CSS",
    "AI Projects",
  ],
  authors: [{ name: "Chinthala Srikar", url: "https://srikar.dev" }],
  creator: "Srikar",
  metadataBase: new URL("https://srikar.dev"),
  openGraph: {
    title: "Srikar.dev — Developer Portfolio",
    description:
      "Explore my projects, skills, and experiments in web development, AI, and open source.",
    url: "https://srikar.dev",
    siteName: "Srikar.dev",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "Srikar.dev Portfolio Preview",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <TransitionProvider>
            <SiteNav />
            <div id="smooth-wrapper">
              <div id="smooth-content">
                {children}
              </div>
            </div>
          </TransitionProvider>
        </SmoothScrollProvider>
        <Cursor />
      </body>
    </html>
  );
}
