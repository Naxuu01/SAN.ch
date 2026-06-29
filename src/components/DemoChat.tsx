"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DEMO_RESPONSES: Record<string, string[]> = {
  email: [
    "J'ai regardé ta boîte. Tu as 3 emails non lus importants :",
    "↳ Jean Rochat (prospect) — demande un devis pour du conseil",
    "↳ Cabinet Martin — relance sur la réunion de jeudi",
    "↳ Facture impayée — SNC du 15 mars, CHF 2'400",
    "Tu veux que je gère lesquels ?",
  ],
  devis: [
    "Pour qui je prépare le devis ?",
    "// Simulation : Jean Rochat, 3 jours de conseil",
    "→ Devis CHF 3'600 HT généré",
    "→ Email de présentation rédigé",
    "Je t'envoie pour validation ou j'envoie directement ?",
  ],
  agenda: [
    "Tu as 4 RDV cette semaine :",
    "↳ Lundi 14h — Appel Jean Moreau",
    "↳ Mercredi 10h — Réunion équipe",
    "↳ Jeudi 16h — Démo client Lausanne",
    "↳ Vendredi 9h — Point hebdo",
    "Mardi et vendredi matin sont libres si tu as besoin.",
  ],
  relance: [
    "J'ai 3 prospects sans nouvelles depuis +7 jours :",
    "↳ Sophie Blanc — devis envoyé le 12 mars",
    "↳ Cabinet Dupont — email de présentation le 8 mars",
    "↳ M. Favre — appel découverte le 5 mars",
    "Je rédige les relances ? Je peux les adapter à chaque profil.",
  ],
  default: [
    "Je suis prêt. Tu peux me demander :",
    "→ De gérer tes emails",
    "→ De créer un devis",
    "→ De gérer ton agenda",
    "→ De relancer tes prospects",
    "Qu'est-ce que tu veux déléguer ?",
  ],
};

function getResponse(input: string): string[] {
  const lower = input.toLowerCase();
  if (lower.includes("email") || lower.includes("mail") || lower.includes("boîte") || lower.includes("inbox"))
    return DEMO_RESPONSES.email;
  if (lower.includes("devis") || lower.includes("facture") || lower.includes("offre") || lower.includes("quote"))
    return DEMO_RESPONSES.devis;
  if (lower.includes("agenda") || lower.includes("rdv") || lower.includes("réunion") || lower.includes("calendrier") || lower.includes("rendez"))
    return DEMO_RESPONSES.agenda;
  if (lower.includes("relance") || lower.includes("prospect") || lower.includes("client") || lower.includes("suivi"))
    return DEMO_RESPONSES.relance;
  return DEMO_RESPONSES.default;
}

interface Message {
  role: "user" | "agent";
  lines: string[];
  id: number;
}

const SUGGESTIONS = [
  "Montre mes emails",
  "Crée un devis",
  "Mon agenda",
];

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export default function DemoChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "agent",
      lines: [
        "Bonjour. Je suis votre agent SAN.",
        "Que voulez-vous déléguer aujourd'hui ?",
      ],
      id: 0,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [visibleLines, setVisibleLines] = useState<Record<number, number>>({ 0: 2 });
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  // Scroll within the chat container — never the page
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, visibleLines]);

  // Disable ScrollTrigger while typing so GSAP doesn't interfere
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const onFocus = () => ScrollTrigger.getAll().forEach((t) => t.disable());
    const onBlur  = () => ScrollTrigger.getAll().forEach((t) => t.enable());

    input.addEventListener("focus", onFocus);
    input.addEventListener("blur",  onBlur);
    return () => {
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur",  onBlur);
    };
  }, []);

  // Lock page scroll position when input gains focus
  function handleFocus() {
    const scrollY = window.scrollY;
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "instant" });
    });
  }

  function handleTouchStart() {
    const scrollY = window.scrollY;
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "instant" });
    });
  }

  async function sendMessage(text: string) {
    if (!text.trim() || typing) return;
    setInput("");

    const userId = nextId.current++;
    setMessages((prev) => [...prev, { role: "user", lines: [text], id: userId }]);
    setVisibleLines((prev) => ({ ...prev, [userId]: 1 }));

    setTyping(true);
    await sleep(600);

    const agentLines = getResponse(text);
    const agentId = nextId.current++;
    setMessages((prev) => [...prev, { role: "agent", lines: agentLines, id: agentId }]);
    setVisibleLines((prev) => ({ ...prev, [agentId]: 0 }));

    for (let i = 1; i <= agentLines.length; i++) {
      await sleep(i === 1 ? 100 : 380);
      setVisibleLines((prev) => ({ ...prev, [agentId]: i }));
    }

    setTyping(false);
  }

  return (
    <section
      style={{
        padding: "120px 80px",
        borderTop: "1px solid #E5E7EB",
        background: "#F3F4F6",
        overscrollBehavior: "contain",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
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
            Démo interactive
          </p>
          <h2
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "clamp(28px, 3.5vw, 48px)",
              fontWeight: 700,
              color: "#111827",
              margin: "0 0 16px",
              lineHeight: 1.15,
            }}
          >
            Testez par vous-même.
          </h2>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: 16,
              color: "#6B7280",
              margin: 0,
              maxWidth: 520,
              lineHeight: 1.6,
            }}
          >
            Simulation fidèle — l&apos;agent réel fait exactement ça,
            connecté à votre Gmail, votre CRM et votre Calendar.
          </p>
        </div>

        {/* Chat window */}
        <div
          style={{
            maxWidth: 680,
            background: "#FFFFFF",
            border: "1px solid #E5E7EB",
            borderRadius: 16,
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          }}
        >
          {/* Chrome */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 16px",
              borderBottom: "1px solid #E5E7EB",
              background: "#F9FAFB",
              borderRadius: "16px 16px 0 0",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "block" }} />
              ))}
            </div>
            <span
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: 11,
                color: "#9CA3AF",
                marginLeft: 12,
              }}
            >
              Agent SAN · Simulation
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: "var(--font-space-mono)",
                fontSize: 10,
                background: "rgba(251,188,46,0.12)",
                color: "#FEBC2E",
                border: "1px solid rgba(251,188,46,0.2)",
                borderRadius: 4,
                padding: "2px 7px",
              }}
            >
              DÉMO
            </span>
          </div>

          {/* Messages */}
          <div
            ref={messagesContainerRef}
            style={{
              height: 360,
              overflowY: "auto",
              overscrollBehavior: "contain",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {messages.map((msg) => {
              const shown = visibleLines[msg.id] ?? msg.lines.length;
              return (
                <div
                  key={msg.id}
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                    gap: 10,
                    alignItems: "flex-start",
                  }}
                >
                  {msg.role === "agent" && (
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "#D63F5E",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    >
                      <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 11, color: "#fff", fontWeight: 700 }}>S</span>
                    </div>
                  )}

                  <div
                    style={{
                      maxWidth: "78%",
                      background: msg.role === "user" ? "#111827" : "#F3F4F6",
                      border: `1px solid ${msg.role === "user" ? "transparent" : "#E5E7EB"}`,
                      borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "4px 14px 14px 14px",
                      padding: "10px 14px",
                    }}
                  >
                    {msg.lines.slice(0, shown).map((line, li) => (
                      <p
                        key={li}
                        className="fade-in"
                        style={{
                          fontFamily: line.startsWith("↳") || line.startsWith("→") || line.startsWith("//")
                            ? "var(--font-space-mono)" : "var(--font-dm-sans)",
                          fontSize: line.startsWith("↳") || line.startsWith("→") || line.startsWith("//")
                            ? 12 : 14,
                          color: line.startsWith("↳") || line.startsWith("→")
                            ? "#D63F5E"
                            : line.startsWith("//")
                            ? "#9CA3AF"
                            : msg.role === "user" ? "white" : "#374151",
                          margin: li > 0 ? "6px 0 0" : 0,
                          lineHeight: 1.6,
                        }}
                      >
                        {line}
                      </p>
                    ))}
                    {/* Typing indicator */}
                    {msg.role === "agent" && shown < msg.lines.length && (
                      <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            style={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              background: "#9CA3AF",
                              display: "block",
                              animation: `typing-bounce 1s ease-in-out ${i * 0.15}s infinite`,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {typing && (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#D63F5E", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 11, color: "#fff", fontWeight: 700 }}>S</span>
                </div>
                <div style={{ background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: "4px 14px 14px 14px", padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[0, 1, 2].map((i) => (
                      <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#555", display: "block", animation: `typing-bounce 1s ease-in-out ${i * 0.15}s infinite` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          <div
            style={{
              display: "flex",
              gap: 8,
              padding: "0 20px 12px",
              flexWrap: "wrap",
            }}
          >
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                disabled={typing}
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 11,
                  color: "#6B7280",
                  background: "rgba(0,0,0,0.04)",
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  padding: "5px 12px",
                  cursor: typing ? "default" : "pointer",
                  transition: "border-color 0.15s, color 0.15s",
                  opacity: typing ? 0.5 : 1,
                }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              display: "flex",
              gap: 0,
              borderTop: "1px solid #E5E7EB",
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              onFocus={handleFocus}
              onTouchStart={handleTouchStart}
              placeholder="Écrivez n'importe quoi..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                padding: "14px 20px",
                fontFamily: "var(--font-dm-sans)",
                fontSize: 16, // 16px minimum — évite le zoom auto sur iOS
                color: "#111827",
              }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={typing || !input.trim()}
              style={{
                background: input.trim() && !typing ? "#D63F5E" : "transparent",
                border: "none",
                borderLeft: "1px solid #E5E7EB",
                padding: "14px 20px",
                cursor: input.trim() && !typing ? "pointer" : "default",
                transition: "background 0.2s",
                borderRadius: "0 0 16px 0",
              }}
            >
              <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 13, color: input.trim() && !typing ? "#fff" : "#9CA3AF" }}>
                →
              </span>
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p
          style={{
            fontFamily: "var(--font-space-mono)",
            fontSize: 11,
            color: "#9CA3AF",
            marginTop: 16,
            maxWidth: 680,
          }}
        >
          Simulation · L&apos;agent réel se connecte à vos vrais outils (Gmail, Calendar, CRM)
        </p>
      </div>
    </section>
  );
}
