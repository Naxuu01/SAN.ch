"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

interface Plan {
  name: string;
  monthly: number | null;
  annual: number | null;
  tagline: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  cta: string;
  ctaHref: string;
  ctaStyle?: "primary" | "secondary" | "outline";
  trial?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Starter",
    monthly: 390,
    annual: 312,
    tagline: "Idéal pour les indépendants et petites structures.",
    features: [
      "1 agent IA",
      "Mémoire contextuelle",
      "Gmail / IMAP",
      "Google Calendar",
      "Telegram ou Discord",
      "Dashboard client",
      "500 actions / mois",
      "Support email — réponse 48h",
    ],
    cta: "Démarrer l'essai gratuit",
    ctaHref: "https://app.swissagentnetwork.ch/signup",
    ctaStyle: "outline",
    trial: true,
  },
  {
    name: "Pro",
    monthly: 790,
    annual: 632,
    tagline: "Idéal pour les PME de 5 à 50 employés.",
    highlight: true,
    badge: "Le plus populaire",
    features: [
      "Tout le Starter, plus :",
      "Toutes les intégrations disponibles",
      "Google Drive, Docs et Sheets",
      "Notion",
      "CRM — HubSpot, Odoo, Salesforce",
      "Tâches planifiées et rappels",
      "Base de données externe",
      "Actions illimitées",
      "Support prioritaire — réponse 24h",
      "Onboarding 30 min inclus",
    ],
    cta: "Démarrer l'essai gratuit",
    ctaHref: "https://app.swissagentnetwork.ch/signup",
    ctaStyle: "primary",
    trial: true,
  },
  {
    name: "Full Stack",
    monthly: 1490,
    annual: 1192,
    tagline: "Idéal pour les entreprises avec plusieurs besoins.",
    features: [
      "Tout le Pro, plus :",
      "Jusqu'à 3 agents IA",
      "Microsoft 365 — Word, Excel, OneDrive",
      "Agents multi-rôles",
      "Onboarding personnalisé (2h)",
      "SLA 99.5%",
      "Support dédié — réponse < 4h",
      "Formations mensuelles incluses",
      "1 session développement / mois",
    ],
    cta: "Nous contacter",
    ctaHref: "/contact",
    ctaStyle: "outline",
  },
  {
    name: "Enterprise",
    monthly: null,
    annual: null,
    tagline: "Pour les organisations avec des besoins spécifiques.",
    features: [
      "Agents illimités",
      "Hébergement sur site possible",
      "Intégrations propriétaires",
      "SLA personnalisé",
      "Support 7j/7",
      "Formation et accompagnement dédié",
    ],
    cta: "Prendre un appel",
    ctaHref: "/contact",
    ctaStyle: "outline",
  },
];

export default function PricingPlans() {
  const [annual, setAnnual] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          ".pricing-card",
          containerRef.current
        );

        gsap.from(cards, {
          y: 80,
          opacity: 0,
          rotationX: 12,
          transformPerspective: 900,
          stagger: { each: 0.12, from: "start" },
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            end: "top 35%",
            scrub: 1,
          },
        });

        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* Toggle */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <span
          className={`font-(family-name:--font-dm-sans) text-sm transition-colors ${
            !annual ? "text-[#ededed]" : "text-[#6b6b6b]"
          }`}
        >
          Mensuel
        </span>

        <button
          onClick={() => setAnnual((v) => !v)}
          className={`relative w-12 h-6 transition-colors duration-200 shrink-0 ${
            annual ? "bg-[#D63F5E]" : "bg-[#2a2a2a]"
          }`}
          aria-label="Toggle facturation annuelle"
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white transition-all duration-200 ${
              annual ? "left-7" : "left-1"
            }`}
          />
        </button>

        <div className="flex items-center gap-2">
          <span
            className={`font-(family-name:--font-dm-sans) text-sm transition-colors ${
              annual ? "text-[#ededed]" : "text-[#6b6b6b]"
            }`}
          >
            Annuel
          </span>
          {annual && (
            <span className="font-(family-name:--font-space-mono) text-[10px] font-bold text-[#D63F5E] border border-[#D63F5E] px-1.5 py-0.5 leading-none">
              2 mois offerts
            </span>
          )}
        </div>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-[#1a1a1a]">
        {PLANS.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;

          return (
            <div
              key={plan.name}
              className="pricing-card flex flex-col p-8"
              style={{
                background: plan.highlight
                  ? "rgba(214,63,94,0.03)"
                  : "#080808",
                borderTop: plan.highlight
                  ? "2px solid #D63F5E"
                  : "none",
                transform: plan.highlight ? "scale(1.02)" : "none",
                zIndex: plan.highlight ? 1 : 0,
                willChange: "transform, opacity",
                position: "relative",
              }}
            >
              {plan.badge && (
                <div className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs font-bold uppercase tracking-widest mb-4">
                  {plan.badge}
                </div>
              )}

              <h2 className="font-(family-name:--font-space-mono) text-[#ededed] font-bold text-xl mb-3">
                {plan.name}
              </h2>

              {/* Price */}
              <div className="mb-2 h-16 flex items-end">
                {price !== null ? (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${plan.name}-${annual ? "annual" : "monthly"}`}
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.2 }}
                        className="font-(family-name:--font-space-mono) text-[#ededed] text-5xl font-bold tabular-nums"
                      >
                        {price.toLocaleString("fr-CH")}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-base ml-1.5 mb-1">
                      CHF/mois
                    </span>
                  </>
                ) : (
                  <span className="font-(family-name:--font-space-mono) text-[#ededed] text-3xl font-bold">
                    Sur devis
                  </span>
                )}
              </div>

              {annual && price !== null && (
                <p className="font-(family-name:--font-space-mono) text-[#D63F5E] text-[10px] mb-1">
                  Facturé {(price * 12).toLocaleString("fr-CH")} CHF/an
                </p>
              )}

              <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-xs leading-relaxed mb-6">
                {plan.tagline}
              </p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex gap-3 items-start">
                    <span className="text-[#D63F5E] font-(family-name:--font-space-mono) text-sm shrink-0 leading-5">
                      —
                    </span>
                    <span className="font-(family-name:--font-dm-sans) text-sm text-[#a0a0a0] leading-5">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.ctaHref.startsWith("http") ? (
                <a
                  href={plan.ctaHref}
                  className={`font-(family-name:--font-dm-sans) text-sm px-4 py-4 text-center font-medium transition-colors ${
                    plan.ctaStyle === "primary"
                      ? "bg-[#D63F5E] text-white hover:bg-[#bf3553]"
                      : "border border-[#2a2a2a] text-[#ededed] hover:border-[#6b6b6b]"
                  }`}
                >
                  {plan.cta}
                </a>
              ) : (
                <Link
                  href={plan.ctaHref}
                  className={`font-(family-name:--font-dm-sans) text-sm px-4 py-4 text-center font-medium transition-colors ${
                    plan.ctaStyle === "primary"
                      ? "bg-[#D63F5E] text-white hover:bg-[#bf3553]"
                      : "border border-[#2a2a2a] text-[#ededed] hover:border-[#6b6b6b]"
                  }`}
                >
                  {plan.cta}
                </Link>
              )}

              {plan.trial && (
                <p className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-[10px] text-center mt-3">
                  14 jours gratuits · Sans carte bancaire
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
