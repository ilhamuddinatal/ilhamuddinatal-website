"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict, type Locale } from "@/lib/i18n";

export default function NotFound() {
  const pathname = usePathname() || "/en";
  const locale: Locale = pathname.startsWith("/ps") ? "ps" : "en";
  const t = getDict(locale);
  return (
    <main className="relative mx-auto max-w-3xl px-5 pb-28 pt-44 text-center">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-80" aria-hidden />
      <p className="relative text-7xl font-extrabold"><span className="text-gradient">404</span></p>
      <h1 className="relative mt-4 text-3xl font-extrabold">{t.notFound.heading}</h1>
      <p className="relative mx-auto mt-3 max-w-md text-soft">{t.notFound.text}</p>
      <Link href={`/${locale}`} className="glow relative mt-9 inline-block rounded-full bg-accent px-7 py-3 font-bold text-navy-950">
        {t.buttons.backHome}
      </Link>
    </main>
  );
}
