import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import AgentDayDemo from "@/components/AgentDayDemo";
import ComparatifScratch from "@/components/ComparatifScratch";
import IntegrationLogo from "@/components/IntegrationLogo";

export const metadata: Metadata = {
  title: "Votre assistant personnel IA — Disponible 24h/24",
  description:
    "Il gère vos emails, votre agenda, vos relances et votre CRM pendant que vous vous concentrez sur l'essentiel. Opérationnel en 5 min — 390 CHF/mois.",
  openGraph: {
    title: "Votre assistant personnel IA | Swiss Agent Network",
    description:
      "Il gère vos emails, votre agenda, vos relances et votre CRM. Disponible 24h/24 — 390 CHF/mois.",
    images: [{ url: "/og-agents.png" }],
  },
};

const dayTasks = [
  {
    moment: "Le matin",
    tasks: [
      "Il résume vos emails non lus",
      "Il vous brief sur vos RDV du jour",
      "Il vous signale les urgences à traiter",
    ],
  },
  {
    moment: "Dans la journée",
    tasks: [
      "Il répond aux emails simples à votre place",
      "Il crée et envoie des devis depuis votre CRM",
      "Il prend des RDV dans votre agenda",
      "Il relance vos prospects sans que vous y pensiez",
      "Il ajoute des notes dans votre CRM après chaque interaction",
    ],
  },
  {
    moment: "Le soir",
    tasks: [
      "Il archive et classe vos emails",
      "Il prépare votre to-do pour le lendemain",
      "Il envoie les rappels de paiement en retard",
    ],
  },
];

const integrations = [
  {
    name: "Gmail",
    initials: "Gm",
    color: "#EA4335",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/96px-Gmail_icon_%282020%29.svg.png",
  },
  {
    name: "Google Calendar",
    initials: "GC",
    color: "#4285F4",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Calendar_icon_%282020%29.svg/96px-Google_Calendar_icon_%282020%29.svg.png",
  },
  {
    name: "Calendly",
    initials: "Cy",
    color: "#006BFF",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Calendly-logo-1.svg/96px-Calendly-logo-1.svg.png",
  },
  {
    name: "Telegram",
    initials: "Tg",
    color: "#26A5E4",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Telegram_logo.svg/96px-Telegram_logo.svg.png",
  },
  {
    name: "HubSpot",
    initials: "HS",
    color: "#FF7A59",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/HubSpot_Logo.svg/96px-HubSpot_Logo.svg.png",
  },
  {
    name: "Odoo",
    initials: "Od",
    color: "#A24689",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Odoo_logo.svg/96px-Odoo_logo.svg.png",
  },
  {
    name: "Salesforce",
    initials: "SF",
    color: "#00A1E0",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/96px-Salesforce.com_logo.svg.png",
  },
  {
    name: "Google Drive",
    initials: "GD",
    color: "#FBBC04",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Google_Drive_icon_%282020%29.svg/96px-Google_Drive_icon_%282020%29.svg.png",
  },
];

const steps = [
  {
    number: "01",
    title: "On configure votre agent",
    description:
      "Un appel de 30 minutes. On définit votre style, vos priorités, et comment vous voulez qu'il communique avec vos contacts.",
  },
  {
    number: "02",
    title: "On connecte vos outils",
    description:
      "Gmail, Calendar, CRM — connexion OAuth en moins d'une heure. Pas de code, pas d'IT.",
  },
  {
    number: "03",
    title: "Il commence à travailler",
    description:
      "Opérationnel en 5 min. Vous validez ses premières actions, il apprend vite.",
  },
];

export default function AgentsPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="font-(family-name:--font-space-mono) text-xs text-[#D63F5E] uppercase tracking-widest font-bold">
              Agent personnel
            </span>
            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl font-bold text-[#111827] mt-4 mb-6 leading-tight max-w-2xl">
              Votre assistant personnel. Disponible 24h/24.
            </h1>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg max-w-xl leading-relaxed mb-10">
              Il gère vos emails, votre agenda, vos relances et votre CRM pendant que vous vous
              concentrez sur l&apos;essentiel.
            </p>
            <a
              href="https://app.swissagentnetwork.ch/signup"
              className="inline-block font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white px-8 py-4 text-sm font-medium hover:bg-[#bf3553] transition-colors"
            >
              Démarrer — 390 CHF/mois
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* CE QU'IL FAIT POUR VOUS */}
      <section className="py-24 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              Ce qu&apos;il fait pour vous
            </h2>
            <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] max-w-xl leading-tight mb-16">
              Il travaille pendant que vous travaillez — et aussi quand vous dormez.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]">
            {dayTasks.map((block, i) => (
              <ScrollReveal key={block.moment} delay={i * 0.1}>
                <div className="bg-white p-8 h-full">
                  <div className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs font-bold uppercase tracking-widest mb-6">
                    {block.moment}
                  </div>
                  <ul className="space-y-4">
                    {block.tasks.map((task) => (
                      <li key={task} className="flex gap-3 items-start">
                        <span className="text-[#D63F5E] shrink-0 mt-0.5 font-(family-name:--font-space-mono)">
                          —
                        </span>
                        <span className="font-(family-name:--font-dm-sans) text-sm text-[#a0a0a0] leading-relaxed">
                          {task}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARATIF */}
      <section className="py-24 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              Comparatif
            </h2>
            <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] max-w-xl leading-tight mb-16">
              Comme un vrai assistant, en mieux.
            </p>
          </ScrollReveal>

          <ComparatifScratch />
        </div>
      </section>

      {/* IL PARLE COMME VOUS */}
      <section className="py-24 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <ScrollReveal>
              <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
                Il parle comme vous
              </h2>
              <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] leading-tight mb-10">
                Vos contacts ne voient pas la différence.
              </p>

              <div className="space-y-6">
                {[
                  "Votre agent apprend votre style, votre vocabulaire, vos habitudes.",
                  "Il vouvoie vos clients si vous vouvoiez. Il est direct si vous êtes direct.",
                  "Après quelques jours, vos contacts ne voient pas la différence.",
                ].map((text) => (
                  <div key={text} className="flex gap-4 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D63F5E] shrink-0 mt-2" />
                    <p className="font-(family-name:--font-dm-sans) text-[#a0a0a0] text-sm leading-relaxed">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <AgentDayDemo />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* INTÉGRATIONS */}
      <section className="py-24 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              Intégrations
            </h2>
            <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] max-w-xl leading-tight mb-12">
              Connecté à vos outils en moins d&apos;une heure.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-wrap gap-3">
              {integrations.map(({ name, initials, color, logoUrl }) => (
                <div
                  key={name}
                  className="border border-[#E5E7EB] px-4 py-3 hover:border-[#E5E7EB] transition-colors duration-200 flex items-center gap-3"
                >
                  <IntegrationLogo
                    name={name}
                    logoUrl={logoUrl}
                    initials={initials}
                    color={color}
                  />
                  <span className="font-(family-name:--font-space-mono) text-[#555555] text-xs">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="mt-8">
            <Link
              href="/integrations"
              className="font-(family-name:--font-dm-sans) text-sm text-[#6b6b6b] hover:text-[#111827] transition-colors underline underline-offset-4"
            >
              Voir toutes les intégrations disponibles →
            </Link>
          </div>
        </div>
      </section>

      {/* COMMENT ON DÉMARRE */}
      <section className="py-24 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              Comment on démarre
            </h2>
            <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#111827] max-w-xl leading-tight mb-16">
              Opérationnel en 5 min.
            </p>
          </ScrollReveal>

          <div className="relative">
            <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px bg-[#1a1a1a]" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-0">
              {steps.map((step, i) => (
                <ScrollReveal key={step.number} delay={i * 0.15}>
                  <div className="md:px-8 relative">
                    <div className="relative z-10 mb-8 inline-block bg-white pr-4">
                      <span className="font-(family-name:--font-space-mono) text-5xl font-bold text-[#D63F5E] leading-none">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-(family-name:--font-space-mono) text-[#111827] font-bold text-base mb-4">
                      {step.title}
                    </h3>
                    <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AUTRES AGENTS */}
      <section className="py-12 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm">
            <span className="font-(family-name:--font-space-mono) text-[#111827] text-xs font-bold mr-3">
              Besoins spécifiques ?
            </span>
            Agents sur mesure disponibles pour le support client, la prospection ou la gestion
            administrative.{" "}
            <Link
              href="/contact"
              className="text-[#111827] hover:text-[#D63F5E] transition-colors underline underline-offset-4"
            >
              Nous contacter pour un agent personnalisé
            </Link>
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="border border-[#E5E7EB] p-12 sm:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h2 className="font-(family-name:--font-space-mono) text-2xl sm:text-3xl font-bold text-[#111827] mb-3 max-w-lg leading-tight">
                Prêt à avoir un assistant qui ne prend jamais de vacances ?
              </h2>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm">
                Kick-off en 30 min. Opérationnel en 5 min.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a
                href="https://app.swissagentnetwork.ch/signup"
                className="font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white px-8 py-4 text-sm font-medium hover:bg-[#bf3553] transition-colors text-center"
              >
                Démarrer maintenant
              </a>
              <Link
                href="/contact"
                className="font-(family-name:--font-dm-sans) border border-[#E5E7EB] text-[#111827] px-8 py-4 text-sm font-medium hover:border-[#374151] transition-colors text-center"
              >
                Voir une démo d&apos;abord
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
