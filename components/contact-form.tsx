"use client";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Send, TriangleAlert } from "lucide-react";
import { getDict, type Locale } from "@/lib/i18n";

type State = "idle" | "sending" | "success" | "error" | "notConfigured" | "invalid";

export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      subject: String(fd.get("subject") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      website: String(fd.get("website") || ""), // honeypot
    };
    if (!payload.name || !payload.subject || payload.message.length < 5 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setState("invalid");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };
      if (res.ok && data.ok) { setState("success"); e.currentTarget.reset(); }
      else if (data.code === "not_configured") setState("notConfigured");
      else setState("error");
    } catch { setState("error"); }
  }

  const field = "w-full rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/15 outline-none transition placeholder:text-soft focus:ring-accent/70";
  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-7 sm:p-8" aria-describedby="contact-status">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-soft">{t.contact.name} *</span>
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-soft">{t.contact.yourEmail} *</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" dir="ltr" className={`${field} text-start`} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-semibold text-soft">{t.contact.subject} *</span>
        <input name="subject" required maxLength={200} className={field} />
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-semibold text-soft">{t.contact.message} *</span>
        <textarea name="message" required rows={6} maxLength={5000} className={field} />
      </label>
      {/* Honeypot: hidden from humans, catches bots */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" disabled={state === "sending"}
        className="glow mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 font-bold text-navy-950 transition hover:brightness-110 disabled:opacity-60">
        <Send size={16} aria-hidden /> {state === "sending" ? t.contact.sending : t.buttons.send}
      </button>
      <div id="contact-status" role="status" aria-live="polite">
        {state === "success" && <p className="mt-5 flex items-center gap-2 font-semibold text-emerald-300"><CheckCircle2 size={18} aria-hidden />{t.contact.success}</p>}
        {state === "invalid" && <p className="mt-5 flex items-center gap-2 font-semibold text-amber-300"><TriangleAlert size={18} aria-hidden />{t.contact.validation}</p>}
        {state === "notConfigured" && <p className="mt-5 flex items-start gap-2 font-semibold text-amber-300"><TriangleAlert size={18} className="mt-0.5 shrink-0" aria-hidden />{t.contact.notConfigured}</p>}
        {state === "error" && <p className="mt-5 flex items-center gap-2 font-semibold text-red-300"><TriangleAlert size={18} aria-hidden />{t.contact.error}</p>}
      </div>
    </form>
  );
}
