"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Code2, Github, Home, Mail, Menu, MessageCircle, Search, User, X } from "lucide-react";
import { getDict, type Locale } from "@/lib/i18n";
import { profile } from "@/lib/content";
import { ViewsCounter } from "@/components/effects";
import { mission } from "@/lib/profile";
import { InstallButton } from "@/components/pwa";

const links = [
  ["", "home"], ["learn", "learn"], ["about", "about"], ["skills", "skills"], ["projects", "projects"],
  ["education", "education"], ["certificates", "certificates"], ["services", "services"],
  ["blog", "blog"], ["cv", "cv"], ["contact", "contact"],
] as const;

export function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const other: Locale = locale === "en" ? "ps" : "en";
  const switched = pathname.replace(/^\/(en|ps)/, `/${other}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (slug: string) => {
    const href = `/${locale}${slug ? `/${slug}` : ""}`;
    return slug === "" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-accent/25 bg-navy-950/92 shadow-[0_12px_40px_-18px_rgba(0,217,255,.45)]" : "border-white/10 bg-navy-950/80"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 font-extrabold tracking-wide">
          <span className="grid size-9 place-items-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/40">
            <Code2 size={19} aria-hidden />
          </span>
          <span className="hidden sm:block">ILHAMUDDIN <span className="text-accent">ATAL</span></span>
          <span className="sm:hidden">I. <span className="text-accent">ATAL</span></span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map(([slug, key]) => {
            const href = `/${locale}${slug ? `/${slug}` : ""}`;
            const active = isActive(slug);
            return (
              <Link key={key} href={href} aria-current={active ? "page" : undefined}
                className={`nav-link rounded-full px-3 py-1.5 text-sm font-medium transition hover:text-accent ${active ? "bg-accent/15 text-accent" : "text-soft"}`}>
                {t.nav[key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={`/${locale}/search`} aria-label={t.nav.search}
            className="grid size-9 place-items-center rounded-full text-soft ring-1 ring-white/15 transition hover:text-accent">
            <Search size={17} aria-hidden />
          </Link>
          <a href={switched} aria-label={t.a11y.language}
            onClick={() => { document.cookie = `locale=${other}; path=/; max-age=31536000; samesite=lax`; }}
            className="rounded-full px-3.5 py-1.5 text-sm font-bold text-accent ring-1 ring-accent/50 transition hover:bg-accent hover:text-navy-950">
            {locale === "en" ? "پښتو" : "English"}
          </a>
          <button type="button" className="grid size-9 place-items-center rounded-full ring-1 ring-white/15 lg:hidden"
            aria-label={open ? t.a11y.close : t.a11y.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-5 py-4 lg:hidden" aria-label="Mobile">
          <div className="grid grid-cols-2 gap-1.5">
            {links.map(([slug, key]) => (
              <Link key={key} href={`/${locale}${slug ? `/${slug}` : ""}`} onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 font-medium transition ${isActive(slug) ? "bg-accent/15 text-accent ring-1 ring-accent/40" : "bg-white/5 text-soft hover:text-accent"}`}>
                {t.nav[key]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <footer className="border-t border-white/10 bg-navy-900/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold">ILHAMUDDIN <span className="text-accent">ATAL</span></p>
          <p className="mt-2 text-soft">{t.footer.built}</p>
          <p className="mt-1 text-sm font-bold text-accent">{mission[locale]}</p>
          <div className="mt-4"><ViewsCounter locale={locale} /></div>
          <div className="mt-4"><InstallButton locale={locale} /></div>
          <div className="mt-5 flex gap-2.5">
            <a href={`mailto:${profile.email}`} aria-label={t.contact.email} className="grid size-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:text-accent hover:ring-accent/60"><Mail size={17} aria-hidden /></a>
            <a href={profile.whatsappUrl} target="_blank" rel="noreferrer" aria-label={t.contact.whatsapp} className="grid size-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:text-accent hover:ring-accent/60"><MessageCircle size={17} aria-hidden /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label={t.contact.github} className="grid size-10 place-items-center rounded-full ring-1 ring-white/15 transition hover:text-accent hover:ring-accent/60"><Github size={17} aria-hidden /></a>
          </div>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-soft" aria-label="Footer">
          {links.map(([slug, key]) => (
            <Link key={key} href={`/${locale}${slug ? `/${slug}` : ""}`} className="hover:text-accent">{t.nav[key]}</Link>
          ))}
        </nav>
        <div className="space-y-2 text-soft">
          <p dir="ltr" className="text-start">{profile.email}</p>
          <p dir="ltr" className="text-start">{profile.whatsappDisplay}</p>
          <p className="pt-3">
            <Link href={`/${locale}/privacy`} className="hover:text-accent">{t.footer.privacy}</Link>
            {" · "}
            <Link href={`/${locale}/terms`} className="hover:text-accent">{t.footer.terms}</Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-soft">
        © {new Date().getFullYear()} Ilhamuddin Atal. {t.footer.rights}
      </div>
    </footer>
  );
}

/** Sticky bottom navigation for phones. */
export function MobileNav({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname() || `/${locale}`;
  const items = [
    { slug: "", key: "home" as const, icon: Home },
    { slug: "learn", key: "learn" as const, icon: BookOpen },
    { slug: "about", key: "about" as const, icon: User },
    { slug: "contact", key: "contact" as const, icon: Mail },
  ];
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-4 rounded-3xl border border-white/12 bg-navy-900/92 p-1.5 shadow-2xl backdrop-blur-xl lg:hidden"
      aria-label="Mobile bottom"
    >
      {items.map(({ slug, key, icon: Icon }) => {
        const href = `/${locale}${slug ? `/${slug}` : ""}`;
        const active = slug === "" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={key}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-bold transition ${
              active ? "bg-accent text-navy-950" : "text-soft hover:text-accent"
            }`}
          >
            <Icon size={19} aria-hidden />
            {t.nav[key]}
          </Link>
        );
      })}
    </nav>
  );
}
