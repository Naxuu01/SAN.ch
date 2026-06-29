"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    num: "01",
    tag: "Emails",
    bg: "#080808",
    title: "Résume mes emails",
    desc: "Chaque matin, votre agent trie vos emails, identifie les priorités et vous prépare un brief concis.",
    userMsg: "Résume mes emails non lus",
    agentMsg: "8 emails non lus. 3 leads prioritaires : Dubois (devis urgent), Martin (relance J+7), Rochat (question produit). Brief envoyé sur Telegram.",
  },
  {
    num: "02",
    tag: "Devis",
    bg: "#0A080A",
    title: "Crée un devis pour Jean Moreau — CHF 2400",
    desc: "Votre agent crée, personnalise et envoie des devis depuis votre CRM en quelques secondes.",
    userMsg: "Crée un devis pour Jean Moreau — CHF 2'400",
    agentMsg: "Devis #2024-089 créé pour j.moreau@gmail.com. CHF 2'400. Envoyé par email. RDV de suivi ajouté dans Calendar le 15 jan. à 10h.",
  },
  {
    num: "03",
    tag: "Relances",
    bg: "#08080C",
    title: "Planifie mes relances de la semaine",
    desc: "Plus aucun prospect oublié. L'agent surveille votre pipeline et relance au bon moment.",
    userMsg: "Planifie un suivi pour tous mes deals ouverts",
    agentMsg: "7 deals ouverts dans HubSpot. Relances créées : 3 cette semaine, 4 la semaine prochaine. Priorité : Moreau (chaud), Blanc (en attente).",
  },
  {
    num: "04",
    tag: "Brief quotidien",
    bg: "#0C0808",
    title: "Brief-moi chaque matin à 8h sur Telegram",
    desc: "Chaque matin à 8h, votre agent envoie un résumé de ce qui compte vraiment aujourd'hui.",
    userMsg: "Envoie-moi un brief chaque matin à 8h",
    agentMsg: "Brief quotidien configuré pour 08h00. Contenu : emails urgents, RDV du jour, leads à rappeler, paiements en retard. Premier envoi demain matin.",
  },
];

export default function DemoStorySection() {
  const outerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = outerRef.current!.querySelector<HTMLElement>(".demo-panels-track");
          const panels = gsap.utils.toArray<HTMLElement>(".demo-panel");
          if (!track || !panels.length) return;

          const totalWidth = (panels.length - 1) * window.innerWidth;

          // Main horizontal scroll tween
          const tween = gsap.to(track, {
            x: -totalWidth,
            ease: "none",
            scrollTrigger: {
              trigger: outerRef.current,
              pin: true,
              scrub: 0.8,
              end: () => "+=" + totalWidth,
              snap: {
                snapTo: 1 / (panels.length - 1),
                duration: { min: 0.3, max: 0.7 },
                ease: "expo.inOut",
              },
              invalidateOnRefresh: true,
            },
          });

          // Chat bubble reveal per panel
          panels.forEach((panel, i) => {
            const bubbles = panel.querySelectorAll<HTMLElement>(".chat-bubble");
            const from = { scale: 0.85, opacity: 0, y: 10, stagger: 0.2, duration: 0.4, ease: "back.out(1.5)" };

            if (i === 0) {
              // First panel visible immediately
              gsap.from(bubbles, { ...from, delay: 0.8 });
            } else {
              gsap.from(bubbles, {
                ...from,
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left center",
                  once: true,
                },
              });
            }
          });

          return () => {};
        }
      );

      // Mobile / reduced-motion: no horizontal scroll
      mm.add(
        "(max-width: 767px), (prefers-reduced-motion: reduce)",
        () => {
          return () => {};
        }
      );

      return () => mm.revert();
    },
    { scope: outerRef }
  );

  return (
    <div ref={outerRef} className="demo-section">

      <div className="demo-track-outer">
        <div
          className="demo-panels-track"
          style={{ width: `${PANELS.length * 100}vw` }}
        >
          {PANELS.map((panel, i) => (
            <div
              key={i}
              className="demo-panel"
              style={{ background: panel.bg }}
            >
              {/* Left: context */}
              <div>
                <div className="demo-panel-num">
                  <span className="demo-num-text">{panel.num}</span>
                  <div className="demo-num-line" />
                  <span className="demo-tag-text">{panel.tag}</span>
                </div>
                <h3 className="demo-panel-title">{panel.title}</h3>
                <p className="demo-panel-desc">{panel.desc}</p>
              </div>

              {/* Right: chat */}
              <div className="demo-panel-chat">
                <div className="chat-bubble chat-bubble--user">
                  {panel.userMsg}
                </div>
                <div className="chat-bubble chat-bubble--agent">
                  <div className="agent-avatar">S</div>
                  <div className="agent-text">{panel.agentMsg}</div>
                </div>
                <div className="chat-typing" aria-hidden="true">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicator */}
      <div className="demo-progress" aria-hidden="true">
        {PANELS.map((_, i) => (
          <div key={i} className="demo-progress-dot" />
        ))}
      </div>
    </div>
  );
}
