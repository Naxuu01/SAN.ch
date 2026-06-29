"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const messages = [
  {
    from: "user",
    text: "Réponds à Julien Favre, dis-lui qu'on peut se voir jeudi à 14h.",
  },
  {
    from: "agent",
    text: "Fait. J'ai envoyé un email à julien.favre@fabrique.ch et bloqué jeudi 14h–15h dans votre agenda. Confirmation de sa part reçue — RDV confirmé.",
  },
  {
    from: "user",
    text: "Et le devis pour la Commune de Morges, où on en est ?",
  },
  {
    from: "agent",
    text: "Devis #2024-112 envoyé lundi. Pas de réponse depuis 4 jours. Je peux envoyer une relance polie ce soir si vous voulez.",
  },
  {
    from: "user",
    text: "Oui fais-le.",
  },
  {
    from: "agent",
    text: "Relance envoyée. Je vous préviens dès qu'ils répondent.",
  },
];

export default function AgentDayDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="border border-[#1a1a1a] bg-[#0d0d0d]">
      {/* Header */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-[#1a1a1a]">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#2a2a2a]" />
          <div className="w-2 h-2 rounded-full bg-[#2a2a2a]" />
          <div className="w-2 h-2 rounded-full bg-[#2a2a2a]" />
        </div>
        <div className="flex items-center gap-2 ml-2">
          <div className="w-4 h-4 bg-[#D63F5E] flex items-center justify-center">
            <span className="font-(family-name:--font-space-mono) text-white text-[8px] font-bold leading-none">
              SAN
            </span>
          </div>
          <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs">
            Votre agent — aujourd&apos;hui 14:23
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="p-5 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : false}
            transition={{ duration: 0.35, delay: 0.3 + i * 0.25 }}
            className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.from === "agent" && (
              <div className="w-5 h-5 bg-[#D63F5E] flex-shrink-0 flex items-center justify-center mr-2 mt-0.5">
                <span className="font-(family-name:--font-space-mono) text-white text-[7px] font-bold leading-none">
                  SAN
                </span>
              </div>
            )}
            <div
              className={`max-w-[82%] px-4 py-2.5 ${
                msg.from === "user"
                  ? "bg-[#1a1a1a]"
                  : "border border-[#1a1a1a]"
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}
