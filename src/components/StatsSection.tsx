"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    big: "3h",
    label: "par jour perdues sur les emails par un chef d’entreprise moyen",
  },
  {
    big: "40%",
    label: "des leads non relancés faute de temps — perdus définitivement",
  },
  {
    big: "8 sec",
    label: "pour qu’un agent traite un email de bout en bout, sans vous",
  },
];

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const screens = gsap.utils.toArray<HTMLElement>(
          ".stat-screen",
          containerRef.current
        );

        screens.forEach((screen) => {
          const big = screen.querySelector(".stat-big");
          const label = screen.querySelector(".stat-label");

          if (big) {
            gsap.from(big, {
              opacity: 0,
              scale: 0.6,
              ease: "expo.out",
              duration: 1,
              scrollTrigger: { trigger: screen, start: "top 60%" },
            });
          }

          if (label) {
            gsap.from(label, {
              opacity: 0,
              y: 20,
              ease: "power2.out",
              duration: 0.8,
              delay: 0.2,
              scrollTrigger: { trigger: screen, start: "top 60%" },
            });
          }
        });

        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {STATS.map((stat, i) => (
        <div
          key={i}
          className="stat-screen"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
          /* Dark section background set by .stat-screen CSS class */
        >
          <div className="stat-big">{stat.big}</div>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
