"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const examples = [
  {
    user: "Résume mes emails non lus",
    agent:
      "Vous avez 12 emails non lus. 3 demandes clients nécessitent une réponse rapide. 2 devis en attente depuis +48h. Je vous prépare un résumé détaillé.",
  },
  {
    user: "Crée un devis pour Marie Rochat et envoie-le",
    agent:
      "Devis #2024-089 créé pour Marie Rochat (CHF 3'200). Contact trouvé dans HubSpot. Email envoyé à m.rochat@exemple.ch avec relance J+3 programmée.",
  },
  {
    user: "Planifie un suivi pour tous mes deals ouverts",
    agent:
      "7 deals ouverts détectés. Relances créées dans votre calendrier : 4 cette semaine, 3 la semaine prochaine. Notification Telegram activée.",
  },
  {
    user: "Envoie-moi un brief chaque matin à 8h",
    agent:
      "Brief quotidien configuré pour 08:00. Contenu : emails prioritaires, RDV du jour, deals à relancer, tâches en attente. Premier envoi demain matin.",
  },
];

function ChatExample({
  user,
  agent,
  index,
}: {
  user: string;
  agent: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border border-[#1a1a1a] p-6 space-y-4"
    >
      {/* User message */}
      <div className="flex justify-end">
        <div className="bg-[#1a1a1a] px-4 py-2.5 max-w-[75%]">
          <p className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm">
            {user}
          </p>
        </div>
      </div>

      {/* Agent response */}
      <div className="flex justify-start">
        <div className="flex gap-3 max-w-[85%]">
          <div className="w-6 h-6 bg-[#D63F5E] flex-shrink-0 flex items-center justify-center mt-0.5">
            <span className="font-(family-name:--font-space-mono) text-white text-[9px] font-bold">
              SAN
            </span>
          </div>
          <div className="border border-[#1a1a1a] px-4 py-2.5">
            <p className="font-(family-name:--font-dm-sans) text-[#a0a0a0] text-sm leading-relaxed">
              {agent}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AgentChatDemo() {
  return (
    <div className="space-y-4">
      {examples.map((ex, i) => (
        <ChatExample key={i} user={ex.user} agent={ex.agent} index={i} />
      ))}
    </div>
  );
}
