import { NextRequest, NextResponse } from "next/server";

const MAX_BODY_BYTES = 10_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HEADER_INJECTION_RE = /[\r\n\0]/;

function sanitizeForLog(s: string, maxLen = 200): string {
  return s.replace(/[\r\n\t]/g, " ").slice(0, maxLen);
}

function hasHeaderInjection(s: string): boolean {
  return HEADER_INJECTION_RE.test(s);
}

export async function POST(req: NextRequest) {
  // Origin check (CSRF defence — also required when auth is added)
  const origin = req.headers.get("origin");
  const allowed = ["https://swissagentnetwork.ch", "https://www.swissagentnetwork.ch"];
  if (origin && !allowed.includes(origin) && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Origine non autorisée" }, { status: 403 });
  }

  // Content-Type guard
  const ct = req.headers.get("content-type") ?? "";
  if (!ct.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type invalide" }, { status: 415 });
  }

  // Body size cap (Content-Length may be spoofed — read raw text first)
  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Requête trop grande" }, { status: 413 });
  }

  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Requête trop grande" }, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Format invalide" }, { status: 400 });
    }

    const { name, email, company, message } = body as Record<string, unknown>;

    // Type validation — reject arrays/objects passed as field values
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      (company !== undefined && typeof company !== "string")
    ) {
      return NextResponse.json({ error: "Type de champ invalide" }, { status: 400 });
    }

    // Presence check
    if (!name.trim() || !email.trim() || !message.trim()) {
      return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
    }

    // Email format
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Email invalide" }, { status: 400 });
    }

    // Header injection guard — blocks \r\n\0 in any field
    for (const [, val] of Object.entries({ name, email, company: company ?? "", message })) {
      if (hasHeaderInjection(val as string)) {
        return NextResponse.json({ error: "Caractère invalide détecté" }, { status: 400 });
      }
    }

    // Field length caps
    if (name.length > 100 || email.length > 254 || ((company as string) ?? "").length > 100 || message.length > 5000) {
      return NextResponse.json({ error: "Champ trop long" }, { status: 400 });
    }

    // TODO: connect to your email provider (Resend, SendGrid, etc.)
    // TODO: add rate limiting via @upstash/ratelimit before production
    console.log("Contact form submission:", {
      name: sanitizeForLog(name),
      email: sanitizeForLog(email),
      company: sanitizeForLog(company ?? ""),
      message: sanitizeForLog(message),
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
