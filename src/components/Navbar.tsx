"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LivePill from "./LivePill";
import UserMenu from "./UserMenu";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { href: "/agents", label: "Agents" },
  { href: "/integrations", label: "Intégrations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "À propos" },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useGSAP(() => {
    ScrollTrigger.create({
      start: "80 top",
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s, border-color 0.3s",
        background: scrolled || menuOpen ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled || menuOpen ? "blur(20px)" : "none",
        borderBottom: scrolled || menuOpen
          ? "1px solid #E5E7EB"
          : "1px solid transparent",
      }}
    >
      {/* 3-column grid: logo | nav | cta */}
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 40px",
          height: 64,
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
        }}
      >
        {/* Left: Logo */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Swiss Agent Network"
              style={{ height: 36, width: "auto", display: "block" }}
            />
          </Link>
        </div>

        {/* Center: Desktop nav */}
        <nav className="hidden md:flex" style={{ alignItems: "center", gap: 32 }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                color: pathname === link.href ? "#111827" : "#6B7280",
                textDecoration: "none",
                transition: "color 0.15s",
                whiteSpace: "nowrap",
                fontWeight: pathname === link.href ? 500 : 400,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: LivePill + CTA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            justifyContent: "flex-end",
          }}
        >
          <div className="hidden lg:block">
            <LivePill />
          </div>
          <div className="hidden md:block">
            <UserMenu />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 8,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 1.5,
                  background: "#374151",
                  borderRadius: 1,
                  transition: "all 0.2s",
                  transformOrigin: "center",
                  transform:
                    i === 0 && menuOpen ? "rotate(45deg) translate(4.5px, 4.5px)" :
                    i === 1 && menuOpen ? "scaleX(0)" :
                    i === 2 && menuOpen ? "rotate(-45deg) translate(4.5px, -4.5px)" :
                    "none",
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              borderTop: "1px solid #E5E7EB",
              overflow: "hidden",
              background: "rgba(255,255,255,0.97)",
            }}
          >
            <nav style={{ display: "flex", flexDirection: "column", padding: "16px 24px", gap: 4 }}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: 16,
                    color: pathname === link.href ? "#111827" : "#6B7280",
                    padding: "14px 0",
                    borderBottom: "1px solid #E5E7EB",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://app.swissagentnetwork.ch/signup"
                style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: 15,
                  fontWeight: 500,
                  background: "#D63F5E",
                  color: "white",
                  padding: "14px 24px",
                  borderRadius: 6,
                  textAlign: "center",
                  textDecoration: "none",
                  marginTop: 12,
                  display: "block",
                }}
              >
                Démarrer
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
