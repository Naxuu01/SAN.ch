"use client";

import { useState, useEffect, useRef } from "react";

const TABS = ["Emails", "Agenda", "Devis", "Relances"] as const;
type Tab = (typeof TABS)[number];

const CONVERSATIONS: Record<Tab, { from: "user" | "agent"; text: string }[]> = {
  Emails: [
    { from: "user", text: "Résume mes emails non lus" },
    {
      from: "agent",
      text: "8 emails non lus. 3 leads chauds à recontacter aujourd'hui. 2 factures en attente de paiement. Réponses automatiques prêtes pour validation.",
    },
    { from: "user", text: "Rédige les réponses aux leads" },
    {
      from: "agent",
      text: "3 réponses rédigées dans vos brouillons. Ton pro, votre signature. Relances J+3 programmées si pas de retour.",
    },
  ],
  Agenda: [
    { from: "user", text: "Qu'est-ce que j'ai cette semaine ?" },
    {
      from: "agent",
      text: "3 RDV confirmés : Mardi 10h (Martin SA), Jeudi 14h (Cabinet Blanc), Vendredi 9h appel découverte. 2 créneaux libres mercredi.",
    },
    { from: "user", text: "Planifie un appel avec Marc Favre mercredi à 10h" },
    {
      from: "agent",
      text: "Fait. Invitation envoyée à marc.favre@exemple.ch. RDV dans votre agenda + reminder Telegram la veille.",
    },
  ],
  Devis: [
    { from: "user", text: "Crée un devis pour la Commune de Nyon — CHF 4'500" },
    {
      from: "agent",
      text: "Devis #2024-118 créé et envoyé à commune@nyon.ch. Relance automatique J+5 si pas de retour.",
    },
    { from: "user", text: "Parfait" },
    {
      from: "agent",
      text: "Je surveille leur réponse. Notification Telegram dès qu'ils ouvrent le devis.",
    },
  ],
  Relances: [
    { from: "user", text: "Quels prospects n'ont pas répondu depuis 7 jours ?" },
    {
      from: "agent",
      text: "4 prospects sans réponse : Morges SA (+9j), Blanc & Co (+8j), Studio Kim (+7j), InnoTech (+7j).",
    },
    { from: "user", text: "Envoie les relances maintenant" },
    {
      from: "agent",
      text: "4 relances envoyées. Ton personnalisé, votre signature. Notification temps réel dès que l'un répond.",
    },
  ],
};

const MSG_DELAYS = [300, 1300, 2400, 3400];

export default function AgentInteractiveDemo() {
  const [activeTab, setActiveTab] = useState<Tab>("Emails");
  const [visibleCount, setVisibleCount] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const changeTab = (tab: Tab) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setVisibleCount(0);
    setActiveTab(tab);
  };

  useEffect(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setVisibleCount(0);

    const convLen = CONVERSATIONS[activeTab].length;
    timersRef.current = Array.from({ length: convLen }, (_, i) =>
      setTimeout(() => setVisibleCount(i + 1), MSG_DELAYS[i] ?? 300 + i * 800)
    );

    return () => timersRef.current.forEach(clearTimeout);
  }, [activeTab]);

  const messages = CONVERSATIONS[activeTab].slice(0, visibleCount);
  const isTyping = visibleCount < CONVERSATIONS[activeTab].length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-px bg-[#1a1a1a]">
      {/* Tab sidebar */}
      <div className="bg-[#080808] p-5">
        <p className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-[10px] uppercase tracking-widest mb-4 px-2">
          Scénarios
        </p>
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => changeTab(tab)}
            className={`w-full text-left px-4 py-3 font-(family-name:--font-dm-sans) text-sm transition-colors ${
              activeTab === tab
                ? "bg-[#1a1a1a] text-[#ededed]"
                : "text-[#6b6b6b] hover:text-[#a0a0a0] hover:bg-[#0f0f0f]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Chat window */}
      <div className="bg-[#080808]">
        <div className="px-5 py-3 border-b border-[#1a1a1a] flex items-center gap-3">
          <div className="w-5 h-5 bg-[#D63F5E] flex items-center justify-center flex-shrink-0">
            <span className="font-(family-name:--font-space-mono) text-white text-[8px] font-bold">
              SAN
            </span>
          </div>
          <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs">
            Votre agent — {activeTab.toLowerCase()}
          </span>
          {isTyping && (
            <span className="ml-auto font-(family-name:--font-space-mono) text-[#00FF85] text-[10px] animate-pulse">
              ●
            </span>
          )}
        </div>

        <div className="p-5 space-y-4 min-h-64">
          {messages.map((msg, i) => (
            <div
              key={`${activeTab}-${i}`}
              className={`flex fade-in ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.from === "agent" && (
                <div className="w-5 h-5 bg-[#D63F5E] flex-shrink-0 flex items-center justify-center mr-2 mt-0.5">
                  <span className="font-(family-name:--font-space-mono) text-white text-[7px] font-bold leading-none">
                    SAN
                  </span>
                </div>
              )}
              <div
                className={`max-w-[78%] px-4 py-2.5 ${
                  msg.from === "user"
                    ? "bg-[#1a1a1a]"
                    : "border border-[#1a1a1a] bg-[#0d0d0d]"
                }`}
              >
                <p
                  className={`font-(family-name:--font-dm-sans) text-xs leading-relaxed ${
                    msg.from === "user" ? "text-[#ededed]" : "text-[#a0a0a0]"
                  }`}
                >
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
