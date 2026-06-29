import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Qui sommes-nous. Swiss Agent Network est une petite équipe basée à Genève qui construit des agents IA pour les PME romandes, avec des modèles Anthropic.",
  openGraph: {
    title: "À propos | Swiss Agent Network",
    description: "Une équipe basée à Genève qui rend l'IA concrète pour les PME.",
    images: [{ url: "/og-about.png" }],
  },
};

const values = [
  {
    name: "Transparence",
    desc: "On dit ce qu'on fait, et on fait ce qu'on dit. Pas de frais cachés, pas de discours marketing vide. Les logs de votre agent sont accessibles en temps réel.",
  },
  {
    name: "Simplicité",
    desc: "Une configuration de 30 minutes, pas 3 semaines. On s'occupe de l'intégration — vous gardez le contrôle sur ce que fait l'agent.",
  },
  {
    name: "Fiabilité",
    desc: "Si quelque chose ne marche pas, on le dit. L'agent ne remplace pas votre jugement, il l'assiste. Vous pouvez le corriger, le suspendre, le reconfigurer à tout moment.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="font-(family-name:--font-space-mono) text-xs text-[#D63F5E] uppercase tracking-widest font-bold">
              À propos
            </span>
            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl font-bold text-[#111827] mt-4 mb-6 leading-tight max-w-2xl">
              Qui sommes-nous.
            </h1>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg max-w-xl leading-relaxed">
              Une petite équipe basée à Genève qui construit des agents IA pratiques pour les PME
              romandes — sans promesses excessives.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
                Mission
              </h2>
              <p className="font-(family-name:--font-space-mono) text-2xl sm:text-3xl font-bold text-[#111827] leading-tight mb-8">
                L&apos;IA ne devrait pas nécessiter une équipe IT pour fonctionner.
              </p>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed mb-6">
                Nous avons créé Swiss Agent Network parce que les solutions IA existantes sont soit
                trop complexes, soit trop génériques pour une PME suisse. On a donc construit quelque
                chose de plus direct : un agent qui se connecte à vos outils existants et exécute des
                tâches concrètes — emails, rendez-vous, CRM, rapports.
              </p>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
                Les agents utilisent les modèles de langage d&apos;Anthropic (Claude). Ce ne sont pas
                nos modèles — nous les utilisons pour construire des automatisations utiles, fiables
                et configurables.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="border border-[#E5E7EB] divide-y divide-[#E5E7EB]">
                <div className="p-6">
                  <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                    Fondé
                  </div>
                  <div className="font-(family-name:--font-space-mono) text-[#111827] text-2xl font-bold">
                    2026
                  </div>
                  <div className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm mt-1">
                    Genève, Suisse
                  </div>
                </div>
                <div className="p-6">
                  <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                    Technologie
                  </div>
                  <div className="font-(family-name:--font-space-mono) text-[#111827] text-base font-bold">
                    Claude by Anthropic
                  </div>
                  <div className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm mt-1">
                    Modèles de langage pour les automatisations
                  </div>
                </div>
                <div className="p-6">
                  <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                    Cible
                  </div>
                  <div className="font-(family-name:--font-space-mono) text-[#111827] text-base font-bold">
                    PME romandes
                  </div>
                  <div className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm mt-1">
                    Indépendants, équipes de 2 à 50 personnes
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="py-20 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-16">
              Nos valeurs
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]">
            {values.map((v, i) => (
              <ScrollReveal key={v.name} delay={i * 0.1}>
                <div className="bg-white p-8">
                  <h3 className="font-(family-name:--font-space-mono) text-[#111827] font-bold text-base mb-4">
                    {v.name}
                  </h3>
                  <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* HÉBERGEMENT */}
      <section className="py-20 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
                Hébergement et données
              </h2>
              <p className="font-(family-name:--font-space-mono) text-xl font-bold text-[#111827] leading-tight mb-6">
                Vos données ne nous appartiennent pas.
              </p>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed mb-4">
                Les données de votre agent — historique, mémoire, logs — sont hébergées sur des
                serveurs en Europe et chiffrées avec AES-256. Nous ne vendons aucune donnée à des
                tiers.
              </p>
              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
                Vos données ne sont pas utilisées pour entraîner des modèles d&apos;IA. Si vous résiliez,
                vos données sont supprimées dans les 30 jours.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="space-y-3">
                {[
                  ["Hébergement", "Serveurs en Europe"],
                  ["Chiffrement", "AES-256 en transit et au repos"],
                  ["Rétention", "Suppression sous 30 jours après résiliation"],
                  ["Revente", "Aucune — jamais"],
                  ["Entraînement IA", "Vos données ne servent pas à entraîner des modèles"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-4 border border-[#E5E7EB] p-4"
                  >
                    <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest shrink-0">
                      {label}
                    </span>
                    <span className="font-(family-name:--font-dm-sans) text-[#111827] text-sm text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 px-6 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
              Contact
            </h2>
            <p className="font-(family-name:--font-space-mono) text-2xl font-bold text-[#111827] mb-8 max-w-lg leading-tight">
              Une question ? On répond sous 24h en semaine.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
            <ScrollReveal>
              <div className="border border-[#E5E7EB] p-6">
                <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                  Email
                </div>
                <a
                  href="mailto:info@swissagentnetwork.com"
                  className="font-(family-name:--font-dm-sans) text-[#111827] text-sm hover:text-[#D63F5E] transition-colors"
                >
                  info@swissagentnetwork.com
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="border border-[#E5E7EB] p-6">
                <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                  Téléphone
                </div>
                <a
                  href="tel:+41799547771"
                  className="font-(family-name:--font-dm-sans) text-[#111827] text-sm hover:text-[#D63F5E] transition-colors"
                >
                  +41 79 954 77 71
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="border border-[#E5E7EB] p-6">
                <div className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-3">
                  Localisation
                </div>
                <span className="font-(family-name:--font-dm-sans) text-[#111827] text-sm">
                  Genève, Suisse
                </span>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-10">
            <Link
              href="/pricing"
              className="font-(family-name:--font-dm-sans) text-sm bg-[#D63F5E] text-white px-6 py-3 font-medium hover:bg-[#bf3553] transition-colors inline-block"
            >
              Voir nos offres
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
