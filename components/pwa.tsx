"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "atal-pwa-install-dismissed";

const copy = {
  ps: {
    title: "ATAL اپلیکیشن نصب کړه",
    body: "دا ویب‌سایټ په خپل موبایل کې د اصلي اپلیکیشن په څېر نصب کړه — چټک، ښکلی او آفلاین هم کار کوي.",
    install: "اپلیکیشن نصب کړه",
    later: "وروسته",
    ios: "په iPhone کې: Share تڼۍ کېکاږه، بیا «Add to Home Screen» وټاکه.",
    footer: "اپلیکیشن نصب کړه",
  },
  en: {
    title: "Install the ATAL App",
    body: "Install this website on your phone like a real app — fast, beautiful, and it works offline too.",
    install: "Install App",
    later: "Later",
    ios: "On iPhone: tap the Share button, then choose “Add to Home Screen”.",
    footer: "Install App",
  },
} as const;

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
function notify() {
  listeners.forEach((fn) => fn());
}

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

/** Registers the service worker (production only) and captures the install prompt. */
export function PwaSetup() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    const onPrompt = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e as BeforeInstallPromptEvent;
      notify();
    };
    const onInstalled = () => {
      deferredPrompt = null;
      notify();
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  return null;
}

function useInstallState() {
  const [, force] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return {
    ready,
    canInstall: ready && !!deferredPrompt && !isStandalone(),
    iosHint: ready && !deferredPrompt && isIos() && !isStandalone(),
    installed: ready && isStandalone(),
  };
}

async function runInstall() {
  if (!deferredPrompt) return false;
  await deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  deferredPrompt = null;
  notify();
  return choice.outcome === "accepted";
}

/** Floating install banner — sits above the mobile bottom nav, dismiss is remembered. */
export function InstallBanner({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const { canInstall, iosHint } = useInstallState();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
  }, []);

  if (dismissed || (!canInstall && !iosHint)) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-md rounded-3xl border border-accent/40 bg-navy-900/95 p-4 shadow-2xl shadow-accent/10 backdrop-blur-xl lg:inset-x-auto lg:bottom-6 lg:end-6"
    >
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/app-icon/192" alt="" width={52} height={52} className="rounded-2xl" />
        <div className="min-w-0 flex-1">
          <p className="font-extrabold">{t.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-soft">{iosHint ? t.ios : t.body}</p>
          {canInstall && (
            <button
              type="button"
              onClick={async () => {
                if (await runInstall()) dismiss();
              }}
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-extrabold text-navy-950 transition hover:brightness-110"
            >
              <Download size={17} aria-hidden /> {t.install}
            </button>
          )}
          {iosHint && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
              <Share size={15} aria-hidden /> Share → Add to Home Screen
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t.later}
          className="grid size-8 shrink-0 place-items-center rounded-full ring-1 ring-white/15 transition hover:text-accent"
        >
          <X size={15} aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** Footer install button — always available when installable (ignores banner dismissal). */
export function InstallButton({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const { canInstall, iosHint, installed } = useInstallState();
  const [showIos, setShowIos] = useState(false);
  if (installed || (!canInstall && !iosHint)) return null;
  return (
    <div>
      <button
        type="button"
        onClick={async () => {
          if (canInstall) await runInstall();
          else setShowIos((v) => !v);
        }}
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-extrabold text-navy-950 transition hover:brightness-110"
      >
        <Download size={17} aria-hidden /> {t.footer}
      </button>
      {showIos && <p className="mt-2 max-w-xs text-sm text-soft">{t.ios}</p>}
    </div>
  );
}
