"use client";

import { createElement, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface Props {
  children: string;
  className?: string;
  as?: Tag;
  delay?: number;
}

export default function RevealText({ children, className, as = "p", delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const split = new SplitType(el, { types: "words,chars" });
    const chars = split.chars ?? [];
    if (!chars.length) return;

    // Each word becomes an overflow:hidden clip container
    split.words?.forEach((word) => {
      word.style.display = "inline-block";
      word.style.overflow = "hidden";
      word.style.verticalAlign = "bottom";
      word.style.paddingBottom = "0.05em"; // prevent clipping descenders
    });

    gsap.from(chars, {
      y: "115%",
      opacity: 0,
      stagger: 0.016,
      duration: 0.72,
      ease: "expo.out",
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      split.revert();
    };
  }, [delay]);

  return createElement(as, { ref, className, suppressHydrationWarning: true }, children);
}
