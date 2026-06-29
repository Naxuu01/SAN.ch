"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: 3,
    suffix: "h/jour",
    label: "perdues sur les emails et l'administratif",
  },
  {
    value: 40,
    suffix: "%",
    label: "des leads non relancés faute de temps",
  },
  {
    value: 2400,
    prefix: "CHF ",
    suffix: "/mois",
    label: "coût moyen d'une assistante administrative",
  },
];

function formatValue(
  stat: (typeof STATS)[0],
  val: number
): string {
  const rounded = Math.round(val);
  const formatted =
    rounded >= 1000 ? rounded.toLocaleString("fr-CH") : rounded.toString();
  return (stat.prefix ?? "") + formatted + stat.suffix;
}

export default function StatsGSAP() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const statRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        STATS.forEach((stat, i) => {
          const numEl = numRefs.current[i];
          const statEl = statRefs.current[i];
          if (!numEl || !statEl) return;

          // Slide + fade in on scroll entry
          gsap.from(statEl, {
            opacity: 0,
            y: 50,
            ease: "power3.out",
            scrollTrigger: {
              trigger: statEl,
              start: "top 85%",
              end: "top 55%",
              scrub: 1,
            },
          });

          // Count up synchronized to scroll
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.value,
            ease: "none",
            scrollTrigger: {
              trigger: statEl,
              start: "top 70%",
              end: "top 20%",
              scrub: 1,
            },
            onUpdate() {
              numEl.textContent = formatValue(stat, obj.val);
            },
          });
        });

        return () => {};
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        STATS.forEach((stat, i) => {
          const numEl = numRefs.current[i];
          if (numEl) numEl.textContent = formatValue(stat, stat.value);
        });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <div
      ref={sectionRef}
      className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]"
    >
      {STATS.map((stat, i) => (
        <div
          key={i}
          ref={(el) => {
            statRefs.current[i] = el;
          }}
          className="bg-[#080808] p-10 md:p-14"
          style={{ willChange: "transform, opacity" }}
        >
          <div
            className="font-(family-name:--font-space-mono) font-bold text-[#D63F5E] leading-none tabular-nums mb-4"
            style={{ fontSize: "clamp(56px, 8vw, 108px)" }}
          >
            <span
              ref={(el) => {
                numRefs.current[i] = el;
              }}
            >
              {formatValue(stat, 0)}
            </span>
          </div>
          <div className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
