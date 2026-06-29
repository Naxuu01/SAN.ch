import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Swiss Agent Network";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080808",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px",
          fontFamily: "monospace",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "auto",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              background: "#D63F5E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            SAN
          </div>
          <span style={{ color: "#ededed", fontSize: 16, fontWeight: 700, letterSpacing: "0.1em" }}>
            Swiss Agent Network
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            color: "#ededed",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
          }}
        >
          Votre premier employé
          <br />
          qui ne dort jamais.
        </div>

        {/* Subtitle */}
        <div style={{ color: "#6b6b6b", fontSize: 20 }}>
          Un agent IA pour votre PME — à 390 CHF/mois — Suisse
        </div>
      </div>
    ),
    { ...size }
  );
}
