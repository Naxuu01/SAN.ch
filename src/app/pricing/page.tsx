import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import PricingPlans from "@/components/PricingPlans";
import PricingFAQ from "@/components/PricingFAQ";

export const metadata: Metadata = {
  title: "Tarifs agent IA — À partir de 390 CHF/mois",
  description:
    "Starter à 390 CHF/mois, Pro à 790 CHF/mois, Full Stack à 1490 CHF/mois. 14 jours gratuits sans carte bancaire. Sans engagement annuel obligatoire.",
  openGraph: {
    title: "Tarifs | Swiss Agent Network",
    description: "Dès 390 CHF/mois · 14 jours gratuits · Sans engagement.",
    images: [{ url: "/og-pricing.png" }],
  },
  alternates: { canonical: "https://swissagentnetwork.ch/pricing" },
};

const pricingJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Swiss Agent Network",
  description: "Agent IA personnel pour PME de Suisse romande",
  url: "https://swissagentnetwork.ch",
  offers: [
    {
      "@type": "Offer",
      name: "Starter",
      price: "390",
      priceCurrency: "CHF",
      description: "1 agent IA, Gmail, Calendar, Telegram. Idéal pour indépendants.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "790",
      priceCurrency: "CHF",
      description: "Toutes les intégrations, CRM, tâches planifiées. Idéal pour PME 2-10 personnes.",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Full Stack",
      price: "1490",
      priceCurrency: "CHF",
      description: "3 agents, Microsoft 365, onboarding personnalisé. Idéal pour équipes.",
      availability: "https://schema.org/InStock",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Combien coûte un agent IA pour PME en Suisse ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Swiss Agent Network propose des agents IA à partir de 390 CHF par mois pour les indépendants et PME de Suisse romande. Le plan Pro à 790 CHF inclut toutes les intégrations CRM.",
      },
    },
    {
      "@type": "Question",
      name: "En combien de temps est opérationnel un agent IA ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "L'agent est opérationnel en 5 min après l'inscription. Une session de configuration de 30 minutes suffit pour connecter vos outils (Gmail, CRM, Calendar).",
      },
    },
    {
      "@type": "Question",
      name: "Y a-t-il un essai gratuit ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. 14 jours d'essai gratuit sans carte bancaire et sans engagement. Si ça ne vous convient pas, aucune facturation.",
      },
    },
    {
      "@type": "Question",
      name: "Les données sont-elles hébergées en Suisse ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Les données sont hébergées sur des serveurs en Europe. Nous utilisons le chiffrement AES-256 pour stocker vos credentials. Conforme à la LPD suisse.",
      },
    },
    {
      "@type": "Question",
      name: "Quels outils peut connecter l'agent IA ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "L'agent se connecte à Gmail, Outlook, Google Calendar, Calendly, Notion, Google Drive, Odoo, Salesforce, Pipedrive, HubSpot, Telegram, Discord, Slack, Shopify, Bexio et votre propre base de données.",
      },
    },
    {
      "@type": "Question",
      name: "Puis-je changer de plan ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, à tout moment et sans frais. La différence de tarif est proratisée sur le mois en cours.",
      },
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="font-(family-name:--font-space-mono) text-xs text-[#D63F5E] uppercase tracking-widest font-bold">
              Pricing
            </span>
            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl font-bold text-[#111827] mt-4 mb-6 leading-tight">
              Simple. Transparent. Sans surprise.
            </h1>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg max-w-xl leading-relaxed">
              Pas de frais cachés. Pas d&apos;engagement annuel obligatoire.
              14 jours d&apos;essai gratuit sans carte bancaire.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* PLANS */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <PricingPlans />

          <ScrollReveal>
            <div className="mt-8 border border-[#E5E7EB] p-6 flex items-center gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D63F5E] shrink-0" />
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm">
                Tous les plans incluent un kick-off de 30 minutes, le dashboard client, et 14 jours
                d&apos;essai gratuit sans engagement.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              FAQ
            </h2>
            <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] max-w-xl leading-tight mb-16">
              Questions fréquentes.
            </p>
          </ScrollReveal>

          <PricingFAQ />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <div className="border border-[#E5E7EB] p-12 sm:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] mb-4">
                14 jours gratuits, sans carte de crédit.
              </h2>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm max-w-md">
                Testez votre agent IA pendant 14 jours. Si ça ne vous convient pas, aucune
                facturation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a
                href="https://app.swissagentnetwork.ch/signup"
                className="font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white px-8 py-4 text-sm font-medium hover:bg-[#bf3553] transition-colors text-center"
              >
                Démarrer l&apos;essai gratuit
              </a>
              <Link
                href="/contact"
                className="font-(family-name:--font-dm-sans) border border-[#2a2a2a] text-[#111827] px-8 py-4 text-sm font-medium hover:border-[#6b6b6b] transition-colors text-center"
              >
                Parler à un humain
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
