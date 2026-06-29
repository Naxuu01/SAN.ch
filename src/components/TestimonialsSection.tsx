"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  canton: string;
  result: { value: string; label: string } | null;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "J'avais une pile d'emails chaque matin. Maintenant l'agent a déjà trié et répondu aux non-urgents. Je récupère facilement 1h30 par jour.",
    name: "Pierre M.",
    role: "Directeur commercial",
    company: "PME tech",
    canton: "Vaud",
    result: { value: "1h30", label: "gagnées par jour" },
  },
  {
    id: 2,
    quote: "Il a envoyé mon premier devis sans que je lève le petit doigt. J'ai juste dit 'devis pour Jean, 3 jours de conseil' — c'était fait en 30 secondes.",
    name: "Sophie L.",
    role: "Avocate indépendante",
    company: "Cabinet SL",
    canton: "Genève",
    result: { value: "30s", label: "pour créer un devis" },
  },
  {
    id: 3,
    quote: "Ce qui m'a convaincu c'est la rapidité. En 5 minutes après l'inscription, il gérait déjà mes relances et mon agenda.",
    name: "Marc D.",
    role: "Consultant IT",
    company: "Indépendant",
    canton: "Lausanne",
    result: null,
  },
  {
    id: 4,
    quote: "Mes prospects sont mieux relancés qu'avant avec une assistante. Et ça ne prend plus de mon temps.",
    name: "Nathalie R.",
    role: "Gérante",
    company: "Fiduciaire NR",
    canton: "Fribourg",
    result: { value: "0", label: "prospect oublié" },
  },
  {
    id: 5,
    quote: "Il parle exactement comme moi dans les emails. Mes clients ne savent même pas que c'est un agent qui répond.",
    name: "Thomas B.",
    role: "Architecte",
    company: "Studio TB",
    canton: "Neuchâtel",
    result: null,
  },
  {
    id: 6,
    quote: "Mon CRM est enfin à jour. Je lui dis ce qui s'est passé pendant un appel et il note tout automatiquement dans Odoo.",
    name: "Julien F.",
    role: "Commercial",
    company: "Agence web",
    canton: "Berne",
    result: { value: "100%", label: "CRM à jour" },
  },
  {
    id: 7,
    quote: "Le fait que les données restent en Europe c'était non-négociable pour nous. C'est ce qui nous a décidés.",
    name: "Isabelle C.",
    role: "Directrice",
    company: "Cabinet IC",
    canton: "Genève",
    result: null,
  },
  {
    id: 8,
    quote: "14 jours d'essai et j'avais déjà récupéré des heures de travail. La question n'était plus si mais comment.",
    name: "Anne-Marie V.",
    role: "Directrice",
    company: "PME Vaud",
    canton: "Vaud",
    result: { value: "14j", label: "pour être convaincu" },
  },
  {
    id: 9,
    quote: "Il gère mes rappels de paiement mieux que moi. Plus de factures impayées qui traînent 3 mois.",
    name: "Patrick M.",
    role: "Entrepreneur",
    company: "Commerce",
    canton: "Valais",
    result: { value: "-80%", label: "factures en retard" },
  },
];

function TestimonialCard({ t }: { t: Testimonial }) {
  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="testimonial-card">
      <div className="testimonial-quote-mark">&ldquo;</div>
      <blockquote className="testimonial-quote">{t.quote}</blockquote>
      {t.result && (
        <div className="testimonial-result">
          <span className="result-value">{t.result.value}</span>
          <span className="result-label">{t.result.label}</span>
        </div>
      )}
      <div className="testimonial-author-row">
        <div className="author-avatar">{initials}</div>
        <div className="author-info">
          <span className="author-name">{t.name}</span>
          <span className="author-role">
            {t.role} · {t.company}
          </span>
          <span className="author-location">📍 {t.canton}</span>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".testimonial-card", {
          y: 40,
          opacity: 0,
          stagger: { each: 0.07, from: "start" },
          ease: "power3.out",
          duration: 0.6,
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top 75%",
          },
        });

        gsap.to(".t-col-1", {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".t-col-2", {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".t-col-3", {
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: ".testimonials-grid",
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

  return (
    <section className="testimonials-section" ref={containerRef}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="testimonials-header">
          <span
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 12,
              textTransform: "uppercase" as const,
              letterSpacing: "0.1em",
              color: "#D63F5E",
            }}
          >
            Témoignages
          </span>
          <h2
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              color: "#111827",
              margin: "12px 0",
              lineHeight: 1.15,
            }}
          >
            Ce qu&apos;en disent nos clients.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 17,
              color: "#6B7280",
              margin: 0,
            }}
          >
            Des entrepreneurs romands qui ont repris le contrôle de leur temps.
          </p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-col t-col-1">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
          <div className="testimonial-col t-col-2">
            {testimonials.slice(3, 6).map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
          <div className="testimonial-col t-col-3">
            {testimonials.slice(6, 9).map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
