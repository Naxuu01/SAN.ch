"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(
        authError.message === "Invalid login credentials"
          ? "Email ou mot de passe incorrect."
          : authError.message
      );
      setLoading(false);
      return;
    }

    router.push("/dashboard-redirect");
  }

  async function handleForgot() {
    if (!email) {
      setError("Entrez votre email pour réinitialiser votre mot de passe.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "https://app.swissagentnetwork.com/reset-password",
    });
    setError(null);
    setLoading(false);
    alert("Email de réinitialisation envoyé.");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        background: "#F9FAFB",
      }}
    >
      <div style={{ width: "100%", maxWidth: 400 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Swiss Agent Network"
              style={{ height: 40, width: "auto", margin: "0 auto 24px" }}
            />
          </Link>
          <h1
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: 24,
              fontWeight: 700,
              color: "#111827",
              margin: "0 0 8px",
            }}
          >
            Connexion
          </h1>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 15,
              color: "#6B7280",
              margin: 0,
            }}
          >
            Accédez à votre espace SAN
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre email"
            required
            className="lead-input"
            style={{ fontSize: 15 }}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe"
            required
            className="lead-input"
            style={{ fontSize: 15 }}
          />

          {error && (
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 13,
                color: "#D63F5E",
                margin: 0,
                padding: "10px 14px",
                background: "rgba(214,63,94,0.08)",
                border: "1px solid rgba(214,63,94,0.2)",
                borderRadius: 8,
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#D63F5E",
              color: "white",
              border: "none",
              borderRadius: 8,
              padding: "14px 24px",
              fontFamily: "var(--font-dm-sans)",
              fontSize: 15,
              fontWeight: 500,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
              transition: "opacity 0.2s",
            }}
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        {/* Forgot password */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button
            onClick={handleForgot}
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 13,
              color: "#6B7280",
              background: "none",
              border: "none",
              cursor: "pointer",
              textDecoration: "underline",
              textUnderlineOffset: 3,
            }}
          >
            Mot de passe oublié ?
          </button>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: 40,
            paddingTop: 24,
            borderTop: "1px solid #E5E7EB",
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "#6B7280" }}>
            Pas encore client ?{" "}
          </span>
          <a
            href="https://app.swissagentnetwork.com/signup"
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 14,
              color: "#D63F5E",
              textDecoration: "underline",
              textUnderlineOffset: 3,
            }}
          >
            Démarrer l&apos;essai gratuit →
          </a>
        </div>
      </div>
    </div>
  );
}
