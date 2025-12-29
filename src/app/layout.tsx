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
  title: {
    default: "PocketFlowGo - Lightweight Workflow Engine in Go",
    template: "%s | PocketFlowGo"
  },
  description: "PocketFlowGo is a lightweight, centralized task orchestration service written in Go. Manage flows with version control, execute tasks across remote workers, and persist state securely.",
  keywords: ["Workflow Engine", "Go", "Golang", "Orchestration", "Task Management", "PocketFlowGo", "Open Source", "Workflow Automation"],
  authors: [{ name: "nuknal" }],
  creator: "nuknal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pocketflowgo.vercel.app/",
    title: "PocketFlowGo - Lightweight Workflow Engine in Go",
    description: "PocketFlowGo is a lightweight, centralized task orchestration service written in Go.",
    siteName: "PocketFlowGo",
  },
  twitter: {
    card: "summary_large_image",
    title: "PocketFlowGo - Lightweight Workflow Engine in Go",
    description: "PocketFlowGo is a lightweight, centralized task orchestration service written in Go.",
    creator: "@nuknal",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

import { ThemeProvider } from "@/components/theme-provider"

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
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
