"use client";
import { useEffect, useState, type FormEvent } from "react";
import {
  BarChart3, BookOpen, FileText, FolderKanban, GraduationCap, Images, Languages,
  LayoutDashboard, Lock, LogOut, Mail, Search, Settings, ShieldCheck, Sparkles,
  User, Wrench, Award,
} from "lucide-react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { draftProjects, profile } from "@/lib/content";

const sections = [
  ["Overview", LayoutDashboard], ["Analytics", BarChart3], ["Profile", User],
  ["About", FileText], ["Skills", Sparkles], ["Projects", FolderKanban],
  ["Education", GraduationCap], ["Certificates", Award], ["Services", Wrench],
  ["Blog", BookOpen], ["Messages", Mail], ["Media Library", Images],
  ["SEO Settings", Search], ["Languages", Languages], ["Website Settings", Settings],
  ["Admin Security", ShieldCheck],
] as const;

type Section = (typeof sections)[number][0];

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-3xl p-7">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <div className="mt-4 space-y-3 leading-relaxed text-soft">{children}</div>
    </section>
  );
}

function SectionBody({ section, messages }: { section: Section; messages: { name: string; email: string; subject: string; message: string }[] }) {
  switch (section) {
    case "Overview":
      return <Panel title="Overview">
        <p>Welcome, {profile.name}. Only approved, published content appears on the public site.</p>
        <ul className="list-disc ps-5">
          <li>Skills published: Java, C++</li>
          <li>Projects: {draftProjects.length} draft / approval-pending, 0 published</li>
          <li>Certificates: none uploaded yet</li>
          <li>Blog: no published posts yet</li>
          <li>CV: not uploaded yet</li>
        </ul>
      </Panel>;
    case "Analytics":
      return <Panel title="Website Analytics"><p>Analytics placeholder. Connect a privacy-respecting analytics provider and record page views into the <code>analytics</code> table; no fake numbers are shown.</p></Panel>;
    case "Profile":
      return <Panel title="Profile Management"><p>{profile.name} — {profile.title}</p><p>“{profile.slogan}”</p><p dir="ltr">{profile.email} · {profile.whatsappDisplay} · {profile.github}</p><p>LinkedIn: not set (add only a real profile URL). CV: not uploaded.</p></Panel>;
    case "About":
      return <Panel title="About Management"><p>Introduction, academic background, interests, journey, and goals are editable in the <code>profiles</code> table (EN + PS fields). Current public text is the owner-approved seed content.</p></Panel>;
    case "Skills":
      return <Panel title="Skills Management"><p>Published: <strong className="text-white">Java</strong>, <strong className="text-white">C++</strong>. Add new skills in the <code>skills</code> table; set <code>published=true</code> only when confirmed. No percentages.</p></Panel>;
    case "Projects":
      return <Panel title="Projects Management — Approval Required">
        <p>These projects stay unpublished until you approve descriptions, status, screenshots, and visibility:</p>
        {draftProjects.map((p) => (
          <div key={p.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/5 px-5 py-3.5 ring-1 ring-white/10">
            <span className="font-bold text-white">{p.title}</span>
            <span className="rounded-full bg-amber-400/15 px-3 py-1 text-sm font-bold text-amber-300 ring-1 ring-amber-400/40">
              draft · approval pending · unpublished
            </span>
          </div>
        ))}
      </Panel>;
    case "Education":
      return <Panel title="Education Management"><p>{profile.university} — {profile.faculty} — {profile.semester}. Add future entries in the <code>education</code> table.</p></Panel>;
    case "Certificates":
      return <Panel title="Certificates Management"><p>No certificates uploaded. Upload real certificate images/PDFs to Supabase Storage and add rows to <code>certificates</code>.</p></Panel>;
    case "Services":
      return <Panel title="Services Management"><p>Website Development · Responsive Web Design · Frontend Development · Web Application Development. Each service has an <code>enabled</code> flag in the <code>services</code> table to edit or disable it.</p></Panel>;
    case "Blog":
      return <Panel title="Blog Management"><p>Create EN/PS posts in <code>blog_posts</code> with categories and tags. Drafts (<code>status=draft</code>) are never public; only <code>status=published</code> posts appear.</p></Panel>;
    case "Messages":
      return <Panel title="Contact Messages">
        {messages.length === 0
          ? <p>No messages loaded. Messages submitted through the contact form appear here once Supabase is configured.</p>
          : messages.map((m, i) => (
            <article key={i} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="font-bold text-white">{m.subject}</p>
              <p className="text-sm" dir="ltr">{m.name} &lt;{m.email}&gt;</p>
              <p className="mt-2">{m.message}</p>
            </article>
          ))}
      </Panel>;
    case "Media Library":
      return <Panel title="Media Library"><p>Upload images/PDFs to the Supabase Storage bucket <code>media</code> and register them in the <code>media</code> table. Portrait: <code>/portrait.jpg</code>.</p></Panel>;
    case "SEO Settings":
      return <Panel title="SEO Settings"><p>Canonical domain: ilhamuddinatal.com. Metadata, Open Graph, sitemap.xml, robots.txt, and Person structured data are generated in code; per-page overrides live in <code>website_settings</code>.</p></Panel>;
    case "Languages":
      return <Panel title="Language Management"><p>English (LTR) and Pashto (RTL). UI strings live in <code>lib/i18n.ts</code>; database content carries <code>_en</code> / <code>_ps</code> fields. Visitor language is preserved via URL prefix + cookie.</p></Panel>;
    case "Website Settings":
      return <Panel title="Website Settings"><p>Site name, slogan, contact details, and feature flags are stored in <code>website_settings</code>. Secrets are never stored here — only in environment variables.</p></Panel>;
    case "Admin Security":
      return <Panel title="Admin Security">
        <p>Single owner account, no public registration. Supabase Auth + Row Level Security: public reads only published/approved rows; writes require the owner role in <code>admin_roles</code>.</p>
        <p>Keep <code>SUPABASE_SERVICE_ROLE_KEY</code> server-only. Rotate keys immediately if exposed.</p>
      </Panel>;
  }
}

export function AdminClient() {
  const [section, setSection] = useState<Section>("Overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<{ name: string; email: string; subject: string; message: string }[]>([]);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) {
        setAuthed(true);
        const { data: rows } = await supabase.from("contact_messages")
          .select("name,email,subject,message").order("created_at", { ascending: false }).limit(50);
        if (rows) setMessages(rows);
      }
    });
  }, [authed]);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setError("");
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) setError("Sign-in failed. Check the owner email and password.");
    else setAuthed(true);
  }

  if (!supabaseConfigured) {
    return (
      <main className="relative mx-auto max-w-3xl px-5 pb-24 pt-28 text-center">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden />
        <Lock className="relative mx-auto text-accent" size={48} aria-hidden />
        <h1 className="relative mt-5 text-4xl font-extrabold">Admin — Owner Setup Required</h1>
        <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-soft">
          The admin dashboard is locked. Supabase is not configured yet, so there is no
          public access and no registration. Follow the README: create the Supabase project,
          run <code>supabase/schema.sql</code>, set the environment variables, and create the
          single owner user. Then sign in here.
        </p>
        <div className="relative mt-10 grid grid-cols-2 gap-2.5 text-start sm:grid-cols-4">
          {sections.map(([name, Icon]) => (
            <div key={name} className="glass flex items-center gap-2 rounded-2xl px-3.5 py-3 text-sm font-semibold text-soft">
              <Icon size={16} className="shrink-0 text-accent" aria-hidden /> {name}
            </div>
          ))}
        </div>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="mx-auto max-w-md px-5 pb-24 pt-28">
        <Lock className="mx-auto text-accent" size={44} aria-hidden />
        <h1 className="mt-4 text-center text-3xl font-extrabold">Owner Sign In</h1>
        <p className="mt-2 text-center text-soft">Private dashboard. No public registration.</p>
        <form onSubmit={signIn} className="glass mt-8 space-y-4 rounded-3xl p-7">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-soft">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr"
              className="w-full rounded-2xl bg-white/5 px-5 py-3 ring-1 ring-white/15 outline-none focus:ring-accent/70" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-soft">Password</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl bg-white/5 px-5 py-3 ring-1 ring-white/15 outline-none focus:ring-accent/70" />
          </label>
          {error && <p role="alert" className="font-semibold text-red-300">{error}</p>}
          <button type="submit" className="glow w-full rounded-full bg-accent px-6 py-3 font-bold text-navy-950">Sign In</button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[240px_1fr]">
      <aside>
        <h1 className="text-2xl font-extrabold">Admin</h1>
        <p className="text-sm text-soft">Ilhamuddin Atal</p>
        <nav className="mt-6 grid gap-1" aria-label="Admin sections">
          {sections.map(([name, Icon]) => (
            <button key={name} type="button" onClick={() => setSection(name)} aria-current={section === name ? "page" : undefined}
              className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-start text-sm font-semibold transition ${section === name ? "bg-accent/15 text-accent" : "text-soft hover:text-white"}`}>
              <Icon size={16} aria-hidden /> {name}
            </button>
          ))}
        </nav>
        <button type="button" onClick={async () => { await getSupabase()?.auth.signOut(); setAuthed(false); }}
          className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-white/25 hover:text-accent">
          <LogOut size={16} aria-hidden /> Sign Out
        </button>
      </aside>
      <SectionBody section={section} messages={messages} />
    </main>
  );
}
