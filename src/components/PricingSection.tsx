"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { flushSync } from "react-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "./RevealText";

gsap.registerPlugin(ScrollTrigger);

const PLANS = [
  {
    name: "Starter",
    price: { monthly: 390, annual: 312 },
    tagline: "Pour démarrer sans friction",
    idealFor: ["Indépendant", "Micro-entreprise", "Débutant IA"],
    features: ["1 agent IA", "Gmail / IMAP", "Google Calendar", "Telegram ou Discord", "500 actions / mois", "Support email 48h"],
  },
  {
    name: "Pro",
    price: { monthly: 790, annual: 632 },
    tagline: "Le plan le plus complet",
    idealFor: ["PME", "5–50 personnes", "CRM actif"],
    features: ["Tout Starter +", "Intégrations illimitées", "Drive · Docs · Sheets · Notion", "CRM — HubSpot · Odoo · SF", "Tâches planifiées", "Actions illimitées", "Support 24h · Onboarding 30min"],
    highlight: true,
  },
  {
    name: "Full Stack",
    price: { monthly: 1490, annual: 1192 },
    tagline: "Pour les organisations multi-équipes",
    idealFor: ["Entreprise", "Multi-équipes"],
    features: ["Tout Pro +", "3 agents IA", "Microsoft 365", "Agents multi-rôles", "Onboarding 2h", "SLA 99.5% · Support < 4h"],
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [annual, setAnnual] = useState(false);

  function toggle(isAnnual: boolean) {
    if (isAnnual === annual) return;

    gsap.to(".price-amount", {
      y: -20,
      opacity: 0,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        flushSync(() => setAnnual(isAnnual));
        gsap.from(".price-amount", {
          y: 20,
          opacity: 0,
          duration: 0.28,
          ease: "power2.out",
        });
      },
    });
  }

  useGSAP(
    () => {
      gsap.from(".pricing-card", {
        y: 80,
        opacity: 0,
        rotationX: 10,
        transformPerspective: 1000,
        stagger: { each: 0.15, from: "center" },
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 px-6 border-t border-[#E5E7EB] bg-[#111827]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
            Pricing
          </h2>
          <RevealText
            as="p"
            className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#F9FAFB] max-w-xl leading-tight mb-8"
          >
            Simple. Transparent. Sans surprise.
          </RevealText>

          {/* Annual / monthly toggle */}
          <div className="pricing-toggle">
            <button
              className={`pricing-toggle-btn${!annual ? " active" : ""}`}
              onClick={() => toggle(false)}
            >
              Mensuel
            </button>
            <div
              className={`pricing-toggle-track${annual ? " active" : ""}`}
              role="switch"
              aria-checked={annual}
              tabIndex={0}
              onClick={() => toggle(!annual)}
              onKeyDown={(e) => e.key === "Enter" && toggle(!annual)}
            >
              <div className={`pricing-toggle-thumb${annual ? " active" : ""}`} />
            </div>
            <button
              className={`pricing-toggle-btn${annual ? " active" : ""}`}
              onClick={() => toggle(true)}
            >
              Annuel{" "}
              <span className="pricing-badge-annual">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(255,255,255,0.08)]">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`pricing-card p-8 flex flex-col ${
                plan.highlight
                  ? "bg-white border-t-2 border-t-[#D63F5E]"
                  : "bg-[#1F2937]"
              }`}
            >
              {plan.highlight && (
                <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs font-bold uppercase tracking-widest mb-4">
                  Le plus populaire
                </span>
              )}
              <h3 className={`font-(family-name:--font-space-mono) font-bold text-lg mb-2 ${plan.highlight ? "text-[#111827]" : "text-[#F9FAFB]"}`}>
                {plan.name}
              </h3>
              <div className={`font-(family-name:--font-space-mono) text-4xl font-bold mb-1 flex items-baseline gap-1 ${plan.highlight ? "text-[#111827]" : "text-[#F9FAFB]"}`}>
                <span className="price-amount">
                  {annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className={`text-base font-normal ${plan.highlight ? "text-[#6B7280]" : "text-[#9CA3AF]"}`}>CHF/mois</span>
              </div>
              {annual && (
                <p className="font-(family-name:--font-dm-sans) text-[#D63F5E] text-xs mb-1">
                  Facturé annuellement
                </p>
              )}
              <p className={`font-(family-name:--font-dm-sans) text-xs mb-4 ${plan.highlight ? "text-[#6B7280]" : "text-[#9CA3AF]"}`}>
                {plan.tagline}
              </p>
              <div className="flex flex-wrap gap-1 mb-6">
                {plan.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className={`font-(family-name:--font-space-mono) text-[10px] px-2 py-0.5 border ${plan.highlight ? "border-[#E5E7EB] text-[#6B7280]" : "border-[rgba(255,255,255,0.12)] text-[#9CA3AF]"}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <ul className="space-y-2 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`font-(family-name:--font-dm-sans) text-sm flex gap-2 ${plan.highlight ? "text-[#374151]" : "text-[#E0E0E0]"}`}
                  >
                    <span className="text-[#D63F5E] shrink-0">—</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="https://app.swissagentnetwork.ch/signup"
                className={`font-(family-name:--font-dm-sans) text-sm px-4 py-3 text-center font-medium transition-colors ${
                  plan.highlight
                    ? "bg-[#D63F5E] text-white hover:bg-[#bf3553]"
                    : "border border-[rgba(255,255,255,0.15)] text-[#F9FAFB] hover:border-[rgba(255,255,255,0.4)]"
                }`}
              >
                Démarrer
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/pricing"
            className="font-(family-name:--font-dm-sans) text-sm text-[#6b6b6b] hover:text-[#ededed] transition-colors underline underline-offset-4"
          >
            Voir tous les plans et détails →
          </Link>
        </div>
      </div>
    </section>
  );
}
