"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    number: "01",
    category: "Emails",
    tag: "Gmail + Telegram",
    user: "Résume mes emails non lus",
    agent:
      "8 emails non lus. 3 leads prioritaires : Dubois (devis urgent), Martin (relance J+7), Rossi (question produit). 2 urgences signalées. Brief envoyé sur Telegram.",
  },
  {
    number: "02",
    category: "Devis",
    tag: "Gmail + Google Calendar",
    user: "Crée un devis pour Jean Moreau — CHF 2'400",
    agent:
      "Devis #2024-089 créé pour j.moreau@gmail.com. Montant : CHF 2'400. Envoyé par email. RDV de suivi ajouté dans Calendar le 15 janvier à 10h.",
  },
  {
    number: "03",
    category: "Relances",
    tag: "HubSpot",
    user: "Planifie un suivi pour tous mes deals ouverts",
    agent:
      "7 deals ouverts dans HubSpot. Relances créées : 3 cette semaine, 4 la semaine prochaine. Priorités : Moreau (chaud), Blanc (en attente de devis). Aucune action requise.",
  },
  {
    number: "04",
    category: "Brief quotidien",
    tag: "Telegram",
    user: "Envoie-moi un brief chaque matin à 8h",
    agent:
      "Brief quotidien configuré pour 08h00. Contenu : emails urgents, RDV du jour, leads à rappeler, paiements en retard. Premier envoi demain matin.",
  },
];

export default function AgentHorizontalDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(
            ".demo-panel",
            containerRef.current
          );
          if (!panels.length || !containerRef.current) return () => {};

          gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              pin: true,
              scrub: 1,
              end: () =>
                "+=" +
                (containerRef.current?.offsetWidth ?? window.innerWidth) *
                  (panels.length - 1),
              snap: {
                snapTo: 1 / (panels.length - 1),
                duration: { min: 0.2, max: 0.5 },
                ease: "power1.inOut",
              },
            },
          });

          return () => {};
        }
      );

      return () => mm.revert();
    },
    { scope: outerRef }
  );

  return (
    <section ref={outerRef} className="border-t border-[#1a1a1a]">
      {/* Section header — always visible, not pinned */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        <div className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-4">
          Ce que fait l&apos;agent
        </div>
        <p className="font-(family-name:--font-space-mono) text-3xl sm:text-4xl font-bold text-[#ededed] max-w-2xl leading-tight">
          Dites-lui ce que vous voulez. Il le fait.
        </p>
        <p className="hidden lg:block font-(family-name:--font-dm-sans) text-[#3a3a3a] text-xs mt-4">
          Faites défiler pour explorer
        </p>
      </div>

      {/* Desktop horizontal scroll */}
      <div
        ref={containerRef}
        className="hidden lg:block overflow-hidden"
        style={{ height: "100vh" }}
      >
        <div className="flex flex-nowrap h-full">
          {PANELS.map((panel, i) => (
            <div
              key={i}
              className="demo-panel shrink-0 h-full flex items-center px-8 xl:px-16"
              style={{ width: "100vw", willChange: "transform" }}
            >
              <div className="max-w-4xl mx-auto w-full">
                {/* Panel header */}
                <div className="flex items-center gap-4 mb-10">
                  <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-3xl font-bold tabular-nums">
                    {panel.number}
                  </span>
                  <div>
                    <div className="font-(family-name:--font-space-mono) text-[#ededed] text-sm font-bold uppercase tracking-widest">
                      {panel.category}
                    </div>
                    <div className="font-(family-name:--font-space-mono) text-[#3a3a3a] text-[10px] tracking-wider mt-0.5">
                      {panel.tag}
                    </div>
                  </div>
                </div>

                {/* Conversation */}
                <div className="space-y-4">
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="max-w-[60%] bg-[#1a1a1a] border border-[#2a2a2a] px-5 py-3.5">
                      <div className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm leading-relaxed">
                        {panel.user}
                      </div>
                    </div>
                  </div>

                  {/* Agent response */}
                  <div className="flex justify-start">
                    <div className="max-w-[70%] bg-[#0a0a0a] border border-[#1a1a1a] px-5 py-3.5">
                      <div className="font-(family-name:--font-space-mono) text-[#00FF85] text-[11px] font-bold uppercase tracking-widest mb-2 opacity-60">
                        agent
                      </div>
                      <div className="font-(family-name:--font-dm-sans) text-[#a0a0a0] text-sm leading-relaxed">
                        {panel.agent}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile / tablet — stacked */}
      <div className="block lg:hidden px-6 py-16 max-w-2xl mx-auto space-y-8">
        {PANELS.map((panel, i) => (
          <div key={i} className="border border-[#1a1a1a]">
            <div className="border-b border-[#1a1a1a] px-6 py-3 flex items-center gap-3">
              <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-sm font-bold">
                {panel.number}
              </span>
              <span className="font-(family-name:--font-space-mono) text-[#ededed] text-xs font-bold uppercase tracking-widest">
                {panel.category}
              </span>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-end">
                <div className="bg-[#1a1a1a] px-4 py-3 max-w-[85%]">
                  <div className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm leading-relaxed">
                    {panel.user}
                  </div>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] px-4 py-3 max-w-[90%]">
                  <div className="font-(family-name:--font-space-mono) text-[#00FF85] text-[10px] font-bold uppercase tracking-widest mb-1.5 opacity-60">
                    agent
                  </div>
                  <div className="font-(family-name:--font-dm-sans) text-[#a0a0a0] text-sm leading-relaxed">
                    {panel.agent}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
