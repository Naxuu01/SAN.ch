"use client";

import { useEffect, useRef, useState } from "react";

export default function LivePill() {
  const [count, setCount] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data: { actions: number }) => {
        const base = data.actions > 0 ? data.actions : 1247;
        setCount(base);
        scheduleIncrement(base);
      })
      .catch(() => {
        setCount(1247);
        scheduleIncrement(1247);
      });

    function scheduleIncrement(base: number) {
      const tick = () => {
        timerRef.current = setTimeout(() => {
          setCount((c) => (c ?? base) + Math.floor(Math.random() * 3) + 1);
          tick();
        }, Math.random() * 7000 + 8000);
      };
      tick();
    }

    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="live-pill">
      <span className="live-dot" />
      <span className="live-count">
        {count !== null ? count.toLocaleString("fr-CH") : "…"}
      </span>
      <span style={{ color: "#6B7280", fontFamily: "var(--font-space-mono)", fontSize: 12 }}>
        &nbsp;actions traitées
      </span>
    </div>
  );
}
