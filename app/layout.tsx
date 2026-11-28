import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { LenisProvider } from "@/components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vault-tp.vercel.app/"),
  title: {
    default: "The Vault | Places I'd Rather Be",
    template: "%s | The Vault",
  },
  verification: { google: "AIsWa1z2o3nSgk262N0vfNRxoKKcRw1gV59jGxLiGds" },
  description:
    "The Vault is a quiet, image-first gallery of frames I never got tired of. Spin a 3D image ring, scroll through a pill-based statement, and tap or hover through the footer. Desktop and mobile each have their own animations. Built by Taksh Patel with Next.js and Framer Motion.",
  keywords: [
    "The Vault",
    "Taksh Patel",
    "Image Gallery Website",
    "3D Image Ring",
    "Animated Landing Page",
    "Scroll Animation",
    "Framer Motion",
    "Next.js Project",
    "Creative Developer Portfolio",
    "Design Engineer",
    "Concept Art Gallery",
  ],
  authors: [{ name: "Taksh Patel", url: "https://takshpatel.vercel.app" }],
  creator: "Taksh Patel",
  publisher: "Taksh Patel",
  category: "Technology",
  openGraph: {
    type: "website",
    url: "https://vault-tp.vercel.app/",
    siteName: "The Vault",
    title: "The Vault | Places I'd Rather Be",
    description:
      "A quiet, image-first gallery of frames I never got tired of. Spin the ring, scroll the statement, and play with the footer. Different animations on desktop and mobile.",
    images: [
      {
        url: "https://res.cloudinary.com/portfolioblog/image/upload/v1795882535/Places_I_d_Rather_Be_Carousel_n1mewi.png",
        width: 1200,
        height: 630,
        alt: "The Vault: Places I'd rather be",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Vault | Places I'd Rather Be",
    description:
      "A quiet, image-first gallery of frames I never got tired of. Built with Next.js and Framer Motion.",
    images: ["https://res.cloudinary.com/portfolioblog/image/upload/v1795882535/Places_I_d_Rather_Be_Carousel_n1mewi.png"], // TODO
    creator: "@TakshPatel02",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  referrer: "origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
      </body>
    </html>
  );
}
