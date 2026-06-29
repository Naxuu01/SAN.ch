"use client";

import { useState } from "react";

interface Props {
  name: string;
  logoUrl: string | null;
  initials: string;
  color: string;
}

export default function IntegrationLogo({ name, logoUrl, initials, color }: Props) {
  const [failed, setFailed] = useState(false);

  if (logoUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt={name}
        onError={() => setFailed(true)}
        style={{ width: 40, height: 40, objectFit: "contain", flexShrink: 0 }}
      />
    );
  }

  // Fallback: colored initials badge
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 8,
        background: color + "22",
        border: `1px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: initials.length > 2 ? 9 : 12,
          fontWeight: 700,
          color: color,
          letterSpacing: "0.02em",
        }}
      >
        {initials}
      </span>
    </div>
  );
}
