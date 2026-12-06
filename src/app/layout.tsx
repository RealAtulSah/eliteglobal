import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LogoCursor } from "@/components/ui/LogoCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eliteglobal-flax.vercel.app"),
  title: {
    default: "Elite Global Technology | Global IT Support & Managed Services",
    template: "%s | Elite Global Technology",
  },
  description: "Enterprise-grade IT Support, Managed Services, Cloud, and Cybersecurity for businesses worldwide. 24x7 proactive infrastructure monitoring and certified engineers.",
  applicationName: "Elite Global Technology",
  keywords: [
    "IT Support",
    "Managed IT Services",
    "Cloud Solutions",
    "Cybersecurity",
    "Network Management",
    "Hardware Support",
    "Software Support",
    "Elite Global",
  ],
  authors: [{ name: "Elite Global Technology" }],
  creator: "Elite Global Technology",
  publisher: "Elite Global Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eliteglobal-flax.vercel.app",
    title: "Elite Global Technology | Global IT Support & Managed Services",
    description: "Enterprise-grade IT Support, Managed Services, Cloud, and Cybersecurity for businesses worldwide.",
    siteName: "Elite Global Technology",
    images: [
      {
        url: "/images/elite-global-brand-logo.png",
        width: 500,
        height: 409,
        alt: "Elite Global IT Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Global Technology | Global IT Support & Managed Services",
    description: "Enterprise-grade IT Support, Managed Services, Cloud, and Cybersecurity for businesses worldwide.",
    images: ["/images/elite-global-brand-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/cursor/cyber-arrow.webp?v=2"
          media="(hover: hover) and (pointer: fine)"
        />
        <link
          rel="preload"
          as="image"
          href="/images/cursor/cyber-arrow-hover.webp?v=2"
          media="(hover: hover) and (pointer: fine)"
        />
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
