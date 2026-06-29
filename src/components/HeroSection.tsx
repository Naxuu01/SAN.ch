"use client";

import { useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  { text: "> Analyse emails entrants...", type: "cmd" as const },
  { text: "3 emails non lus de prospects", type: "out" as const },
  { text: "> Création devis Jean Moreau — CHF 2'400", type: "cmd" as const },
  { text: "> Envoi en cours...", type: "cmd" as const },
  { text: "✓ Devis envoyé. RDV créé J+3.", type: "out" as const },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const lines = lineRefs.current.filter(Boolean) as HTMLElement[];
      const cta = ctaRef.current;
      if (!lines.length || !cta) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(lines, { opacity: 0, willChange: "opacity" });
          gsap.set(cta, { opacity: 0, y: 24, willChange: "transform, opacity" });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=900",
              scrub: 1.5,
              pin: true,
              pinSpacing: true,
            },
          });

          lines.forEach((line, i) => {
            tl.to(line, { opacity: 1, duration: 1 }, i * 1.3);
          });
          tl.to(cta, { opacity: 1, y: 0, duration: 0.8 }, lines.length * 1.3 + 0.2);

          return () => {};
        }
      );

      mm.add("(max-width: 767px)", () => {
        gsap.set(lines, { opacity: 1 });
        gsap.set(cta, { opacity: 1, y: 0 });
        return () => {};
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(lines, { opacity: 1 });
        gsap.set(cta, { opacity: 1, y: 0 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center pt-24 pb-16 px-6"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <div className="inline-flex items-center gap-2 border border-[#1a1a1a] px-3 py-1.5 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#D63F5E] animate-pulse" />
              <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs">
                En ligne — Suisse romande
              </span>
            </div>

            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl lg:text-6xl font-bold text-[#ededed] leading-[1.1] tracking-tight mb-6">
              Votre premier employé qui ne dort jamais.
            </h1>

            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg leading-relaxed mb-10 max-w-lg">
              Un agent IA connecté à vos outils, qui gère vos emails, vos RDV et votre CRM —
              à 390 CHF/mois.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="https://app.swissagentnetwork.ch/signup"
                className="font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white px-6 py-3.5 text-sm font-medium hover:bg-[#bf3553] transition-colors text-center"
              >
                Démarrer — 390 CHF/mois
              </a>
              <Link
                href="/contact"
                className="font-(family-name:--font-dm-sans) border border-[#2a2a2a] text-[#ededed] px-6 py-3.5 text-sm font-medium hover:border-[#6b6b6b] transition-colors text-center"
              >
                Voir une démo
              </Link>
            </div>
          </div>

          {/* Right — terminal */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-lg border border-[#1a1a1a] bg-[#0d0d0d] font-(family-name:--font-space-mono)">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-[#1a1a1a]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
                </div>
                <span className="text-[#6b6b6b] text-[10px] tracking-wider ml-2">
                  agent@san — assistant
                </span>
              </div>
              <div className="p-5 min-h-[180px] space-y-2.5">
                {LINES.map((line, i) => (
                  <div
                    key={i}
                    ref={(el) => { lineRefs.current[i] = el; }}
                    className="text-xs leading-relaxed"
                    style={{
                      color: line.type === "out" ? "#00FF85" : "#F0F0F0",
                      willChange: "opacity",
                    }}
                  >
                    {line.text}
                    {i === LINES.length - 1 && (
                      <span className="cursor-blink ml-0.5">▋</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
