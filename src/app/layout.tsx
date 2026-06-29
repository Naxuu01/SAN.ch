import type { Metadata } from "next";
import { Space_Mono, DM_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import StickyMobileCTA from "@/components/StickyMobileCTA";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Swiss Agent Network — Assistant IA pour PME Romandes",
    template: "%s | Swiss Agent Network",
  },
  description:
    "Agent IA personnel pour entrepreneurs et PME de Suisse romande. Gestion emails, agenda, CRM et relances automatisées. Opérationnel en 5 min. Dès 390 CHF/mois.",
  keywords: [
    "agent IA Suisse",
    "assistant IA PME",
    "automatisation email Genève",
    "agent IA Vaud",
    "assistant virtuel Genève",
    "CRM automatisation Suisse",
    "agent IA Suisse romande",
    "automatisation PME",
  ],
  authors: [{ name: "Swiss Agent Network" }],
  creator: "Swiss Agent Network",
  publisher: "Swiss Agent Network",
  metadataBase: new URL("https://swissagentnetwork.ch"),
  openGraph: {
    type: "website",
    locale: "fr_CH",
    url: "https://swissagentnetwork.ch",
    siteName: "Swiss Agent Network",
    title: "Swiss Agent Network — Assistant IA pour PME Romandes",
    description:
      "Agent IA personnel opérationnel en 5 min. Emails, agenda, CRM automatisés. Dès 390 CHF/mois.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Swiss Agent Network — Agent IA pour PME",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Swiss Agent Network",
    description: "Agent IA personnel pour PME romandes. Dès 390 CHF/mois.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: "https://swissagentnetwork.ch",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${spaceMono.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#080808] text-[#ededed] antialiased">
        <CustomCursor />
        <GrainOverlay />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
        <StickyMobileCTA />
        <Analytics />
      </body>
    </html>
  );
}
