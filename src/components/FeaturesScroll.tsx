"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Feature {
  eyebrow: string;
  title: string;
  desc: string;
  chat: {
    user: string;
    agent: string;
    stats: string[];
  };
}

const FEATURES: Feature[] = [
  {
    eyebrow: "Emails",
    title: "Vos emails, traités avant 9h.",
    desc: "L'agent lit, classe et répond à vos emails chaque matin. Urgents flaggés, newsletters archivées, prospects traités — avant que vous arriviez au bureau.",
    chat: {
      user: "Tu peux traiter ma boîte de réception ce matin ?",
      agent: "C'est fait. 12 emails analysés — 3 urgents flaggés, 2 prospects suivis de devis planifiés, 7 newsletters archivées. Rien d'autre à faire de ta part.",
      stats: ["12 emails traités", "8.3s", "0 action humaine"],
    },
  },
  {
    eyebrow: "Agenda",
    title: "Plus jamais de conflits de RDV.",
    desc: "L'agent consulte votre agenda, propose des créneaux, envoie les invitations et gère les reports. Zéro aller-retour par email.",
    chat: {
      user: "J'ai un conflit jeudi à 14h avec Dupont, arrange ça.",
      agent: "RDV Dupont déplacé à 15h30 — invitation envoyée, confirmation reçue. Ton agenda est sans conflit pour toute la semaine.",
      stats: ["0 conflit", "Agenda optimisé", "Invitations envoyées"],
    },
  },
  {
    eyebrow: "Devis",
    title: "Un devis envoyé en 8 secondes.",
    desc: "Dites à votre agent le nom du client, la prestation et le montant. Il génère le PDF, envoie l'email, crée la tâche dans votre CRM.",
    chat: {
      user: "Envoie un devis à J. Rochat pour 3 jours de consulting.",
      agent: "Devis #DEV-089 envoyé : 3j × CHF 1'800 = CHF 5'400 HT. PDF joint, tâche créée dans HubSpot. Rochat a déjà ouvert l'email.",
      stats: ["CHF 5'400 HT", "PDF généré", "Livré en 8s"],
    },
  },
  {
    eyebrow: "Relances",
    title: "Aucun prospect ne passe à travers.",
    desc: "L'agent surveille vos prospects silencieux. J+5 sans réponse = relance automatique, personnalisée, au bon moment.",
    chat: {
      user: "Relance tous les prospects sans réponse depuis 5 jours.",
      agent: "3 prospects ciblés : Pierre M. relancé par email (J+5), Claire T. via Telegram, Lucas B. séquence J+10 planifiée. CRM mis à jour.",
      stats: ["3 prospects relancés", "0 lead oublié", "CRM à jour"],
    },
  },
];

function ChatBubble({ feature, visible }: { feature: Feature; visible: boolean }) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #E5E7EB",
        borderRadius: 16,
        padding: "28px 28px 24px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        minHeight: 320,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
      }}
    >
      {/* Window chrome */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "block" }} />
        ))}
        <span
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: 10,
            color: "#9CA3AF",
            marginLeft: "auto",
          }}
        >
          san-agent · {feature.eyebrow.toLowerCase()}
        </span>
      </div>

      {/* User bubble */}
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div
          style={{
            background: "#111827",
            border: "1px solid transparent",
            borderRadius: "14px 14px 4px 14px",
            padding: "12px 16px",
            maxWidth: "78%",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 14,
              color: "white",
              margin: 0,
              lineHeight: 1.55,
            }}
          >
            {feature.chat.user}
          </p>
        </div>
      </div>

      {/* Agent bubble */}
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        {/* Avatar */}
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#D63F5E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 12, color: "white", fontWeight: 700 }}>
            S
          </span>
        </div>

        <div style={{ flex: 1 }}>
          <div
            style={{
              background: "#F3F4F6",
              border: "1px solid #E5E7EB",
              borderRadius: "4px 14px 14px 14px",
              padding: "12px 16px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: "#374151",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {feature.chat.agent}
            </p>
          </div>

          {/* Stats chips */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
            {feature.chat.stats.map((stat) => (
              <span
                key={stat}
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 10,
                  color: "#16A34A",
                  background: "rgba(22,163,74,0.08)",
                  border: "1px solid rgba(22,163,74,0.15)",
                  borderRadius: 4,
                  padding: "3px 8px",
                }}
              >
                {stat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
        if (!desktopRef.current) return;
        const totalScroll = window.innerHeight * (FEATURES.length - 1);

        ScrollTrigger.create({
          trigger: desktopRef.current,
          start: "top top",
          end: `+=${totalScroll}`,
          pin: true,
          scrub: 1.2,
          snap: { snapTo: 1 / (FEATURES.length - 1), duration: 0.4, ease: "power2.inOut" },
          onUpdate: (self) => {
            const idx = Math.min(
              Math.floor(self.progress * FEATURES.length),
              FEATURES.length - 1
            );
            setActiveIndex(idx);
          },
        });

        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const activeFeature = FEATURES[activeIndex];

  return (
    <div
      ref={containerRef}
      style={{ borderTop: "1px solid #E5E7EB" }}
    >
      {/* ── Desktop: pinned scroll ─────────────────────────── */}
      <div ref={desktopRef} className="feat-scroll hidden md:block">
        <div className="feat-scroll-inner">
          {/* Left: text */}
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
              {FEATURES.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 24,
                    height: 2,
                    background: i === activeIndex ? "#D63F5E" : "#E5E7EB",
                    transition: "background 0.3s",
                  }}
                />
              ))}
            </div>

            <div key={activeIndex} className="feat-item" style={{ position: "relative", inset: "auto" }}>
              <p className="feat-eyebrow">{activeFeature.eyebrow}</p>
              <h3 className="feat-title">{activeFeature.title}</h3>
              <p className="feat-desc">{activeFeature.desc}</p>
            </div>

            {activeIndex < FEATURES.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  bottom: -60,
                  left: 0,
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 11,
                  color: "#9CA3AF",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span>↓</span>
                <span>Continuer à scroller</span>
              </div>
            )}
          </div>

          {/* Right: chat bubble */}
          <div>
            <ChatBubble feature={activeFeature} visible={true} />
          </div>
        </div>
      </div>

      {/* ── Mobile: stacked list ───────────────────────────── */}
      <div
        className="md:hidden"
        style={{ padding: "60px 24px", display: "flex", flexDirection: "column", gap: 48 }}
      >
        {FEATURES.map((feat, i) => (
          <div key={i}>
            <p className="feat-eyebrow">{feat.eyebrow}</p>
            <h3 className="feat-title" style={{ fontSize: "clamp(22px, 6vw, 32px)", marginBottom: 12 }}>
              {feat.title}
            </h3>
            <p className="feat-desc" style={{ fontSize: 15, marginBottom: 20 }}>{feat.desc}</p>
            <ChatBubble feature={feat} visible={true} />
          </div>
        ))}
      </div>
    </div>
  );
}
