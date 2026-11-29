import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL } from "../lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Guardian | AI-Generated Code Governance",
    template: "%s | Guardian"
  },
  description:
    "Guardian is a local-first desktop product for small engineering teams to control AI-generated code before release with policy enforcement and human approval.",
  alternates: {
    canonical: `${SITE_URL}/en`,
    languages: {
      en: `${SITE_URL}/en`,
      tr: `${SITE_URL}/tr`,
    },
  },
  openGraph: {
    title: "Guardian | AI-Generated Code Governance",
    description:
      "Control AI-generated code before release with policy enforcement, human approval, and an auditable decision trail.",
    type: "website",
    url: SITE_URL,
    siteName: "Guardian",
    locale: "en_US",
    images: [
      {
        url: `${SITE_URL}/og?title=Guardian&description=AI-Generated%20Code%20Governance`,
        width: 1200,
        height: 630,
        alt: "Guardian - AI-Generated Code Governance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guardian | AI-Generated Code Governance",
    description:
      "Local-first release governance for small engineering teams working with AI-generated code.",
    images: [`${SITE_URL}/og?title=Guardian&description=AI-Generated%20Code%20Governance`],
  },
  verification: {
    google: "X7Ebs2nZd78TDzrvFYP_2txP8qS_LeEqJqitJlIj-rs"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#0a0a0a" },
  ],
  colorScheme: "dark light",
};

/**
 * Pass-through root layout. The `<html>` and `<body>` elements live in
 * `app/[locale]/layout.tsx`, which reads the locale from route params so every
 * page can be statically prerendered (reading request headers here would force
 * dynamic rendering for the whole site).
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
