"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  { left: "CHF 4'000–6'000/mois", right: "390 CHF/mois" },
  { left: "Disponible 8h–17h",      right: "Disponible 24h/24" },
  { left: "Congés, maladie, vacances", right: "Toujours là" },
  { left: "Formée en semaines",     right: "Opérationnel en 5 min" },
  { left: "Accès limité aux outils", right: "Connecté à tout" },
];

export default function ComparatifScratch() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Must use fromTo — the inline clipPath on .cr-row means gsap.from() would read
        // the same value as the "to" state, making the animation a no-op.
        gsap.fromTo(
          ".cr-row",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            stagger: 0.18,
            ease: "expo.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 65%",
              end: "top 10%",
              scrub: 1,
            },
          }
        );

        gsap.to(".cr-strike", {
          scaleX: 1,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 55%",
            end: "top 5%",
            scrub: 1,
          },
        });

        return () => {};
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".cr-row", { clipPath: "inset(0 0% 0 0)" });
        gsap.set(".cr-strike", { scaleX: 1 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="max-w-2xl">
      {/* Header */}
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
          className="cr-row grid grid-cols-2 gap-px bg-[#1a1a1a]"
          style={{ clipPath: "inset(0 100% 0 0)", willChange: "clip-path" }}
        >
          <div className="bg-[#0a0a0a] px-6 py-4 flex items-center gap-3 relative">
            <span className="font-(family-name:--font-space-mono) text-[#3a3a3a] text-xs shrink-0">
              &#x2715;
            </span>
            <span className="font-(family-name:--font-dm-sans) text-[#555555] text-sm relative">
              {row.left}
              <span
                className="cr-strike absolute inset-y-1/2 left-0 w-full h-px bg-[#444] origin-left"
                style={{ transform: "scaleX(0)", willChange: "transform" }}
              />
            </span>
          </div>
          <div className="bg-[#0d0806] px-6 py-4 flex items-center gap-3">
            <span className="font-(family-name:--font-space-mono) text-[#D63F5E] text-xs shrink-0">
              &#x2713;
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
