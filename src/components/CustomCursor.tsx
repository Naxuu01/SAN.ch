"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    // Touch / coarse pointer: skip custom cursor
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("cursor-custom-active");

    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    gsap.set(dot, { xPercent: -50, yPercent: -50 });

    const setRX = gsap.quickTo(ring, "x", { duration: 0.18, ease: "power2.out" });
    const setRY = gsap.quickTo(ring, "y", { duration: 0.18, ease: "power2.out" });
    const setDX = gsap.quickTo(dot, "x", { duration: 0.04 });
    const setDY = gsap.quickTo(dot, "y", { duration: 0.04 });

    const onMove = (e: MouseEvent) => {
      setRX(e.clientX);
      setRY(e.clientY);
      setDX(e.clientX);
      setDY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(".terminal-window")) {
        gsap.to(ring, { scale: 1, backgroundColor: "white", duration: 0.2 });
      } else if (t.closest("a, button")) {
        gsap.to(ring, {
          scale: 2.8,
          backgroundColor: "transparent",
          borderColor: "#D63F5E",
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    const onOut = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest(".terminal-window") || t.closest("a, button")) {
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "white",
          borderColor: "transparent",
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      document.body.classList.remove("cursor-custom-active");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "12px",
          height: "12px",
          background: "white",
          borderRadius: "50%",
          border: "1px solid transparent",
          pointerEvents: "none",
          zIndex: 99998,
          willChange: "transform",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "3px",
          height: "3px",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
        }}
      />
    </>
  );
}
