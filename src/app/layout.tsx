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

export const metadata: Metadata = {
  title: "Portfolio | Web Developer & Designer",
  description:
    "フリーランスWebエンジニアのポートフォリオ。Next.js・TypeScript・Tailwind CSSを使ったモダンなWeb開発を提供します。",
  keywords: ["フリーランス", "Web開発", "Next.js", "TypeScript", "React", "ポートフォリオ"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
