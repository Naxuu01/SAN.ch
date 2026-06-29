"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        // Allow retry after 4 s so the user isn't stuck on the error state
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  const inputClass =
    "w-full bg-transparent border border-[#1a1a1a] px-4 py-3 font-(family-name:--font-dm-sans) text-sm text-[#ededed] placeholder-[#555555] focus:outline-none focus:border-[#D63F5E] transition-colors";

  const labelClass =
    "font-(family-name:--font-space-mono) text-[#6b6b6b] text-xs uppercase tracking-widest mb-2 block";

  if (status === "success") {
    return (
      <div className="border border-[#1a1a1a] p-8">
        <div className="font-(family-name:--font-space-mono) text-[#D63F5E] text-sm font-bold mb-2">
          ✓ Message envoyé
        </div>
        <p className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm">
          On revient vers vous sous 24 heures.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className={labelClass}>
          Nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Marc Dupont"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="marc@entreprise.ch"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Entreprise
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="Dupont SA"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Décrivez votre situation et ce que vous aimeriez automatiser..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === "error" && (
        <p className="font-(family-name:--font-dm-sans) text-[#D63F5E] text-xs">
          Une erreur est survenue. Réessayez ou écrivez-nous directement.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full font-(family-name:--font-dm-sans) bg-[#D63F5E] text-white py-4 text-sm font-medium hover:bg-[#bf3553] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Envoi en cours..." : "Envoyer le message"}
      </button>
    </form>
  );
}
