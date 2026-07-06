import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FreelancerOS AI | Premium freelancer workspace",
  description:
    "A modern freelancer operating system for proposals, pricing, CRM, task tracking, invoices, and analytics.",
  applicationName: "FreelancerOS AI",
  keywords: [
    "freelancer CRM",
    "AI proposal generator",
    "invoice generator",
    "task board",
    "freelance pricing",
  ],
  authors: [{ name: "FreelancerOS AI" }],
  openGraph: {
    title: "FreelancerOS AI",
    description:
      "All-in-one SaaS workspace for freelancers to win, manage, and invoice client work.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#07111f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
