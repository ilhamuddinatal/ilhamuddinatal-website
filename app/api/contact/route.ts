import { NextResponse } from "next/server";
import { getSupabaseAdmin, getSupabaseAnon } from "@/lib/supabase";
import { profile } from "@/lib/content";

// Simple in-memory rate limit (per instance). For production scale,
// move this to Upstash/Redis or Supabase.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const subject = String(body.subject ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  const honeypot = String(body.website ?? "");

  if (honeypot) return NextResponse.json({ ok: true }); // silently drop bots
  if (!name || !subject || message.length < 5 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, code: "validation" }, { status: 422 });
  }

  // Prefer service role; otherwise the anon client + the public-insert RLS
  // policy on contact_messages (see supabase/fix-policies.sql). Reading
  // messages still requires the owner account.
  const supabase = getSupabaseAdmin() ?? getSupabaseAnon();
  if (!supabase) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  const { error } = await supabase.from("contact_messages")
    .insert({ name, email, subject, message, status: "unread" });
  if (error) return NextResponse.json({ ok: false, code: "db_error" }, { status: 500 });

  // Optional Resend email notification (only when configured).
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (resendKey && from) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [profile.email], reply_to: email,
          subject: `[ilhamuddinatal.com] ${subject}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });
    } catch { /* message is already stored; notification is best-effort */ }
  }
  return NextResponse.json({ ok: true });
}
