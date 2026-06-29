"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const STATS = [
  { value: 3, suffix: "h/jour", label: "perdues sur les emails et l'administratif" },
  { value: 40, suffix: "%", label: "des leads non relancés faute de temps" },
  { value: 2400, prefix: "CHF ", suffix: "/mois", label: "coût moyen d'une assistante administrative" },
] as const;

function CountUp({
  target,
  prefix = "",
  suffix = "",
  duration = 1800,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const startedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [inView, target, duration]);

  const formatted =
    target >= 1000 ? count.toLocaleString("fr-CH") : count.toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsCountUp() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#1a1a1a]">
      {STATS.map((stat) => (
        <div key={stat.label} className="bg-[#080808] p-10">
          <div className="font-(family-name:--font-space-mono) text-[#D63F5E] text-5xl sm:text-7xl font-bold mb-4 leading-none tabular-nums">
            <CountUp
              target={stat.value}
              prefix={"prefix" in stat ? stat.prefix : ""}
              suffix={stat.suffix}
            />
          </div>
          <div className="font-(family-name:--font-dm-sans) text-[#6b6b6b] text-sm leading-relaxed">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
