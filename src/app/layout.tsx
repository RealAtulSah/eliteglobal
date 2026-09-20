import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LogoCursor } from "@/components/ui/LogoCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elite Global Technology | Global IT Support & Managed Services",
  description: "Enterprise-grade IT Support, Managed Services, Cloud, and Cybersecurity for businesses worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased dark`} suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/images/cursor/cyber-arrow.webp" />
        <link rel="preload" as="image" href="/images/cursor/cyber-arrow-hover.webp" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans" suppressHydrationWarning>
        <LogoCursor />
        <SmoothScroll>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
