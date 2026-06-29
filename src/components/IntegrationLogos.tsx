"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const integrations = [
  { name: "Gmail", color: "#EA4335" },
  { name: "Google Calendar", color: "#4285F4" },
  { name: "Notion", color: "#FFFFFF" },
  { name: "HubSpot", color: "#FF7A59" },
  { name: "Odoo", color: "#A24689" },
  { name: "Salesforce", color: "#00A1E0" },
  { name: "Telegram", color: "#26A5E4" },
  { name: "Slack", color: "#E01E5A" },
  { name: "Google Drive", color: "#FBBC04" },
  { name: "Calendly", color: "#006BFF" },
  { name: "Bexio", color: "#00B09B" },
  { name: "Shopify", color: "#96BF48" },
  { name: "WhatsApp", color: "#25D366" },
  { name: "Microsoft 365", color: "#D83B01" },
];

export default function IntegrationLogos() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".integration-logo", {
          opacity: 0,
          scale: 0.6,
          y: 20,
        });

        ScrollTrigger.batch(".integration-logo", {
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.05,
              duration: 0.5,
              ease: "back.out(1.7)",
            }),
          start: "top 88%",
          once: true,
        });

        return () => {};
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".integration-logo", { opacity: 1, scale: 1, y: 0 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3"
    >
      {integrations.map(({ name, color }) => (
        <div
          key={name}
          className="integration-logo border border-[#1a1a1a] px-3 py-3 flex items-center justify-center group cursor-default transition-colors duration-200 hover:border-[#2a2a2a]"
          style={
            {
              "--brand": color,
              willChange: "transform, opacity",
            } as React.CSSProperties
          }
          onMouseEnter={(e) =>
            gsap.to(e.currentTarget, {
              scale: 1.08,
              duration: 0.18,
              ease: "power2.out",
            })
          }
          onMouseLeave={(e) =>
            gsap.to(e.currentTarget, {
              scale: 1,
              duration: 0.18,
              ease: "power2.out",
            })
          }
        >
          <span className="font-(family-name:--font-space-mono) text-[#555555] text-[10px] text-center leading-tight transition-colors duration-200 group-hover:text-(--brand)">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
