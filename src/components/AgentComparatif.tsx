"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  { left: "CHF 4'000–6'000/mois", right: "390 CHF/mois" },
  { left: "Disponible 8h–17h", right: "Disponible 24h/24" },
  { left: "Congés, maladie, vacances", right: "Toujours là" },
  { left: "Formée en semaines", right: "Opérationnel en 5 min" },
  { left: "Accès limité aux outils", right: "Connecté à tout" },
];

export default function AgentComparatif() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".comparison-row", { opacity: 0, y: 24 });

        ScrollTrigger.batch(".comparison-row", {
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.5,
              ease: "power2.out",
            }),
          start: "top 82%",
          once: true,
        });

        return () => {};
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".comparison-row", { opacity: 1, y: 0 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="max-w-2xl">
      {/* Header row */}
      <div className="grid grid-cols-2 gap-px bg-[#1a1a1a]">
        <div className="bg-[#111111] px-6 py-3">
          <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-[10px] uppercase tracking-widest">
            Assistante classique
          </span>
        </div>
        <div className="bg-[#D63F5E] px-6 py-3">
          <span className="font-(family-name:--font-space-mono) text-white text-[10px] uppercase tracking-widest font-bold">
            Votre agent SAN
          </span>
        </div>
      </div>

      {/* Data rows */}
      {ROWS.map((row, i) => (
        <div
          key={i}
          className="comparison-row grid grid-cols-2 gap-px bg-[#1a1a1a]"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="bg-[#0a0a0a] px-6 py-4 flex items-center gap-3">
            <span className="font-(family-name:--font-space-mono) text-[#3a3a3a] text-xs shrink-0">
              ✕
            </span>
            <span className="font-(family-name:--font-dm-sans) text-[#555555] text-sm line-through decoration-[#333333]">
              {row.left}
            </span>
          </div>
          <div className="bg-[#0d0806] px-6 py-4 flex items-center gap-3">
            <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs shrink-0">
              ✓
            </span>
            <span className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm font-medium">
              {row.right}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
