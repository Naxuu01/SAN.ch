"use client";

import { useState } from "react";

export default function LeadsForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="leads-section" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="leads-grid">
          {/* Left: reassurance */}
          <div>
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
              Contact
            </p>
            <h2
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: "clamp(24px, 3vw, 40px)",
                fontWeight: 700,
                color: "#E0E0E0",
                margin: "0 0 32px",
                lineHeight: 1.2,
              }}
            >
              Parlez-nous de votre cas.
            </h2>

            <div className="leads-reassurance">
              {[
                "On vous répond en moins de 24h.",
                "Pas de démo générique — on regarde votre cas concret.",
                "Si ça ne rentre pas dans vos besoins, on vous le dit.",
              ].map((point, i) => (
                <div key={i} className="leads-point">
                  <span className="leads-point-marker">—</span>
                  <span className="leads-point-text">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === "success" ? (
              <div
                style={{
                  padding: "40px 32px",
                  background: "rgba(0,255,133,0.04)",
                  border: "1px solid rgba(0,255,133,0.15)",
                  borderRadius: 12,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-space-mono)",
                    fontSize: 24,
                    color: "#00FF85",
                    marginBottom: 12,
                  }}
                >
                  ✓ Message reçu
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    color: "#888",
                    fontSize: 15,
                    margin: 0,
                  }}
                >
                  On vous répond dans les 24h. Vérifiez votre boîte mail.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="lead-form">
                <input
                  className="lead-input"
                  type="text"
                  placeholder="Prénom"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  className="lead-input"
                  type="email"
                  placeholder="Email professionnel"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <textarea
                  className="lead-textarea"
                  placeholder="Quel est votre plus grand problème quotidien ?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />

                {status === "error" && (
                  <p
                    style={{
                      fontFamily: "var(--font-space-mono)",
                      fontSize: 12,
                      color: "#D63F5E",
                    }}
                  >
                    Une erreur est survenue. Essayez à nouveau ou écrivez-nous directement.
                  </p>
                )}

                <button
                  type="submit"
                  className="lead-submit"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Envoi..." : "Envoyer →"}
                </button>

                <p
                  style={{
                    fontFamily: "var(--font-space-mono)",
                    fontSize: 11,
                    color: "#333",
                    margin: 0,
                  }}
                >
                  Réponse sous 24h en semaine · info@swissagentnetwork.com
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
