"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cta-title", {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          },
        });

        gsap.from(".cta-sub", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          },
        });

        gsap.from(".cta-buttons", {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: 0.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          },
        });

        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="cta-section">
      <h2 className="cta-title">
        Prêt à avoir un assistant<br />
        qui ne prend jamais de vacances ?
      </h2>

      <p className="cta-sub">
        14 jours gratuits · Sans carte bancaire · Opérationnel en 5 min
      </p>

      <div className="cta-buttons">
        <a
          href="https://app.swissagentnetwork.ch/signup"
          className="cta-btn-primary"
        >
          Démarrer maintenant →
        </a>
        <a
          href="/contact"
          className="cta-btn-secondary"
        >
          Prendre un appel
        </a>
      </div>
    </div>
  );
}
