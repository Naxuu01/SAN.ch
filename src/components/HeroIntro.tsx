"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface Line {
  text: string;
  type: string;
  instant?: boolean;
}

const LINES: Line[] = [
  { text: "san init --workspace prod",                            type: "command" },
  { text: "Connexion Gmail · HubSpot · Calendar...",              type: "process", instant: true },
  { text: "✓ 3 services connectés en 2.1s",                       type: "success" },
  { text: "scan --inbox --unread --priority",                     type: "command" },
  { text: "Analyse de 12 emails entrants...",                     type: "process", instant: true },
  { text: "✓ 3 urgents · 2 prospects · 7 newsletters archivées",  type: "success" },
  { text: "process --prospects --auto-quote",                     type: "command" },
  { text: "↳ Jean Moreau — Devis CHF 2'400 généré & envoyé",     type: "output-success" },
  { text: "↳ Marie Rochat — Relance J+2 planifiée",               type: "output-success" },
  { text: "sync --crm --calendar",                                type: "command" },
  { text: "✓ HubSpot · Calendar · Tâches mises à jour",           type: "success" },
  { text: "",                                                      type: "empty" },
  { text: "⚡ 8.3s · 7 actions · 0 intervention humaine",         type: "meta" },
  { text: "",                                                      type: "empty" },
];

const SPEEDS: Record<string, number> = {
  command: 40,
  process: 12,
  success: 12,
  output: 12,
  "output-success": 12,
  meta: 18,
  empty: 0,
};

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function HeroIntro() {
  const containerRef = useRef<HTMLElement>(null);
  const termBodyRef = useRef<HTMLDivElement>(null);
  const termLinesRef = useRef<HTMLDivElement>(null);

  /* ── Typewriter ── */
  useEffect(() => {
    let cancelled = false;

    async function typeLoop() {
      while (!cancelled) {
        const el = termLinesRef.current;
        if (!el) break;
        el.innerHTML = "";

        for (const line of LINES) {
          if (cancelled) return;

          const span = document.createElement("span");
          span.className = `terminal-line ${line.type}`;

          if (line.type === "command") {
            const prompt = document.createElement("span");
            prompt.className = "prompt";
            prompt.textContent = "$ ";
            span.appendChild(prompt);
          }

          if (line.type === "empty") {
            el.appendChild(span);
            continue;
          }

          const textNode = document.createTextNode("");
          span.appendChild(textNode);
          el.appendChild(span);

          if (line.instant) {
            textNode.textContent = line.text;
            await sleep(60);
          } else {
            const spd = SPEEDS[line.type] ?? 30;
            for (const ch of line.text) {
              if (cancelled) return;
              textNode.textContent += ch;
              if (termBodyRef.current) {
                termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
              }
              await sleep(spd);
            }
            await sleep(line.type === "command" ? 220 : 80);
          }
        }

        if (cancelled) return;
        await sleep(2200);
      }
    }

    typeLoop();
    return () => { cancelled = true; };
  }, []);

  /* ── GSAP: title intro + parallax ── */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const titleEl = containerRef.current?.querySelector<HTMLElement>(".hero-title");
        if (!titleEl) return;

        const split = new SplitType(titleEl, { types: "chars,words" });

        const tl = gsap.timeline({ delay: 0.1 });
        tl.from(".hero-badge", { opacity: 0, y: 20, duration: 0.5, ease: "power2.out" });

        if (split.chars?.length) {
          tl.from(
            split.chars,
            {
              y: 110,
              opacity: 0,
              rotationX: -90,
              stagger: 0.018,
              duration: 0.7,
              ease: "expo.out",
              transformOrigin: "0% 50% -50",
            },
            "-=0.2"
          );
        }

        tl.from(".hero-content", { opacity: 0, y: 30, duration: 0.6, ease: "power2.out" }, "-=0.3");
        tl.from(".hero-proof",   { opacity: 0, y: 20, duration: 0.5, ease: "power2.out" }, "-=0.2");
        tl.from(".hero-terminal-wrap", { opacity: 0, y: 40, duration: 0.8, ease: "power2.out" }, "-=0.5");

        const trigger = containerRef.current!;
        gsap.to(".hero-badge",        { y: -180, ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-title",        { y: -120, ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-content",      { y: -80,  ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-proof",        { y: -60,  ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-terminal-wrap",{ y: -40,  ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });

        return () => { split.revert(); };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section className="hero" ref={containerRef}>
      {/* Dot grid pattern */}
      <div className="hero-bg-pattern" />
      {/* Accent glow */}
      <div className="hero-bg-glow" />

      <div className="hero-inner">
        {/* Badge */}
        <div className="hero-badge">
          <span className="live-dot" />
          Basé à Genève · Suisse
        </div>

        {/* Title */}
        <h1 className="hero-title" suppressHydrationWarning>
          <span className="hero-title-line" style={{ display: "block" }}>Votre assistant</span>
          <span className="hero-title-line" style={{ display: "block" }}>IA personnel.</span>
          <span className="hero-title-line" style={{ display: "block" }}>
            Opérationnel en{" "}
            <span className="hero-title-red">5 min.</span>
          </span>
        </h1>

        {/* Subtitle + CTAs */}
        <div className="hero-content">
          <p className="hero-subtitle">
            Il répond à vos emails, gère votre agenda,
            relance vos prospects et met à jour votre CRM.
            Pendant que vous vous concentrez sur votre métier.
          </p>
          <div className="hero-ctas">
            <a
              href="https://app.swissagentnetwork.ch/signup"
              className="cta-primary"
            >
              Essayer 14 jours gratuitement →
            </a>
            <Link href="#demo" className="cta-secondary">
              Voir comment ça marche
            </Link>
          </div>
          <p
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 11,
              color: "#9CA3AF",
              margin: 0,
            }}
          >
            Sans carte bancaire · Sans engagement
          </p>
        </div>

        {/* Proof stats */}
        <div className="hero-proof">
          <div className="proof-item">
            <span className="proof-number">3h</span>
            <span className="proof-label">gagnées par jour en moyenne</span>
          </div>
          <div className="proof-divider" />
          <div className="proof-item">
            <span className="proof-number">5 min</span>
            <span className="proof-label">pour être opérationnel</span>
          </div>
          <div className="proof-divider" />
          <div className="proof-item">
            <span className="proof-number">390.-</span>
            <span className="proof-label">CHF par mois</span>
          </div>
        </div>
      </div>

      {/* Terminal — absolute right, hidden on mobile */}
      <div className="hero-terminal-wrap hidden md:block">
        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span style={{ background: "#FF5F57" }} />
              <span style={{ background: "#FEBC2E" }} />
              <span style={{ background: "#28C840" }} />
            </div>
            <span className="terminal-title">san-agent · prod · live</span>
          </div>
          <div className="terminal-body" ref={termBodyRef}>
            <div className="terminal-lines" ref={termLinesRef} />
            <span className="terminal-cursor">
              <span className="cursor-blink">▋</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
