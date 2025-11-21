import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://echoes-of-ember.com"),
  title: {
    default: "Echoes of Ember",
    template: "%s | Echoes of Ember",
  },
  description:
    "A modern Next.js application built with TypeScript, Tailwind CSS, and Framer Motion",
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
  ],
  authors: [{ name: "Echoes of Ember Team" }],
  creator: "Echoes of Ember Team",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://echoes-of-ember.com",
    title: "Echoes of Ember",
    description:
      "A modern Next.js application built with TypeScript, Tailwind CSS, and Framer Motion",
    siteName: "Echoes of Ember",
  },
  twitter: {
    card: "summary_large_image",
    title: "Echoes of Ember",
    description:
      "A modern Next.js application built with TypeScript, Tailwind CSS, and Framer Motion",
    creator: "@echoesofember",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
