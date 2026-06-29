import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Swiss Agent Network. Réponse sous 24h. Prenez rendez-vous pour un appel découverte.",
  openGraph: {
    title: "Contact | Swiss Agent Network",
    description: "Contactez-nous. Réponse sous 24h.",
    images: [{ url: "/og-contact.png" }],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20 px-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <span className="font-(family-name:--font-space-mono) text-xs text-[#D63F5E] uppercase tracking-widest font-bold">
              Contact
            </span>
            <h1 className="font-(family-name:--font-space-mono) text-4xl sm:text-5xl font-bold text-[#ededed] mt-4 mb-6 leading-tight">
              Parlons de votre projet.
            </h1>
            <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-lg max-w-xl leading-relaxed">
              Réponse sous 24h garantie. Kick-off possible dès cette semaine.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <ScrollReveal>
              <ContactForm />
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E] mb-6">
                    Ou planifiez directement
                  </h2>
                  <div className="border border-[#E5E7EB] p-6">
                    <h3 className="font-(family-name:--font-space-mono) text-[#ededed] font-bold text-sm mb-2">
                      Appel découverte — 30 minutes
                    </h3>
                    <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed mb-4">
                      On fait le point sur vos besoins et on vous montre comment votre agent fonctionnerait
                      concrètement dans votre contexte.
                    </p>
                    <a
                      href="https://calendly.com/swissagentnetwork/decouverte"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-(family-name:--font-dm-sans) text-sm border border-[#D63F5E] text-[#D63F5E] px-4 py-2.5 inline-block hover:bg-[#D63F5E] hover:text-white transition-colors"
                    >
                      Réserver un créneau →
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="font-(family-name:--font-space-mono) text-sm font-bold uppercase tracking-widest text-[#D63F5E]">
                    Informations
                  </h2>

                  {[
                    { label: "Email", value: "hello@swissagentnetwork.ch", href: "mailto:hello@swissagentnetwork.ch" },
                    { label: "Localisation", value: "Genève, Suisse", href: null },
                    { label: "Délai de réponse", value: "< 24 heures", href: null },
                  ].map((item) => (
                    <div key={item.label} className="border border-[#E5E7EB] p-5 flex justify-between items-center">
                      <span className="font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm hover:text-[#D63F5E] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-(family-name:--font-dm-sans) text-[#ededed] text-sm">
                          {item.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
