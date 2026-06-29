"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

type LineType = "command" | "process" | "success" | "output" | "output-success" | "meta" | "separator";

interface Line {
  type: LineType;
  text: string;
  prefix?: string;
  delay: number;
  instant?: boolean;
}

const LINES: Line[] = [
  { type: "command",        prefix: "agent@san ~ % ", text: "scan --inbox --unread",                              delay: 500 },
  { type: "process",        text: "Connexion Gmail...",                                                           delay: 300, instant: true },
  { type: "success",        text: "✓ 12 emails chargés — 3 urgents, 2 prospects",                                delay: 800 },
  { type: "command",        prefix: "agent@san ~ % ", text: "process --prospects --auto-quote",                   delay: 600 },
  { type: "process",        text: "Analyse des prospects...",                                                     delay: 400, instant: true },
  { type: "output",         text: "↳ Jean Moreau <jean@moreau-sa.ch>",                                           delay: 200 },
  { type: "output-success", text: "  Devis CHF 2'400 généré → envoyé",                                          delay: 300 },
  { type: "output",         text: "↳ Marie Rochat <m.rochat@cabinet.ch>",                                        delay: 200 },
  { type: "output-success", text: "  Relance planifiée → J+2 09:00",                                            delay: 300 },
  { type: "command",        prefix: "agent@san ~ % ", text: "sync --crm --calendar",                             delay: 800 },
  { type: "success",        text: "✓ HubSpot mis à jour · RDV créé · Tâche clôturée",                           delay: 600 },
  { type: "separator",      text: "",                                                                             delay: 200 },
  { type: "meta",           text: "⚡ Temps total : 8.3s · Actions : 6 · Humain requis : 0",                    delay: 400 },
];

// ms per character by type
const CHAR_MS: Record<LineType, number> = {
  command:        45,
  process:        0,  // instant
  success:        8,
  output:         8,
  "output-success": 8,
  meta:           8,
  separator:      0,
};

const COLORS: Record<LineType, string> = {
  command:        "#E0E0E0",
  process:        "#888888",
  success:        "#00FF85",
  output:         "#B0B0B0",
  "output-success": "#4ADE80",
  meta:           "#D63F5E",
  separator:      "transparent",
};

const GLOWS: Partial<Record<LineType, string>> = {
  success: "0 0 10px rgba(0,255,133,0.7)",
  meta:    "0 0 8px rgba(214,63,94,0.5)",
};

export interface TerminalHandle {
  start: () => void;
}

const TerminalImmersive = forwardRef<TerminalHandle>(function TerminalImmersive(_, ref) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const startedRef = useRef(false);

  const wait = useCallback((ms: number, signal: AbortSignal) =>
    new Promise<void>((res, rej) => {
      if (signal.aborted) return rej(new DOMException("aborted", "AbortError"));
      const id = setTimeout(res, ms);
      signal.addEventListener("abort", () => { clearTimeout(id); rej(new DOMException("aborted", "AbortError")); }, { once: true });
    }), []);

  const typeText = useCallback(
    async (span: HTMLSpanElement, text: string, msPerChar: number, signal: AbortSignal) => {
      for (const ch of text) {
        if (signal.aborted) return;
        span.textContent += ch;
        if (msPerChar > 0) {
          const jitter = Math.random() * 18;
          await wait(msPerChar + jitter, signal);
        }
      }
    }, [wait]);

  const runSequence = useCallback(async () => {
    const body = bodyRef.current;
    if (!body) return;

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const { signal } = ctrl;

    // Fade-clear
    body.style.opacity = "0";
    await wait(200, signal).catch(() => null);
    if (signal.aborted) return;
    body.innerHTML = "";
    body.style.opacity = "1";

    try {
      for (const line of LINES) {
        if (signal.aborted) return;
        if (line.delay > 0) await wait(line.delay, signal);
        if (signal.aborted) return;

        if (line.type === "separator") {
          const sep = document.createElement("div");
          sep.style.height = "6px";
          body.appendChild(sep);
          continue;
        }

        const row = document.createElement("div");
        row.style.cssText = `
          display: flex; align-items: baseline; gap: 0;
          margin-bottom: 2px; min-height: 22px; line-height: 1.8;
        `;

        const isCommand = line.type === "command";
        const isProcess = line.type === "process" || line.instant;
        const ms = isProcess ? 0 : CHAR_MS[line.type];

        // Prefix (commands only)
        if (isCommand && line.prefix) {
          const pfx = document.createElement("span");
          pfx.style.cssText = `
            color: #666; font-size: 13px; white-space: pre;
            font-family: var(--font-mono), "JetBrains Mono", monospace;
            flex-shrink: 0;
          `;
          pfx.textContent = line.prefix;
          row.appendChild(pfx);
        }

        const span = document.createElement("span");
        span.style.cssText = `
          color: ${COLORS[line.type]};
          font-size: 13px;
          font-family: var(--font-mono), "JetBrains Mono", monospace;
          white-space: pre-wrap;
          word-break: break-all;
          flex: 1;
          ${line.type === "process" ? "font-style: italic;" : ""}
          ${line.type === "meta" ? "font-weight: 500;" : ""}
          ${GLOWS[line.type] ? `text-shadow: ${GLOWS[line.type]};` : ""}
        `;

        const cur = document.createElement("span");
        cur.className = "cursor-blink";
        cur.style.cssText = `
          color: #444; font-size: 13px; flex-shrink: 0;
          font-family: var(--font-mono), monospace;
        `;
        cur.textContent = "█";

        row.appendChild(span);
        if (!isProcess) row.appendChild(cur);
        body.appendChild(row);
        body.scrollTop = body.scrollHeight;

        if (isProcess) {
          span.textContent = line.text;
        } else {
          await typeText(span, line.text, ms, signal);
          if (signal.aborted) return;
          cur.remove();
        }

        body.scrollTop = body.scrollHeight;
      }

      // Final blinking cursor
      const finalRow = document.createElement("div");
      finalRow.style.height = "22px";
      const finalCur = document.createElement("span");
      finalCur.className = "cursor-blink";
      finalCur.style.cssText = `
        color: #00FF85; font-size: 13px;
        font-family: var(--font-mono), monospace;
      `;
      finalCur.textContent = "█";
      finalRow.appendChild(finalCur);
      body.appendChild(finalRow);

      await wait(3000, signal);
      if (!signal.aborted) runSequence();
    } catch {
      // aborted
    }
  }, [typeText, wait]);

  useImperativeHandle(ref, () => ({
    start: () => {
      if (startedRef.current) return;
      startedRef.current = true;
      runSequence();
    },
  }));

  useEffect(() => () => { abortRef.current?.abort(); }, []);

  return (
    <div
      className="terminal-window flex flex-col flex-1"
      style={{
        background: "#0C0C0C",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: [
          "0 0 0 1px rgba(214,63,94,0.08)",
          "0 0 40px rgba(214,63,94,0.1)",
          "0 0 80px rgba(214,63,94,0.06)",
          "inset 0 0 30px rgba(0,0,0,0.4)",
        ].join(", "),
        minHeight: "500px",
        overflow: "hidden",
      }}
    >
      {/* macOS title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "12px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(0,0,0,0.3)",
          flexShrink: 0,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57", flexShrink: 0 }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E", flexShrink: 0 }} />
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840", flexShrink: 0 }} />
        <span
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "11px",
            color: "#3a3a3a",
            marginLeft: 12,
            letterSpacing: "0.05em",
          }}
        >
          agent@san — bash
        </span>
      </div>

      {/* Body — grows to fill available space */}
      <div
        ref={bodyRef}
        className="terminal-body"
        style={{
          padding: "20px",
          flex: 1,
          overflowY: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "#333 transparent",
          transition: "opacity 0.15s ease",
        }}
      />
    </div>
  );
});

export default TerminalImmersive;
