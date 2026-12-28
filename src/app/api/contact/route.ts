import { inquirySchema } from "@/lib/validation";

/**
 * Receives an inquiry and mails it through Resend's HTTP API.
 * Needs RESEND_API_KEY, CONTACT_TO and CONTACT_FROM (see .env.example). Until they are set
 * it answers 503 and the form says the message was not sent.
 */
const WINDOW_MS = 10 * 60_000;
const LIMIT = 5;
// Per server instance only: enough to slow a simple bot. Add host-level limits for more.
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const reply = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, "too_large");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, "invalid");
  }
  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success) return reply(400, "invalid");
  const d = parsed.data;
  if (d.website) return reply(400, "invalid");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return reply(429, "limited");

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return reply(503, "not_configured");

  const text = [`会社名: ${d.company}`, `担当者名: ${d.name}`, `メール: ${d.email}`, `郵便番号: ${d.postal || "未記入"}`, `ご住所: ${d.address || "未記入"}`, `電話番号: ${d.tel || "未記入"}`, `ご相談の種類: ${d.category}`, "", d.message].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: d.email, subject: `【お問い合わせ】${d.category}／${d.company}`, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`mail service answered ${res.status}`);
  } catch (error) {
    console.error("contact:", error instanceof Error ? error.message : "unknown error");
    return reply(502, "send_failed");
  }
  return reply(200);
}
