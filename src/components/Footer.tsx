import Link from "next/link";

const COLS = [
  {
    title: "Produit",
    links: [
      { href: "/agents", label: "Agents" },
      { href: "/integrations", label: "Intégrations" },
      { href: "/pricing", label: "Pricing" },
      { href: "https://app.swissagentnetwork.ch", label: "Dashboard" },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { href: "/about", label: "À propos" },
      { href: "/contact", label: "Contact" },
      { href: "/legal/privacy", label: "Mentions légales" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "#111827",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "72px 80px 40px",
        }}
      >
        <div className="footer-grid">
          {/* Col 1: Brand */}
          <div>
            <Link href="/" style={{ display: "inline-block", marginBottom: 20 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="Swiss Agent Network" style={{ height: 28, width: "auto" }} />
            </Link>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: "#9CA3AF",
                lineHeight: 1.65,
                maxWidth: 260,
                margin: 0,
              }}
            >
              L&apos;IA au service des PME romandes. Automatisez sans compromis.
            </p>
          </div>

          {/* Cols 2-3: Links */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h3
                style={{
                  fontFamily: "var(--font-space-mono)",
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#F9FAFB",
                  marginBottom: 20,
                  margin: "0 0 20px",
                }}
              >
                {col.title}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Col 4: Contact */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-space-mono)",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#E0E0E0",
                margin: "0 0 20px",
              }}
            >
              Contact
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href="mailto:info@swissagentnetwork.com" className="footer-link">
                info@swissagentnetwork.com
              </a>
              <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 14, color: "#9CA3AF" }}>
                Basé à Genève, Suisse
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 11, color: "#6B7280" }}>
            © 2026 Swiss Agent Network · Données hébergées en Europe
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16A34A", flexShrink: 0 }} />
            <span style={{ fontFamily: "var(--font-space-mono)", fontSize: 11, color: "#6B7280" }}>
              Système opérationnel
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
