"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

interface Profile {
  plan?: string;
}

/* ── Inline style objects ── */
const S = {
  trigger: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "5px 12px 5px 5px",
    border: "1px solid rgba(0,0,0,0.12)",
    borderRadius: 100,
    cursor: "pointer",
    background: "transparent",
    transition: "border-color 0.2s",
  } as React.CSSProperties,

  avatar: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "#D63F5E",
    color: "white",
    fontFamily: "var(--font-space-mono)",
    fontSize: 11,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  } as React.CSSProperties,

  name: {
    fontSize: 14,
    color: "#374151",
    fontFamily: "var(--font-dm-sans)",
    whiteSpace: "nowrap",
  } as React.CSSProperties,

  dropdown: {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    width: 248,
    background: "#FFFFFF",
    border: "1px solid #E5E7EB",
    borderRadius: 12,
    padding: 8,
    boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
    zIndex: 300,
  } as React.CSSProperties,

  header: {
    padding: "8px 12px 10px",
    display: "flex",
    flexDirection: "column",
    gap: 3,
  } as React.CSSProperties,

  email: {
    fontFamily: "var(--font-dm-sans)",
    fontSize: 13,
    color: "#6B7280",
  } as React.CSSProperties,

  plan: {
    fontFamily: "var(--font-space-mono)",
    fontSize: 10,
    color: "#D63F5E",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  } as React.CSSProperties,

  divider: {
    height: 1,
    background: "#E5E7EB",
    margin: "4px 0",
  } as React.CSSProperties,

  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 12px",
    borderRadius: 8,
    fontSize: 14,
    color: "#374151",
    fontFamily: "var(--font-dm-sans)",
    textDecoration: "none",
    cursor: "pointer",
    width: "100%",
    background: "none",
    border: "none",
    textAlign: "left",
  } as React.CSSProperties,

  itemMuted: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "9px 12px",
    borderRadius: 8,
    fontSize: 14,
    color: "#9CA3AF",
    fontFamily: "var(--font-dm-sans)",
    width: "100%",
  } as React.CSSProperties,

  comingSoon: {
    marginLeft: "auto",
    fontFamily: "var(--font-space-mono)",
    fontSize: 9,
    background: "rgba(0,0,0,0.05)",
    color: "#9CA3AF",
    padding: "2px 6px",
    borderRadius: 4,
    whiteSpace: "nowrap",
  } as React.CSSProperties,

  loginLink: {
    fontFamily: "var(--font-dm-sans)",
    fontSize: 14,
    color: "#6B7280",
    textDecoration: "none",
    padding: "8px 4px",
    transition: "color 0.15s",
    whiteSpace: "nowrap",
  } as React.CSSProperties,

  ctaButton: {
    fontFamily: "var(--font-dm-sans)",
    fontSize: 14,
    fontWeight: 500,
    background: "#111827",
    color: "white",
    padding: "8px 18px",
    borderRadius: 6,
    textDecoration: "none",
    transition: "background 0.15s",
    whiteSpace: "nowrap",
  } as React.CSSProperties,
};

/* ── SVG icons ── */
const IconGrid = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "#9CA3AF" }}>
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
  </svg>
);
const IconUser = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "#9CA3AF" }}>
    <circle cx="12" cy="8" r="5" /><path d="M3 21v-1a9 9 0 0 1 18 0v1" />
  </svg>
);
const IconCard = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "#9CA3AF" }}>
    <rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" />
  </svg>
);
const IconLogout = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: "#9CA3AF" }}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const IconChevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0, color: "#9CA3AF" }}>
    <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function UserMenu() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
      if (data.user) {
        supabase
          .from("profiles")
          .select("plan")
          .eq("id", data.user.id)
          .single()
          .then(({ data: p }) => setProfile(p));
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  async function handleLogout() {
    setOpen(false);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (loading) return null;

  if (!user) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <a href="/login" style={S.loginLink}>
          Se connecter
        </a>
        <a href="https://app.swissagentnetwork.ch/signup" style={S.ctaButton}>
          Démarrer →
        </a>
      </div>
    );
  }

  const rawName = (user.user_metadata?.full_name as string | undefined) ?? user.email ?? "";
  const initials = rawName
    .split(/[\s@]/)
    .slice(0, 2)
    .map((p: string) => p[0]?.toUpperCase() ?? "")
    .join("") || "?";
  const firstName =
    (user.user_metadata?.full_name as string | undefined)?.split(" ")[0] ??
    user.email?.split("@")[0] ??
    "";

  const itemHover = (id: string) => ({
    ...S.item,
    background: hoveredItem === id ? "#F3F4F6" : "none",
    color: hoveredItem === id ? "#111827" : "#374151",
  });

  const dangerHover = {
    ...S.item,
    background: hoveredItem === "logout" ? "rgba(214,63,94,0.06)" : "none",
    color: hoveredItem === "logout" ? "#D63F5E" : "#374151",
  };

  return (
    <div ref={dropdownRef} style={{ position: "relative" }}>
      {/* Trigger */}
      <button onClick={() => setOpen(!open)} style={S.trigger}>
        <div style={S.avatar}>{initials}</div>
        <span style={S.name}>{firstName}</span>
        <IconChevron />
      </button>

      {/* Dropdown */}
      {open && (
        <div style={S.dropdown}>
          {/* Header */}
          <div style={S.header}>
            <span style={S.email}>{user.email}</span>
            {profile?.plan && <span style={S.plan}>{profile.plan}</span>}
          </div>

          <div style={S.divider} />

          <a
            href="https://app.swissagentnetwork.com/dashboard"
            style={itemHover("dashboard")}
            onMouseEnter={() => setHoveredItem("dashboard")}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => setOpen(false)}
          >
            <IconGrid />
            Mon dashboard
          </a>

          <a
            href="https://app.swissagentnetwork.com/dashboard/agent"
            style={itemHover("agent")}
            onMouseEnter={() => setHoveredItem("agent")}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => setOpen(false)}
          >
            <IconUser />
            Mon agent
          </a>

          <div style={S.divider} />

          <div style={S.itemMuted}>
            <IconCard />
            <span>Facturation</span>
            <span style={S.comingSoon}>Bientôt</span>
          </div>

          <div style={S.divider} />

          <button
            onClick={handleLogout}
            style={dangerHover}
            onMouseEnter={() => setHoveredItem("logout")}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <IconLogout />
            Se déconnecter
          </button>
        </div>
      )}
    </div>
  );
}
