"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DEMOS = [
  {
    tab: "Emails",
    user: "Traite mes emails de ce matin et envoie une réponse aux prospects.",
    agent:
      "J'ai traité 12 emails.\n\n→ 2 prospects qualifiés → devis envoyés\n→ 3 newsletters archivées\n→ 2 demandes internes → transférées\n→ 5 emails de routine → répondus\n\n⚡ 8.3s — 0 action humaine requise.",
  },
  {
    tab: "Devis",
    user: "Envoie un devis à Jean Rochat pour 3 jours de consulting à 1 800 CHF/jour.",
    agent:
      "Devis #DEV-2024-089 généré pour Jean Rochat.\n\n→ 3 jours × CHF 1'800 = CHF 5'400 HT\n→ PDF généré et joint\n→ Email envoyé depuis votre adresse\n→ Tâche HubSpot créée · échéance J+7\n\n✓ Livré en 8 secondes.",
  },
  {
    tab: "Agenda",
    user: "Planifie un RDV avec Marie Dupont cette semaine, 45 minutes.",
    agent:
      "J'ai vérifié vos disponibilités mutuelles.\n\n→ Créneaux communs : jeudi 14h ou vendredi 10h30\n→ Proposition envoyée à Marie Dupont\n→ Elle a confirmé : jeudi 14h00–14h45\n→ Rappel 30 min avant configuré\n→ Lien Zoom créé et joint à l'invitation\n\n✓ Aucun aller-retour email nécessaire.",
  },
  {
    tab: "Relances",
    user: "Relance tous les prospects qui n'ont pas répondu depuis 5 jours.",
    agent:
      "3 prospects ciblés pour relance J+5 :\n\n→ Pierre M. — Email personnalisé envoyé ✓\n→ Claire T. — Rappel Telegram activé ✓\n→ Lucas B. — Séquence J+10 planifiée ✓\n\n📊 CRM mis à jour · Historique loggé\n0 oubli possible · 0 relance générique.",
  },
];

export default function DemoAgent() {
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".demo-user-bubble", {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".demo-agent-bubble-wrapper", {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => {};
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const demo = DEMOS[activeTab];

  return (
    <section
      className="demo-agent-section"
      ref={containerRef}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ marginBottom: 48 }}>
          <p
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#D63F5E",
              marginBottom: 16,
            }}
          >
            Démo
          </p>
          <h2
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "clamp(24px, 3vw, 40px)",
              fontWeight: 700,
              color: "#111827",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Votre agent en action.
          </h2>
        </div>

        {/* Tabs */}
        <div className="demo-agent-tabs">
          {DEMOS.map((d, i) => (
            <button
              key={d.tab}
              className={`demo-tab-btn ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {d.tab}
            </button>
          ))}
        </div>

        {/* Two columns */}
        <div className="demo-agent-cols">
          {/* Left: user bubble */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`user-${activeTab}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="demo-user-bubble"
              >
                {demo.user}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: agent bubble */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`agent-${activeTab}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="demo-agent-bubble-wrapper"
              >
                <div className="demo-agent-avatar">SA</div>
                <div className="demo-agent-text">{demo.agent}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
