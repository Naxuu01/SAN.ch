"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FAQS = [
  {
    q: "L'essai de 14 jours est-il vraiment gratuit ?",
    a: "Oui. Pas de carte bancaire requise. Vous accédez à l'ensemble du plan Starter pendant 14 jours. À l'issue de la période d'essai, vous choisissez un plan ou l'accès s'arrête automatiquement — sans démarche de votre part.",
  },
  {
    q: "Y a-t-il un engagement minimum ?",
    a: "Non. Tous nos plans sont au mois, sans engagement. Vous pouvez résilier à tout moment avec un préavis de 30 jours. Aucun frais de résiliation.",
  },
  {
    q: "Puis-je changer de plan après l'essai ?",
    a: "Oui, à tout moment depuis votre espace client. Si vous upgradez en cours de mois, la différence est proratisée. Si vous downgrader, l'ajustement s'applique au prochain cycle de facturation.",
  },
  {
    q: "Comment fonctionne l'onboarding ?",
    a: "Après votre inscription, on planifie un appel de 30 minutes pour configurer votre agent, connecter vos outils et définir vos premières automatisations. Pour les plans Full Stack et Enterprise, l'onboarding est étendu à 2h avec une configuration plus poussée.",
  },
  {
    q: "Où sont hébergées mes données ?",
    a: "Vos données sont hébergées sur des serveurs en Europe, chiffrées avec AES-256. Nous ne vendons aucune donnée à des tiers et n'utilisons pas vos données pour entraîner des modèles d'IA.",
  },
  {
    q: "Proposez-vous des intégrations personnalisées ?",
    a: "Oui. Si votre outil n'est pas dans notre liste, contactez-nous — on l'évalue sous 48h. Les intégrations via API REST sont disponibles sur tous les plans. Pour des connecteurs propriétaires ou des systèmes legacy, c'est géré dans le plan Enterprise.",
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-[#1a1a1a] max-w-3xl">
      {FAQS.map((faq, i) => (
        <div key={i}>
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="w-full flex items-center justify-between py-6 text-left group"
          >
            <span className="font-(family-name:--font-space-mono) text-[#ededed] font-bold text-sm pr-8 group-hover:text-[#D63F5E] transition-colors">
              {faq.q}
            </span>
            <motion.span
              animate={{ rotate: openIndex === i ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="font-(family-name:--font-space-mono) text-[#D63F5E] text-lg shrink-0 leading-none"
            >
              +
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                style={{ overflow: "hidden" }}
              >
                <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed pb-6">
                  {faq.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
