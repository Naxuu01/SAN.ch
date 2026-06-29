import type { Metadata } from "next";
import HeroIntro from "@/components/HeroIntro";
import TickerBanner from "@/components/TickerBanner";
import StatsSection from "@/components/StatsSection";
import SocialProofLogos from "@/components/SocialProofLogos";
import FeaturesScroll from "@/components/FeaturesScroll";
import DemoChat from "@/components/DemoChat";
import DemoAgent from "@/components/DemoAgent";
import TestimonialsSection from "@/components/TestimonialsSection";
import IntegrationConstellation from "@/components/IntegrationConstellation";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import LeadsForm from "@/components/LeadsForm";

export const metadata: Metadata = {
  title: "Swiss Agent Network — Votre assistant IA personnel, opérationnel en 15 minutes",
  description:
    "Il répond à vos emails, gère votre agenda, relance vos prospects et met à jour votre CRM. Pour les PME romandes. Dès 390 CHF/mois. 14 jours gratuits.",
  alternates: { canonical: "https://swissagentnetwork.ch" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Swiss Agent Network",
  description:
    "Agent IA personnel pour entrepreneurs et PME de Suisse romande. Gestion automatisée des emails, agenda, CRM et relances.",
  url: "https://swissagentnetwork.ch",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "390",
    highPrice: "1490",
    priceCurrency: "CHF",
    offerCount: "3",
  },
  featureList: [
    "Gestion automatique des emails",
    "Synchronisation Google Calendar",
    "Intégration CRM (Odoo, Salesforce, HubSpot)",
    "Relances prospects automatiques",
    "Création et envoi de devis",
    "Notifications Telegram",
  ],
  provider: {
    "@type": "Organization",
    name: "Swiss Agent Network",
    url: "https://swissagentnetwork.ch",
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@swissagentnetwork.com",
      telephone: "+41799547771",
      contactType: "customer service",
      areaServed: "CH",
      availableLanguage: "fr",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 46.8182,
        longitude: 8.2275,
      },
      description: "Suisse romande",
    },
  },
};

export default function Home() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero */}
      <HeroIntro />

      {/* 2. Ticker */}
      <TickerBanner />

      {/* 3. Stats — 3 × cinematic numbers */}
      <StatsSection />

      {/* 4. Social proof — logo ticker */}
      <SocialProofLogos />

      {/* 5. Features — pinned scroll with chat bubbles */}
      <FeaturesScroll />

      {/* 6. Interactive demo chat */}
      <div id="demo">
        <DemoChat />
      </div>

      {/* 7. Demo agent — tabs */}
      <DemoAgent />

      {/* 8. Integrations */}
      <section
        style={{
          padding: "120px 80px",
          borderTop: "1px solid #E5E7EB",
          background: "#FFFFFF",
        }}
      >
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#D63F5E",
              marginBottom: 16,
            }}
          >
            Intégrations
          </p>
          <h2
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "clamp(24px, 3vw, 40px)",
              fontWeight: 700,
              color: "#111827",
              margin: "0 0 64px",
              maxWidth: 480,
              lineHeight: 1.2,
            }}
          >
            Connecté à vos outils en moins de 5 minutes.
          </h2>
          <IntegrationConstellation />
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 13,
              color: "#9CA3AF",
              marginTop: 24,
            }}
          >
            + votre propre base de données sur demande
          </p>
          <div style={{ marginTop: 12 }}>
            <a
              href="/integrations"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: "#6B7280",
                textDecoration: "underline",
                textUnderlineOffset: 4,
              }}
            >
              Voir toutes les intégrations →
            </a>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <TestimonialsSection />

      {/* 10. Pricing */}
      <PricingSection />

      {/* 11. CTA Final */}
      <CTASection />

      {/* 12. Leads form */}
      <LeadsForm />
    </>
  );
}
