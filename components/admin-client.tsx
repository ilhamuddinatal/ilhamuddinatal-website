"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  BarChart3, BookOpen, CheckCircle2, FileText, FolderKanban, GraduationCap, Images,
  Languages, LayoutDashboard, Loader2, Lock, LogOut, Mail, Pencil, Plus, Search,
  Settings, ShieldCheck, Sparkles, Tags, Trash2, User, Wrench, Award, X, XCircle,
} from "lucide-react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { profile } from "@/lib/content";

const sections = [
  ["Overview", LayoutDashboard], ["Analytics", BarChart3], ["Profile", User],
  ["About", FileText], ["Skills", Sparkles], ["Projects", FolderKanban],
  ["Education", GraduationCap], ["Certificates", Award], ["Services", Wrench],
  ["Blog", BookOpen], ["Categories", Tags], ["Messages", Mail],
  ["Media Library", Images], ["SEO Settings", Search], ["Languages", Languages],
  ["Website Settings", Settings], ["Admin Security", ShieldCheck],
] as const;
type Section = (typeof sections)[number][0];
type Row = Record<string, unknown> & { id?: string };

type FieldType = "text" | "textarea" | "number" | "checkbox" | "select" | "date" | "array" | "url" | "email";
type Field = {
  key: string; label: string; type?: FieldType; required?: boolean;
  options?: string[]; dir?: "ltr" | "rtl"; hint?: string; rows?: number;
};
type TableConfig = {
  table: string; title: string; fields: Field[]; titleKey: string;
  orderBy?: string; ascending?: boolean; note?: string;
  defaults?: Record<string, unknown>;
};

const inputCls = "w-full rounded-2xl bg-white/5 px-4 py-2.5 ring-1 ring-white/15 outline-none focus:ring-accent/70 disabled:opacity-50";
const btnCls = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold transition disabled:opacity-50";
const primaryBtn = `${btnCls} glow bg-accent text-navy-950 hover:brightness-110`;
const ghostBtn = `${btnCls} ring-1 ring-white/25 hover:text-accent hover:ring-accent/60`;

function useToast() {
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 5000);
  }, []);
  const node = toast ? (
    <div role="status" className={`fixed bottom-24 left-1/2 z-[100] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-2.5 rounded-2xl px-5 py-4 font-semibold shadow-2xl ring-1 sm:bottom-8 ${
      toast.kind === "ok" ? "bg-emerald-500/15 text-emerald-200 ring-emerald-400/50" : "bg-red-500/15 text-red-200 ring-red-400/50"
    }`}>
      {toast.kind === "ok" ? <CheckCircle2 className="mt-0.5 shrink-0" size={19} /> : <XCircle className="mt-0.5 shrink-0" size={19} />}
      <span className="min-w-0 break-words">{toast.text}</span>
    </div>
  ) : null;
  return { show, node };
}
type Toast = ReturnType<typeof useToast>["show"];

function Panel({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="glass min-w-0 rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold">{title}</h2>
        {action}
      </div>
      <div className="mt-4 space-y-4 leading-relaxed text-soft">{children}</div>
    </section>
  );
}

function FieldInput({ field, value, onChange, disabled }: {
  field: Field; value: unknown; onChange: (v: unknown) => void; disabled?: boolean;
}) {
  const label = (
    <span className="mb-1.5 block text-sm font-semibold text-soft">
      {field.label}{field.required ? " *" : ""}
      {field.hint ? <span className="block text-xs font-normal text-soft/70">{field.hint}</span> : null}
    </span>
  );
  if (field.type === "checkbox") {
    return (
      <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
        <input type="checkbox" checked={Boolean(value)} disabled={disabled}
          onChange={(e) => onChange(e.target.checked)} className="size-5 accent-[#00D9FF]" />
        <span className="text-sm font-semibold text-white">{field.label}</span>
        {field.hint ? <span className="text-xs text-soft/70">{field.hint}</span> : null}
      </label>
    );
  }
  if (field.type === "select") {
    return (
      <label className="block">{label}
        <select value={String(value ?? field.options?.[0] ?? "")} disabled={disabled}
          onChange={(e) => onChange(e.target.value)} className={`${inputCls} [&>option]:bg-navy-900`}>
          {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    );
  }
  if (field.type === "textarea") {
    return (
      <label className="block">{label}
        <textarea value={String(value ?? "")} disabled={disabled} rows={field.rows ?? 4} dir={field.dir}
          onChange={(e) => onChange(e.target.value)} className={inputCls} />
      </label>
    );
  }
  const display = field.type === "array"
    ? (Array.isArray(value) ? value.join(", ") : String(value ?? ""))
    : String(value ?? "");
  return (
    <label className="block">{label}
      <input
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : field.type === "url" ? "url" : field.type === "email" ? "email" : "text"}
        value={display} disabled={disabled} dir={field.dir ?? (field.type === "url" || field.type === "email" ? "ltr" : undefined)}
        required={field.required}
        onChange={(e) => onChange(field.type === "number" ? Number(e.target.value) : e.target.value)}
        className={inputCls} />
    </label>
  );
}

/** Convert form state to a DB payload (arrays from comma text, empty -> null). */
function toPayload(fields: Field[], form: Row): Row {
  const out: Row = {};
  for (const f of fields) {
    const v = form[f.key];
    if (f.type === "checkbox") out[f.key] = Boolean(v);
    else if (f.type === "number") out[f.key] = Number(v ?? 0);
    else if (f.type === "array") {
      out[f.key] = Array.isArray(v) ? v
        : String(v ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    } else {
      const s = String(v ?? "").trim();
      out[f.key] = s === "" ? null : s;
    }
  }
  return out;
}

function badge(row: Row): { text: string; cls: string }[] {
  const out: { text: string; cls: string }[] = [];
  const green = "bg-emerald-400/15 text-emerald-300 ring-emerald-400/40";
  const amber = "bg-amber-400/15 text-amber-300 ring-amber-400/40";
  const gray = "bg-white/10 text-soft ring-white/20";
  if ("published" in row) out.push(row.published ? { text: "published", cls: green } : { text: "unpublished", cls: gray });
  if ("approved" in row) out.push(row.approved ? { text: "approved", cls: green } : { text: "approval pending", cls: amber });
  if ("enabled" in row) out.push(row.enabled ? { text: "enabled", cls: green } : { text: "disabled", cls: gray });
  if ("status" in row && typeof row.status === "string") {
    out.push({ text: row.status, cls: row.status === "published" || row.status === "completed" ? green : amber });
  }
  if ("locale" in row && typeof row.locale === "string") out.push({ text: row.locale.toUpperCase(), cls: gray });
  return out;
}

function CrudSection({ config, toast }: { config: TableConfig; toast: Toast }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<Row | null>(null); // null=closed, {}=new
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) return;
    const { data, error } = await sb.from(config.table).select("*")
      .order(config.orderBy ?? "created_at", { ascending: config.ascending ?? true });
    if (error) { setLoadError(error.message); setRows([]); }
    else { setLoadError(""); setRows((data as Row[]) ?? []); }
  }, [config.table, config.orderBy, config.ascending]);

  useEffect(() => { void load(); }, [load]);

  async function save(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || !editing) return;
    const payload = toPayload(config.fields, editing);
    // Projects approval gate: never publish unapproved (DB constraint too).
    if (config.table === "projects" && payload.published && !payload.approved) {
      toast("err", "A project cannot be published before approval. Tick “Approved” first.");
      return;
    }
    if (config.table === "blog_posts" && payload.status === "published" && !editing.published_at) {
      payload.published_at = new Date().toISOString();
    }
    setSaving(true);
    const result = editing.id
      ? await sb.from(config.table).update(payload).eq("id", editing.id)
      : await sb.from(config.table).insert(payload);
    setSaving(false);
    if (result.error) toast("err", `Save failed: ${result.error.message}`);
    else {
      toast("ok", editing.id ? "Saved. The public site updates within about a minute." : "Added successfully.");
      setEditing(null);
      void load();
    }
  }

  async function remove(row: Row) {
    const name = String(row[config.titleKey] ?? row.id ?? "this item");
    if (!window.confirm(`Delete “${name}” permanently?`)) return;
    const sb = getSupabase();
    if (!sb || !row.id) return;
    setBusyId(row.id);
    const { error } = await sb.from(config.table).delete().eq("id", row.id);
    setBusyId(null);
    if (error) toast("err", `Delete failed: ${error.message}`);
    else { toast("ok", "Deleted."); void load(); }
  }

  async function quickToggle(row: Row, key: string) {
    const sb = getSupabase();
    if (!sb || !row.id) return;
    if (config.table === "projects" && key === "published" && !row.published && !row.approved) {
      toast("err", "Approve the project first, then publish it.");
      return;
    }
    setBusyId(row.id);
    const { error } = await sb.from(config.table).update({ [key]: !row[key] }).eq("id", row.id);
    setBusyId(null);
    if (error) toast("err", `Update failed: ${error.message}`);
    else { toast("ok", `${key} ${!row[key] ? "on" : "off"}.`); void load(); }
  }

  const toggleKeys = config.fields.filter((f) => f.type === "checkbox").map((f) => f.key);

  return (
    <Panel title={config.title} action={
      <button type="button" className={primaryBtn} onClick={() => setEditing({ ...(config.defaults ?? {}) })}>
        <Plus size={16} aria-hidden /> Add new
      </button>
    }>
      {config.note ? <p className="text-sm">{config.note}</p> : null}
      {loadError ? <p role="alert" className="font-semibold text-red-300">Could not load: {loadError}</p> : null}

      {editing !== null && (
        <form onSubmit={save} className="space-y-4 rounded-3xl bg-white/5 p-5 ring-1 ring-accent/40">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-extrabold text-white">{editing.id ? "Edit" : "Add new"}</h3>
            <button type="button" aria-label="Close form" onClick={() => setEditing(null)}
              className="rounded-full p-2 ring-1 ring-white/20 hover:text-accent"><X size={16} /></button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {config.fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                <FieldInput field={f} value={editing[f.key]} disabled={saving}
                  onChange={(v) => setEditing((prev) => ({ ...(prev ?? {}), [f.key]: v }))} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={saving} className={primaryBtn}>
              {saving ? <Loader2 size={16} className="animate-spin" aria-hidden /> : null}
              {saving ? "Saving…" : "Save"}
            </button>
            <button type="button" disabled={saving} onClick={() => setEditing(null)} className={ghostBtn}>Cancel</button>
          </div>
        </form>
      )}

      {rows === null ? (
        <p className="flex items-center gap-2"><Loader2 size={17} className="animate-spin text-accent" aria-hidden /> Loading…</p>
      ) : rows.length === 0 ? (
        <p>Nothing here yet. Tap “Add new” to create the first item.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li key={String(row.id)} className="rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="min-w-0 break-words font-bold text-white">{String(row[config.titleKey] ?? "(untitled)")}</span>
                {badge(row).map((b) => (
                  <span key={b.text} className={`rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${b.cls}`}>{b.text}</span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={`${ghostBtn} px-4 py-1.5 text-sm`}
                  onClick={() => setEditing({ ...row })}>
                  <Pencil size={14} aria-hidden /> Edit
                </button>
                {toggleKeys.map((key) => (
                  <button key={key} type="button" disabled={busyId === row.id}
                    className={`${ghostBtn} px-4 py-1.5 text-sm`} onClick={() => void quickToggle(row, key)}>
                    {row[key] ? `Turn ${key} off` : `Turn ${key} on`}
                  </button>
                ))}
                <button type="button" disabled={busyId === row.id}
                  className={`${btnCls} px-4 py-1.5 text-sm text-red-300 ring-1 ring-red-400/40 hover:bg-red-500/10`}
                  onClick={() => void remove(row)}>
                  <Trash2 size={14} aria-hidden /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

const profileFields: Field[] = [
  { key: "full_name", label: "Full name", required: true },
  { key: "title_en", label: "Title (English)" },
  { key: "title_ps", label: "Title (Pashto)", dir: "rtl" },
  { key: "slogan_en", label: "Slogan (English)" },
  { key: "slogan_ps", label: "Slogan (Pashto)", dir: "rtl" },
  { key: "intro_en", label: "Intro (English)", type: "textarea", rows: 3 },
  { key: "intro_ps", label: "Intro (Pashto)", type: "textarea", rows: 3, dir: "rtl" },
  { key: "about_en", label: "About (English)", type: "textarea", rows: 5 },
  { key: "about_ps", label: "About (Pashto)", type: "textarea", rows: 5, dir: "rtl" },
  { key: "email", label: "Email", type: "email" },
  { key: "whatsapp", label: "WhatsApp number", dir: "ltr", hint: "Example: +93766448069" },
  { key: "github", label: "GitHub URL", type: "url" },
  { key: "linkedin", label: "LinkedIn URL (only a real profile)", type: "url" },
  { key: "portrait_url", label: "Portrait image URL", type: "url", hint: "Leave empty to keep the current portrait." },
  { key: "cv_url", label: "CV PDF URL", type: "url", hint: "Only after a real CV is uploaded." },
];

function ProfileSection({ toast, aboutOnly }: { toast: Toast; aboutOnly?: boolean }) {
  const [form, setForm] = useState<Row | null>(null);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    void sb.from("profiles").select("*").order("updated_at", { ascending: false }).limit(1)
      .then(({ data, error }) => {
        if (error) { setLoadError(error.message); setForm({}); }
        else if (data && data.length > 0) setForm(data[0] as Row);
        else setForm({
          full_name: profile.name, title_en: profile.title, slogan_en: profile.slogan,
          email: profile.email, whatsapp: "+93766448069", github: profile.github,
        });
      });
  }, []);

  async function save(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || !form) return;
    const payload = { ...toPayload(profileFields, form), updated_at: new Date().toISOString() };
    setSaving(true);
    const result = form.id
      ? await sb.from("profiles").update(payload).eq("id", form.id)
      : await sb.from("profiles").insert(payload).select("id").single();
    setSaving(false);
    if (result.error) toast("err", `Save failed: ${result.error.message}`);
    else {
      if (!form.id && result.data && typeof result.data === "object" && "id" in result.data) {
        setForm((prev) => ({ ...(prev ?? {}), id: (result.data as Row).id }));
      }
      toast("ok", "Profile saved. The public site updates within about a minute.");
    }
  }

  const fields = aboutOnly
    ? profileFields.filter((f) => ["intro_en", "intro_ps", "about_en", "about_ps", "slogan_en", "slogan_ps"].includes(f.key))
    : profileFields;

  return (
    <Panel title={aboutOnly ? "About — edit intro & about text" : "Profile — edit your public information"}>
      <p className="text-sm">Changes appear on the home, about, contact and CV pages (English + Pashto). Empty fields keep the current website text.</p>
      {loadError ? <p role="alert" className="font-semibold text-red-300">Could not load profile: {loadError}</p> : null}
      {form === null ? (
        <p className="flex items-center gap-2"><Loader2 size={17} className="animate-spin text-accent" aria-hidden /> Loading…</p>
      ) : (
        <form onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                <FieldInput field={f} value={form[f.key]} disabled={saving}
                  onChange={(v) => setForm((prev) => ({ ...(prev ?? {}), [f.key]: v }))} />
              </div>
            ))}
          </div>
          <button type="submit" disabled={saving} className={primaryBtn}>
            {saving ? <Loader2 size={16} className="animate-spin" aria-hidden /> : null}
            {saving ? "Saving…" : "Save changes"}
          </button>
        </form>
      )}
    </Panel>
  );
}

function MessagesSection({ toast }: { toast: Toast }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) return;
    const { data, error } = await sb.from("contact_messages").select("*")
      .order("created_at", { ascending: false }).limit(200);
    if (error) { setLoadError(error.message); setRows([]); }
    else setRows((data as Row[]) ?? []);
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function setStatus(row: Row, status: string) {
    const sb = getSupabase();
    if (!sb || !row.id) return;
    setBusyId(row.id);
    const { error } = await sb.from("contact_messages").update({ status }).eq("id", row.id);
    setBusyId(null);
    if (error) toast("err", `Update failed: ${error.message}`);
    else { toast("ok", `Marked ${status}.`); void load(); }
  }
  async function remove(row: Row) {
    if (!window.confirm("Delete this message permanently?")) return;
    const sb = getSupabase();
    if (!sb || !row.id) return;
    setBusyId(row.id);
    const { error } = await sb.from("contact_messages").delete().eq("id", row.id);
    setBusyId(null);
    if (error) toast("err", `Delete failed: ${error.message}`);
    else { toast("ok", "Message deleted."); void load(); }
  }

  return (
    <Panel title="Contact Messages">
      {loadError ? <p role="alert" className="font-semibold text-red-300">Could not load: {loadError}</p> : null}
      {rows === null ? (
        <p className="flex items-center gap-2"><Loader2 size={17} className="animate-spin text-accent" aria-hidden /> Loading…</p>
      ) : rows.length === 0 ? (
        <p>No messages yet. Messages from the website contact form appear here.</p>
      ) : rows.map((m) => (
        <article key={String(m.id)} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-bold text-white">{String(m.subject ?? "")}</p>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${
              m.status === "unread" ? "bg-accent/15 text-accent ring-accent/40" : "bg-white/10 text-soft ring-white/20"}`}>
              {String(m.status ?? "")}
            </span>
            <span className="text-xs text-soft/70">{m.created_at ? new Date(String(m.created_at)).toLocaleString() : ""}</span>
          </div>
          <p className="mt-1 text-sm" dir="ltr">{String(m.name ?? "")} &lt;{String(m.email ?? "")}&gt;</p>
          <p className="mt-2 whitespace-pre-wrap break-words">{String(m.message ?? "")}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {m.status !== "read" && (
              <button type="button" disabled={busyId === m.id} className={`${ghostBtn} px-4 py-1.5 text-sm`}
                onClick={() => void setStatus(m, "read")}>Mark read</button>
            )}
            {m.status !== "archived" && (
              <button type="button" disabled={busyId === m.id} className={`${ghostBtn} px-4 py-1.5 text-sm`}
                onClick={() => void setStatus(m, "archived")}>Archive</button>
            )}
            <a className={`${ghostBtn} px-4 py-1.5 text-sm`} href={`mailto:${String(m.email ?? "")}`}>Reply by email</a>
            <button type="button" disabled={busyId === m.id}
              className={`${btnCls} px-4 py-1.5 text-sm text-red-300 ring-1 ring-red-400/40 hover:bg-red-500/10`}
              onClick={() => void remove(m)}>
              <Trash2 size={14} aria-hidden /> Delete
            </button>
          </div>
        </article>
      ))}
    </Panel>
  );
}

function SettingsSection({ toast, title, prefix, note }: {
  toast: Toast; title: string; prefix?: string; note?: string;
}) {
  const [rows, setRows] = useState<{ key: string; value: unknown }[] | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [newKey, setNewKey] = useState(prefix ?? "");
  const [newValue, setNewValue] = useState("");
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [loadError, setLoadError] = useState("");

  const load = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) return;
    const { data, error } = await sb.from("website_settings").select("key,value").order("key");
    if (error) { setLoadError(error.message); setRows([]); return; }
    const all = (data as { key: string; value: unknown }[]) ?? [];
    const filtered = prefix ? all.filter((r) => r.key.startsWith(prefix)) : all;
    setRows(filtered);
    setDrafts(Object.fromEntries(filtered.map((r) => [
      r.key, typeof r.value === "string" ? r.value : JSON.stringify(r.value ?? ""),
    ])));
  }, [prefix]);
  useEffect(() => { void load(); }, [load]);

  function parseValue(text: string): unknown {
    const t = text.trim();
    if (t.startsWith("{") || t.startsWith("[") || t === "true" || t === "false" || /^-?\d+(\.\d+)?$/.test(t)) {
      try { return JSON.parse(t); } catch { return text; }
    }
    return text;
  }

  async function upsert(key: string, text: string) {
    const sb = getSupabase();
    if (!sb || !key.trim()) return;
    setSavingKey(key);
    const { error } = await sb.from("website_settings")
      .upsert({ key: key.trim(), value: parseValue(text), updated_at: new Date().toISOString() }, { onConflict: "key" });
    setSavingKey(null);
    if (error) toast("err", `Save failed: ${error.message}`);
    else { toast("ok", `Setting “${key.trim()}” saved.`); setNewKey(prefix ?? ""); setNewValue(""); void load(); }
  }
  async function remove(key: string) {
    if (!window.confirm(`Delete setting “${key}”?`)) return;
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("website_settings").delete().eq("key", key);
    if (error) toast("err", `Delete failed: ${error.message}`);
    else { toast("ok", "Setting deleted."); void load(); }
  }

  return (
    <Panel title={title}>
      {note ? <p className="text-sm">{note}</p> : null}
      {loadError ? <p role="alert" className="font-semibold text-red-300">Could not load: {loadError}</p> : null}
      {rows === null ? (
        <p className="flex items-center gap-2"><Loader2 size={17} className="animate-spin text-accent" aria-hidden /> Loading…</p>
      ) : rows.length === 0 ? <p>No settings saved yet. Add one below.</p> : rows.map((r) => (
        <div key={r.key} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <p className="font-bold text-white" dir="ltr">{r.key}</p>
          <textarea value={drafts[r.key] ?? ""} rows={2} dir="ltr" aria-label={`Value for ${r.key}`}
            onChange={(e) => setDrafts((d) => ({ ...d, [r.key]: e.target.value }))} className={`${inputCls} mt-2`} />
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" disabled={savingKey === r.key} className={`${primaryBtn} px-4 py-1.5 text-sm`}
              onClick={() => void upsert(r.key, drafts[r.key] ?? "")}>
              {savingKey === r.key ? "Saving…" : "Save"}
            </button>
            <button type="button" className={`${btnCls} px-4 py-1.5 text-sm text-red-300 ring-1 ring-red-400/40 hover:bg-red-500/10`}
              onClick={() => void remove(r.key)}>
              <Trash2 size={14} aria-hidden /> Delete
            </button>
          </div>
        </div>
      ))}
      <form className="space-y-3 rounded-3xl bg-white/5 p-5 ring-1 ring-accent/40"
        onSubmit={(e) => { e.preventDefault(); void upsert(newKey, newValue); }}>
        <h3 className="font-extrabold text-white">Add setting</h3>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-soft">Key</span>
          <input value={newKey} onChange={(e) => setNewKey(e.target.value)} dir="ltr" required
            placeholder={prefix ? `${prefix}title` : "site_name"} className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-soft">Value (text or JSON)</span>
          <textarea value={newValue} onChange={(e) => setNewValue(e.target.value)} rows={2} className={inputCls} />
        </label>
        <button type="submit" disabled={savingKey !== null} className={primaryBtn}>Add / save setting</button>
      </form>
    </Panel>
  );
}

function OverviewSection({ go }: { go: (s: Section) => void }) {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    const tables = ["skills", "projects", "education", "certificates", "services", "blog_posts", "categories", "media"];
    void (async () => {
      const out: Record<string, number> = {};
      for (const t of tables) {
        const { count } = await sb.from(t).select("*", { count: "exact", head: true });
        out[t] = count ?? 0;
      }
      const { count: unread } = await sb.from("contact_messages")
        .select("*", { count: "exact", head: true }).eq("status", "unread");
      out.unread = unread ?? 0;
      const { count: publishedProjects } = await sb.from("projects")
        .select("*", { count: "exact", head: true }).eq("published", true).eq("approved", true);
      out.publishedProjects = publishedProjects ?? 0;
      setCounts(out);
    })();
  }, []);

  const cards: { label: string; value: number | undefined; section: Section }[] = [
    { label: "Skills", value: counts?.skills, section: "Skills" },
    { label: "Projects (published)", value: counts?.publishedProjects, section: "Projects" },
    { label: "Projects (all)", value: counts?.projects, section: "Projects" },
    { label: "Education entries", value: counts?.education, section: "Education" },
    { label: "Certificates", value: counts?.certificates, section: "Certificates" },
    { label: "Services", value: counts?.services, section: "Services" },
    { label: "Blog posts", value: counts?.blog_posts, section: "Blog" },
    { label: "Categories", value: counts?.categories, section: "Categories" },
    { label: "Media items", value: counts?.media, section: "Media Library" },
    { label: "Unread messages", value: counts?.unread, section: "Messages" },
  ];
  return (
    <Panel title="Overview">
      <p>Welcome, {profile.name}. Everything here is editable — tap a card or use the menu. Only published (and for projects, approved) content appears on the public site.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <button key={c.label} type="button" onClick={() => go(c.section)}
            className="rounded-2xl bg-white/5 p-4 text-start ring-1 ring-white/10 transition hover:ring-accent/60">
            <span className="block text-3xl font-extrabold text-white">{c.value ?? "…"}</span>
            <span className="mt-1 block text-sm font-semibold">{c.label}</span>
          </button>
        ))}
      </div>
    </Panel>
  );
}

function AnalyticsSection() {
  const [views, setViews] = useState<number | null | "loading">("loading");
  useEffect(() => {
    void fetch("/api/views").then((r) => r.json())
      .then((d: { value?: number | null }) => setViews(typeof d.value === "number" ? d.value : null))
      .catch(() => setViews(null));
  }, []);
  return (
    <Panel title="Website Analytics">
      <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
        <p className="text-sm font-semibold">Total website views</p>
        <p className="mt-1 text-4xl font-extrabold text-white">
          {views === "loading" ? "…" : views === null ? "—" : views.toLocaleString()}
        </p>
        <p className="mt-2 text-sm">Counted once per visitor session by the public views counter. No fake numbers are shown; if the counter service is unreachable this shows “—”.</p>
      </div>
      <p className="text-sm">Detailed per-page analytics are not collected yet. The <code>analytics</code> table exists for a future privacy-respecting collector.</p>
    </Panel>
  );
}

const tableConfigs: Partial<Record<Section, TableConfig>> = {
  Skills: {
    table: "skills", title: "Skills — add, edit, publish", titleKey: "name", orderBy: "sort_order",
    note: "Only published skills appear on the Skills page. No percentages — publish only confirmed skills.",
    defaults: { published: false, sort_order: 0 },
    fields: [
      { key: "name", label: "Skill name", required: true, dir: "ltr" },
      { key: "sort_order", label: "Order (smaller first)", type: "number" },
      { key: "description_en", label: "Description (English)", type: "textarea", rows: 3 },
      { key: "description_ps", label: "Description (Pashto)", type: "textarea", rows: 3, dir: "rtl" },
      { key: "published", label: "Published (visible on website)", type: "checkbox" },
    ],
  },
  Projects: {
    table: "projects", title: "Projects — approval required before publishing", titleKey: "title", orderBy: "sort_order",
    note: "Draft projects stay hidden. A project appears publicly only when BOTH “Approved” and “Published” are on. Never invent features or links.",
    defaults: { status: "draft", approved: false, published: false, sort_order: 0 },
    fields: [
      { key: "title", label: "Project title", required: true },
      { key: "slug", label: "Slug (URL name)", required: true, dir: "ltr", hint: "Lowercase with dashes, e.g. atal-smart-campus" },
      { key: "status", label: "Status", type: "select", options: ["draft", "in_progress", "completed"] },
      { key: "sort_order", label: "Order (smaller first)", type: "number" },
      { key: "description_en", label: "Description (English)", type: "textarea", rows: 4 },
      { key: "description_ps", label: "Description (Pashto)", type: "textarea", rows: 4, dir: "rtl" },
      { key: "technologies", label: "Technologies (comma separated)", type: "array", dir: "ltr" },
      { key: "features_en", label: "Features EN (comma separated)", type: "array" },
      { key: "features_ps", label: "Features PS (comma separated)", type: "array", dir: "rtl" },
      { key: "image_url", label: "Screenshot / image URL", type: "url" },
      { key: "live_demo_url", label: "Live demo URL", type: "url" },
      { key: "github_url", label: "GitHub URL", type: "url" },
      { key: "approved", label: "Approved by owner", type: "checkbox" },
      { key: "published", label: "Published (visible on website)", type: "checkbox", hint: "Requires approval." },
    ],
  },
  Education: {
    table: "education", title: "Education — add, edit, publish", titleKey: "institution_en", orderBy: "sort_order",
    defaults: { published: true, sort_order: 0 },
    fields: [
      { key: "institution_en", label: "Institution (English)", required: true },
      { key: "institution_ps", label: "Institution (Pashto)", dir: "rtl" },
      { key: "field_en", label: "Field (English)" },
      { key: "field_ps", label: "Field (Pashto)", dir: "rtl" },
      { key: "semester", label: "Semester / level" },
      { key: "start_date", label: "Start date", type: "date" },
      { key: "end_date", label: "End date", type: "date" },
      { key: "sort_order", label: "Order (smaller first)", type: "number" },
      { key: "published", label: "Published (visible on website)", type: "checkbox" },
    ],
  },
  Certificates: {
    table: "certificates", title: "Certificates — real certificates only", titleKey: "title_en",
    orderBy: "created_at", ascending: false,
    note: "Publish only real certificates you have earned, with a real image or file link.",
    defaults: { published: false },
    fields: [
      { key: "title_en", label: "Title (English)", required: true },
      { key: "title_ps", label: "Title (Pashto)", dir: "rtl" },
      { key: "issuer", label: "Issuer" },
      { key: "issued_on", label: "Issued on", type: "date" },
      { key: "image_url", label: "Certificate image URL", type: "url" },
      { key: "file_url", label: "Certificate file (PDF) URL", type: "url" },
      { key: "published", label: "Published (visible on website)", type: "checkbox" },
    ],
  },
  Services: {
    table: "services", title: "Services — add, edit, enable", titleKey: "name_en", orderBy: "sort_order",
    note: "Enabled services appear on the Services page.",
    defaults: { enabled: true, sort_order: 0 },
    fields: [
      { key: "name_en", label: "Service name (English)", required: true },
      { key: "name_ps", label: "Service name (Pashto)", dir: "rtl" },
      { key: "description_en", label: "Description (English)", type: "textarea", rows: 3 },
      { key: "description_ps", label: "Description (Pashto)", type: "textarea", rows: 3, dir: "rtl" },
      { key: "sort_order", label: "Order (smaller first)", type: "number" },
      { key: "enabled", label: "Enabled (visible on website)", type: "checkbox" },
    ],
  },
  Blog: {
    table: "blog_posts", title: "Blog — write EN / PS posts", titleKey: "title",
    orderBy: "created_at", ascending: false,
    note: "Create one post per language (same slug, locale en + ps). Only status “published” is public. Separate paragraphs with an empty line.",
    defaults: { locale: "ps", status: "draft" },
    fields: [
      { key: "title", label: "Title", required: true },
      { key: "slug", label: "Slug (URL name)", required: true, dir: "ltr", hint: "Lowercase with dashes, e.g. my-first-post" },
      { key: "locale", label: "Language", type: "select", options: ["ps", "en"] },
      { key: "status", label: "Status", type: "select", options: ["draft", "published"] },
      { key: "excerpt", label: "Short summary", type: "textarea", rows: 2 },
      { key: "body", label: "Post content", type: "textarea", rows: 10 },
      { key: "tags", label: "Tags (comma separated)", type: "array" },
      { key: "featured_image_url", label: "Featured image URL", type: "url" },
      { key: "seo_title", label: "SEO title (optional)" },
      { key: "seo_description", label: "SEO description (optional)", type: "textarea", rows: 2 },
    ],
  },
  Categories: {
    table: "categories", title: "Blog Categories", titleKey: "name_en", orderBy: "name_en",
    fields: [
      { key: "name_en", label: "Category name (English)", required: true },
      { key: "name_ps", label: "Category name (Pashto)", dir: "rtl" },
      { key: "slug", label: "Slug (URL name)", required: true, dir: "ltr" },
    ],
  },
  "Media Library": {
    table: "media", title: "Media Library — images & files by URL", titleKey: "storage_path",
    orderBy: "created_at", ascending: false,
    note: "Add media by URL (for example a Supabase Storage public URL or any image link), then paste the URL into profile, project, certificate or blog image fields. Direct upload from here is not enabled yet.",
    fields: [
      { key: "url", label: "Media URL", type: "url", required: true },
      { key: "storage_path", label: "Name / storage path", required: true, dir: "ltr", hint: "A short name, e.g. portrait-2026.jpg" },
      { key: "mime_type", label: "Type (e.g. image/jpeg)", dir: "ltr" },
      { key: "alt_en", label: "Alt text (English)" },
      { key: "alt_ps", label: "Alt text (Pashto)", dir: "rtl" },
    ],
  },
};

export function AdminClient() {
  const [section, setSection] = useState<Section>("Overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"checking" | "signed-out" | "denied" | "owner">("checking");
  const [userEmail, setUserEmail] = useState("");
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const { show: toast, node: toastNode } = useToast();

  const verifyOwner = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) { setState("signed-out"); return; }
    const { data } = await sb.auth.getSession();
    const user = data.session?.user;
    if (!user) { setState("signed-out"); return; }
    setUserEmail(user.email ?? "");
    const { data: role, error: roleError } = await sb.from("admin_roles")
      .select("role").eq("user_id", user.id).maybeSingle();
    setState(!roleError && role ? "owner" : "denied");
  }, []);

  useEffect(() => { void verifyOwner(); }, [verifyOwner]);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    setError("");
    setSigningIn(true);
    const { error: err } = await sb.auth.signInWithPassword({ email, password });
    setSigningIn(false);
    if (err) setError("Sign-in failed. Check the owner email and password.");
    else void verifyOwner();
  }

  async function signOut() {
    await getSupabase()?.auth.signOut();
    setState("signed-out");
    setPassword("");
  }

  if (!supabaseConfigured) {
    return (
      <main className="relative mx-auto max-w-3xl px-5 pb-24 pt-28 text-center">
        <Lock className="relative mx-auto text-accent" size={48} aria-hidden />
        <h1 className="relative mt-5 text-4xl font-extrabold">Admin — Owner Setup Required</h1>
        <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-soft">
          The admin dashboard is locked because Supabase environment variables are not set.
          There is no public access and no registration.
        </p>
      </main>
    );
  }

  if (state === "checking") {
    return (
      <main className="mx-auto max-w-md px-5 pb-24 pt-32 text-center">
        <Loader2 className="mx-auto animate-spin text-accent" size={40} aria-hidden />
        <p className="mt-4 text-soft">Checking your sign-in…</p>
      </main>
    );
  }

  if (state === "denied") {
    return (
      <main className="mx-auto max-w-md px-5 pb-24 pt-28 text-center">
        <ShieldCheck className="mx-auto text-red-300" size={44} aria-hidden />
        <h1 className="mt-4 text-3xl font-extrabold">Access Denied</h1>
        <p className="mt-3 leading-relaxed text-soft">
          You are signed in{userEmail ? <> as <span dir="ltr" className="font-bold text-white">{userEmail}</span></> : null},
          but this account is not the website owner, so editing is disabled.
        </p>
        <button type="button" onClick={() => void signOut()} className={`${primaryBtn} mt-7`}>
          <LogOut size={16} aria-hidden /> Sign out
        </button>
      </main>
    );
  }

  if (state === "signed-out") {
    return (
      <main className="mx-auto max-w-md px-5 pb-24 pt-28">
        <Lock className="mx-auto text-accent" size={44} aria-hidden />
        <h1 className="mt-4 text-center text-3xl font-extrabold">Owner Sign In</h1>
        <p className="mt-2 text-center text-soft">Private dashboard. No public registration.</p>
        <form onSubmit={signIn} className="glass mt-8 space-y-4 rounded-3xl p-7">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-soft">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr"
              autoComplete="email" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-soft">Password</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password" className={inputCls} />
          </label>
          {error && <p role="alert" className="font-semibold text-red-300">{error}</p>}
          <button type="submit" disabled={signingIn} className={`${primaryBtn} w-full justify-center`}>
            {signingIn ? <Loader2 size={16} className="animate-spin" aria-hidden /> : null}
            {signingIn ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </main>
    );
  }

  const config = tableConfigs[section];

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-28 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="min-w-0">
        <h1 className="text-2xl font-extrabold">Admin</h1>
        <p className="break-all text-sm text-soft" dir="ltr">{userEmail || profile.name}</p>
        <nav className="mt-5 flex gap-1.5 overflow-x-auto pb-2 lg:grid lg:overflow-visible lg:pb-0" aria-label="Admin sections">
          {sections.map(([name, Icon]) => (
            <button key={name} type="button" onClick={() => setSection(name)}
              aria-current={section === name ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold transition ${
                section === name ? "bg-accent/15 text-accent" : "text-soft hover:text-white"}`}>
              <Icon size={16} aria-hidden /> {name}
            </button>
          ))}
        </nav>
        <button type="button" onClick={() => void signOut()}
          className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-white/25 hover:text-accent">
          <LogOut size={16} aria-hidden /> Sign Out
        </button>
      </aside>

      <div className="min-w-0" key={section}>
        {section === "Overview" && <OverviewSection go={setSection} />}
        {section === "Analytics" && <AnalyticsSection />}
        {section === "Profile" && <ProfileSection toast={toast} />}
        {section === "About" && <ProfileSection toast={toast} aboutOnly />}
        {section === "Messages" && <MessagesSection toast={toast} />}
        {section === "SEO Settings" && (
          <SettingsSection toast={toast} title="SEO Settings" prefix="seo_"
            note="Optional overrides stored in website_settings, e.g. seo_title_en, seo_description_ps. Page metadata, sitemap and robots are generated in code; canonical domain: ilhamuddinatal.com." />
        )}
        {section === "Languages" && (
          <SettingsSection toast={toast} title="Languages — English (LTR) / Pashto (RTL)" prefix="lang_"
            note="The website is bilingual: English at /en and Pashto at /ps. Content fields carry EN + PS versions in Profile, Skills, Projects, Blog and other sections. Optional language settings (e.g. lang_default = ps) can be stored here." />
        )}
        {section === "Website Settings" && (
          <SettingsSection toast={toast} title="Website Settings"
            note="Key-value settings stored in website_settings (site name, feature flags, announcements). Never store secrets here — secrets belong in environment variables only." />
        )}
        {section === "Admin Security" && (
          <Panel title="Admin Security">
            <p>Signed in as <strong className="text-white" dir="ltr">{userEmail}</strong> (owner).</p>
            <ul className="list-disc space-y-2 ps-5">
              <li>Only this owner account can edit. Row Level Security blocks everyone else, even if they sign up.</li>
              <li><strong className="text-amber-300">Important:</strong> in Supabase → Authentication → Sign In / Providers, turn OFF “Allow new users to sign up” so no one else can create an account.</li>
              <li>Never share your password or the Supabase <code>service_role</code> / secret key. The publishable key is safe to share.</li>
              <li>Projects cannot be published before your approval — this is enforced in the database.</li>
            </ul>
            <button type="button" onClick={() => void signOut()} className={primaryBtn}>
              <LogOut size={16} aria-hidden /> Sign out
            </button>
          </Panel>
        )}
        {config && <CrudSection config={config} toast={toast} />}
      </div>
      {toastNode}
    </main>
  );
}
