"use client";

import { useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Positions as [left%, top%] within the 520px-tall container
const NODES = [
  { name: "Gmail",       color: "#EA4335", pos: [15, 20] as [number, number], size: "sm" },
  { name: "Google Cal",  color: "#4285F4", pos: [35, 10] as [number, number], size: "sm" },
  { name: "Notion",      color: "#DDDDDD", pos: [60, 15] as [number, number], size: "sm" },
  { name: "HubSpot",     color: "#FF7A59", pos: [80, 25] as [number, number], size: "sm" },
  { name: "Odoo",        color: "#A24689", pos: [10, 55] as [number, number], size: "sm" },
  { name: "Telegram",    color: "#26A5E4", pos: [25, 70] as [number, number], size: "sm" },
  { name: "Slack",       color: "#E01E5A", pos: [50, 80] as [number, number], size: "sm" },
  { name: "Drive",       color: "#FBBC04", pos: [70, 65] as [number, number], size: "sm" },
  { name: "Calendly",    color: "#006BFF", pos: [85, 50] as [number, number], size: "sm" },
  { name: "Bexio",       color: "#00B09B", pos: [45, 45] as [number, number], size: "lg" }, // hub
] as const;

// Adjacency based on proximity / logical relationships
const CONNECTIONS: [number, number][] = [
  [0, 1],  // Gmail - Calendar
  [1, 2],  // Calendar - Notion
  [2, 3],  // Notion - HubSpot
  [3, 8],  // HubSpot - Calendly
  [4, 5],  // Odoo - Telegram
  [5, 6],  // Telegram - Slack
  [6, 7],  // Slack - Drive
  [7, 8],  // Drive - Calendly
  [9, 0],  // Bexio - Gmail
  [9, 2],  // Bexio - Notion
  [9, 5],  // Bexio - Telegram
  [9, 6],  // Bexio - Slack
  [9, 7],  // Bexio - Drive
  [9, 4],  // Bexio - Odoo
];

// Map index → connected indices
const ADJACENT = NODES.map((_, i) =>
  CONNECTIONS.filter(([a, b]) => a === i || b === i).map(([a, b]) => (a === i ? b : a))
);

export default function IntegrationConstellation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const outerRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs     = useRef<(SVGLineElement | null)[]>([]);
  const floatTweens  = useRef<gsap.core.Tween[]>([]);

  const handleEnter = useCallback((i: number) => {
    const inner = innerRefs.current[i];
    if (!inner) return;
    const { color } = NODES[i];

    // Scale + glow the hovered node
    gsap.to(inner, { scale: 1.18, duration: 0.2, ease: "power2.out" });
    inner.style.boxShadow = `0 0 20px ${color}55, 0 0 40px ${color}22`;

    // Brighten connected lines, dim disconnected
    lineRefs.current.forEach((line, idx) => {
      if (!line) return;
      const [a, b] = CONNECTIONS[idx];
      gsap.to(line, {
        opacity: a === i || b === i ? 0.7 : 0.04,
        duration: 0.25,
      });
    });

    // Dim non-adjacent nodes
    innerRefs.current.forEach((el, j) => {
      if (!el || j === i) return;
      gsap.to(el, {
        opacity: ADJACENT[i].includes(j) ? 1 : 0.35,
        duration: 0.25,
      });
    });
  }, []);

  const handleLeave = useCallback(() => {
    innerRefs.current.forEach((el) => {
      if (!el) return;
      el.style.boxShadow = "";
      gsap.to(el, { scale: 1, opacity: 1, duration: 0.3 });
    });
    lineRefs.current.forEach((line) => {
      if (!line) return;
      gsap.to(line, { opacity: 0.15, duration: 0.3 });
    });
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const container = containerRef.current;
        if (!container) return;

        const outers = outerRefs.current.filter(Boolean) as HTMLDivElement[];
        const lines  = lineRefs.current.filter(Boolean) as SVGLineElement[];

        // Lines start invisible
        gsap.set(lines, { opacity: 0 });

        // Each outer node: start at center, scale 0, then explode outward
        outers.forEach((outer) => {
          const containerW = container.offsetWidth;
          const containerH = container.offsetHeight;
          const nodeLeft   = parseFloat(outer.style.left) / 100 * containerW;
          const nodeTop    = parseFloat(outer.style.top)  / 100 * containerH;
          const cx         = containerW / 2;
          const cy         = containerH / 2;

          gsap.set(outer, {
            x: cx - nodeLeft,
            y: cy - nodeTop,
            scale: 0,
            opacity: 0,
          });
        });

        // Trigger: explode from center
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 65%",
            once: true,
          },
        });

        tl.to(outers, {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: { each: 0.06, from: "center" },
          duration: 1.1,
          ease: "expo.out",
        });

        // Lines fade in after nodes land
        tl.to(lines, {
          opacity: 0.15,
          stagger: 0.04,
          duration: 0.6,
          ease: "power2.out",
        }, "-=0.4");

        // Start float animations once nodes arrive
        tl.call(() => {
          const tweens = innerRefs.current.map((inner, i) => {
            if (!inner) return null;
            return gsap.to(inner, {
              y: `+=${gsap.utils.random(8, 16)}`,
              x: `+=${gsap.utils.random(-5, 5)}`,
              rotation: gsap.utils.random(-2.5, 2.5),
              duration: gsap.utils.random(2.5, 4),
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.12,
            });
          });
          floatTweens.current = tweens.filter(Boolean) as gsap.core.Tween[];
        });

        return () => {
          floatTweens.current.forEach((t) => t.kill());
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const outers = outerRefs.current.filter(Boolean) as HTMLDivElement[];
        const lines  = lineRefs.current.filter(Boolean) as SVGLineElement[];
        gsap.set(outers, { x: 0, y: 0, scale: 1, opacity: 1 });
        gsap.set(lines, { opacity: 0.15 });
        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", height: "520px", width: "100%", overflow: "hidden" }}
    >
      {/* SVG connection lines */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          overflow: "visible",
        }}
      >
        {CONNECTIONS.map(([a, b], idx) => (
          <line
            key={idx}
            ref={(el) => { lineRefs.current[idx] = el; }}
            className="c-line"
            x1={`${NODES[a].pos[0]}%`}
            y1={`${NODES[a].pos[1]}%`}
            x2={`${NODES[b].pos[0]}%`}
            y2={`${NODES[b].pos[1]}%`}
            stroke="rgba(214,63,94,0.15)"
            strokeWidth="0.7"
            strokeDasharray="4 4"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>

      {/* Logo nodes */}
      {NODES.map((node, i) => {
        const isHub = node.size === "lg";
        return (
          <div
            key={node.name}
            ref={(el) => { outerRefs.current[i] = el; }}
            style={{
              position: "absolute",
              left: `${node.pos[0]}%`,
              top: `${node.pos[1]}%`,
              transform: "translate(-50%, -50%)",
              willChange: "transform, opacity",
              zIndex: isHub ? 3 : 2,
              cursor: "default",
            }}
            onMouseEnter={() => handleEnter(i)}
            onMouseLeave={handleLeave}
          >
            <div
              ref={(el) => { innerRefs.current[i] = el; }}
              style={{
                background: "#FFFFFF",
                border: `1px solid ${isHub ? node.color + "44" : "#E5E7EB"}`,
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                padding: isHub ? "10px 15px" : "7px 12px",
                display: "flex",
                alignItems: "center",
                gap: "7px",
                whiteSpace: "nowrap",
                transition: "border-color 0.2s, box-shadow 0.2s",
                willChange: "transform",
              }}
            >
              <div
                style={{
                  width: isHub ? 8 : 6,
                  height: isHub ? 8 : 6,
                  borderRadius: "50%",
                  background: node.color,
                  flexShrink: 0,
                  boxShadow: isHub ? `0 0 12px ${node.color}99` : "none",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-space-mono), monospace",
                  fontSize: isHub ? "12px" : "10px",
                  color: isHub ? node.color : "#6B7280",
                  letterSpacing: "0.04em",
                  fontWeight: isHub ? 700 : 400,
                }}
              >
                {node.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
