"use client";

import { useEffect, useState, useRef } from "react";

const SEQUENCES = [
  { type: "cmd" as const, text: "> Analyse emails entrants...", pauseAfter: 900 },
  { type: "out" as const, text: "3 emails non lus de prospects", pauseAfter: 1100 },
  { type: "cmd" as const, text: "> Création devis Jean Moreau — CHF 2'400", pauseAfter: 650 },
  { type: "cmd" as const, text: "> Envoi en cours...", pauseAfter: 500 },
  { type: "out" as const, text: "✓ Devis envoyé. RDV créé J+3.", pauseAfter: 2500 },
];

type Line = { type: "cmd" | "out"; text: string };

function randCharDelay() {
  return 16 + Math.floor(Math.random() * 48);
}

export default function TerminalAnimation() {
  const [completedLines, setCompletedLines] = useState<Line[]>([]);
  const [typingText, setTypingText] = useState<{ type: "cmd" | "out"; chars: string } | null>(null);
  const mountedRef = useRef(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mountedRef.current = true;

    function sched(fn: () => void, ms: number) {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        if (mountedRef.current) fn();
      }, ms);
    }

    function typeChar(seqIdx: number, charIdx: number, done: Line[]) {
      const seq = SEQUENCES[seqIdx];
      setTypingText({ type: seq.type, chars: seq.text.slice(0, charIdx) });

      if (charIdx < seq.text.length) {
        sched(() => typeChar(seqIdx, charIdx + 1, done), randCharDelay());
      } else {
        sched(() => {
          const newDone: Line[] = [...done, { type: seq.type, text: seq.text }];
          setCompletedLines(newDone);
          setTypingText(null);
          sched(() => {
            if (seqIdx + 1 < SEQUENCES.length) {
              typeChar(seqIdx + 1, 0, newDone);
            } else {
              sched(() => {
                setCompletedLines([]);
                setTypingText(null);
                sched(() => typeChar(0, 0, []), 300);
              }, 1500);
            }
          }, seq.pauseAfter);
        }, 60);
      }
    }

    sched(() => typeChar(0, 0, []), 700);

    return () => {
      mountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="w-full max-w-lg border border-[#1a1a1a] bg-[#0d0d0d] font-(family-name:--font-space-mono)">
      {/* Header bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-[#1a1a1a]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2a]" />
        </div>
        <span className="text-[#6b6b6b] text-[10px] tracking-wider ml-2">agent@san — assistant</span>
      </div>

      {/* Terminal output */}
      <div className="p-5 min-h-[200px] space-y-2">
        {completedLines.map((line, i) => (
          <div
            key={i}
            className={`text-xs leading-relaxed ${
              line.type === "out" ? "text-[#00FF85]" : "text-[#F0F0F0]"
            }`}
          >
            {line.text}
          </div>
        ))}
        {typingText !== null && (
          <div
            className={`text-xs leading-relaxed ${
              typingText.type === "out" ? "text-[#00FF85]" : "text-[#F0F0F0]"
            }`}
          >
            {typingText.chars}
            <span className="cursor-blink">▋</span>
          </div>
        )}
        {typingText === null && completedLines.length === 0 && (
          <div className="text-xs text-[#F0F0F0]">
            <span className="cursor-blink">▋</span>
          </div>
        )}
      </div>
    </div>
  );
}
