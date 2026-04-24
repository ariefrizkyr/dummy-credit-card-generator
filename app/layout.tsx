import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL to your deployed origin (e.g. https://ccgen.example.com)
// so OpenGraph/Twitter tags and the canonical URL resolve correctly.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

const title = "Credit Card Generator — Free Luhn-Valid Test Card Numbers";
const description =
  "Free credit card generator for developers and QA. Generate Luhn-valid test numbers for Visa, Mastercard, JCB, American Express, UnionPay, Discover, and Diners Club — or from any 6- or 8-digit BIN. Browser-only, no sign-up, no data stored.";

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: title,
    template: "%s — Credit Card Generator",
  },
  description,
  applicationName: "Credit Card Generator",
  keywords: [
    "credit card generator",
    "test credit card numbers",
    "fake credit card generator",
    "dummy credit card numbers",
    "credit card number generator",
    "Luhn credit card generator",
    "Luhn algorithm",
    "BIN generator",
    "BIN test card",
    "Visa test card",
    "Mastercard test card",
    "JCB test card",
    "American Express test card",
    "UnionPay test card",
    "Discover test card",
    "Diners Club test card",
    "payment gateway testing",
    "QA test cards",
    "sandbox credit card",
    "card brand detection",
    "IIN prefix",
    "PAN generator",
  ],
  authors: [{ name: "Arief R Ramadhan" }],
  creator: "Arief R Ramadhan",
  alternates: SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL ?? undefined,
    siteName: "Credit Card Generator",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    site: "@ariefrizkyr",
    creator: "@ariefrizkyr",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
