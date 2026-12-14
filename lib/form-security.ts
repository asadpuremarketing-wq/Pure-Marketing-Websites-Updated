/**
 * Helpers for public form endpoints (/api/contact, /api/book-call):
 * HTML escaping for email templates, input validation, a honeypot +
 * minimum-fill-time bot check, and a best-effort per-IP rate limit.
 */

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escape a user-supplied value for safe insertion into an HTML email. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}

/** Trim a value and cap its length. Non-strings become "". */
export function clean(value: unknown, max = 200): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(email);
}

/** Digits, spaces and common phone punctuation only, 7–20 chars. */
export function isValidPhone(phone: string): boolean {
  return /^[+\d][\d\s().-]{6,19}$/.test(phone);
}

/** Name of the hidden honeypot input. Real visitors never see or fill it. */
export const HONEYPOT_FIELD = "company_website";
/** Submissions faster than this after the form rendered are almost certainly bots. */
export const MIN_FILL_MS = 3000;

/**
 * True when the request looks automated: honeypot filled, or the form was
 * submitted implausibly fast. `startedAt` is the client timestamp sent with the form.
 */
export function looksLikeBot(body: Record<string, unknown>): boolean {
  if (clean(body[HONEYPOT_FIELD])) return true;
  const startedAt = Number(body.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) return true;
  return false;
}

/* ── rate limiting ─────────────────────────────────────────────
   In-memory, per server instance. On serverless hosting each instance
   keeps its own window, so this blunts bursts rather than guaranteeing a
   global limit. Swap for a shared store (e.g. Upstash/Redis) if abuse
   becomes a real problem. */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    // Drop stale keys so the map can't grow without bound.
    hits.forEach((times, k) => {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    });
  }
  return true;
}

export function clientIp(headers: Headers): string {
  return (headers.get("x-forwarded-for")?.split(",")[0] ?? headers.get("x-real-ip") ?? "unknown").trim();
}
