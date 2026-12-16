import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Praveen J A — Social Media Manager & Graphic Designer",
  description:
    "Portfolio of Praveen J A: Social Media Strategy, Meta Ads, Graphic Design, Figma UI/UX, and AI-powered Content Workflows.",
  keywords: [
    "Social Media Manager",
    "Graphic Designer",
    "Meta Ads",
    "UI/UX Designer",
    "Figma",
    "Praveen J A",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#5E439F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
