"use client";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUp, Eye } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { viewsLabel } from "@/lib/profile";

/** Animated particle constellation canvas for the hero background. */
export function ParticleField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let points: P[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.max(28, Math.floor((w * h) / 16000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const mouse = { x: -9999, y: -9999 };
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        // Gentle attraction/repulsion around the pointer for a living network.
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 150 && md > 0.01) {
          p.x += (mdx / md) * 0.55;
          p.y += (mdy / md) * 0.55;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0,217,255,${0.35 * (1 - md / 150)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,217,255,0.75)";
        ctx.fill();
      }
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = dx * dx + dy * dy;
          if (dist < 120 * 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,217,255,${0.16 * (1 - dist / (120 * 120))})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    };

    resize();
    if (reduce) {
      draw();
    } else {
      const loop = () => {
        draw();
        raf = requestAnimationFrame(loop);
      };
      loop();
    }
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return <canvas ref={ref} className={className} aria-hidden />;
}

/** Typewriter that cycles through role words. */
export function TypingText({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (reduce || words.length === 0) {
      setText(words[0] ?? "");
      return;
    }
    let word = 0;
    let char = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = words[word];
      if (deleting) {
        char -= 1;
        setText(current.slice(0, Math.max(char, 0)));
        if (char <= 0) {
          deleting = false;
          word = (word + 1) % words.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, 38);
      } else {
        char += 1;
        setText(words[word].slice(0, char));
        if (char >= words[word].length) {
          deleting = true;
          timer = setTimeout(tick, 1900);
          return;
        }
        timer = setTimeout(tick, 72);
      }
    };
    timer = setTimeout(tick, 1900);
    return () => clearTimeout(timer);
  }, [words, reduce]);

  return (
    <span>
      {text}
      <span className="typing-caret" aria-hidden />
    </span>
  );
}

/** Animated number counter that starts when scrolled into view. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 1300;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} dir="ltr">
      {display}
      {suffix}
    </span>
  );
}

/** Infinite marquee strip of language names. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden" dir="ltr" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 pe-10">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 text-lg font-extrabold tracking-wide text-white/35">
            {item}
            <span className="size-1.5 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Card with a subtle 3D tilt + glow following the pointer (desktop). */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [transform, setTransform] = useState("");

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current || window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-3px)`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform("")}
      style={{ transform, transition: transform ? "transform .12s ease-out" : "transform .35s ease" }}
      className={className}
    >
      {children}
    </div>
  );
}

/** Floating glass chip with a gentle bobbing animation. */
export function FloatChip({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -9, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="glow fixed bottom-24 end-5 z-50 grid size-11 place-items-center rounded-full bg-accent font-bold text-navy-950 transition hover:brightness-110 lg:bottom-6"
    >
      <ArrowUp size={19} aria-hidden />
    </button>
  );
}

/** ATAL intro splash — once per session, skippable, ~1.2s max. */
export function Preloader() {
  const reduce = useReducedMotion();
  const [gone, setGone] = useState(true);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("atal-intro-seen")) return;
      sessionStorage.setItem("atal-intro-seen", "1");
    } catch { /* ignore */ }
    setGone(false);
    const t = setTimeout(() => setGone(true), reduce ? 250 : 1250);
    return () => clearTimeout(t);
  }, [reduce]);
  if (gone) return null;
  return (
    <button
      type="button"
      aria-label="Skip intro"
      onClick={() => setGone(true)}
      className="preloader fixed inset-0 z-[100] grid place-items-center bg-navy-950"
    >
      <span className="text-center">
        <span className="preloader-logo block text-6xl font-black tracking-[0.22em] sm:text-7xl" dir="ltr">
          A<span className="text-gradient">TAL</span>
        </span>
        <span className="preloader-line mx-auto mt-5 block h-1 w-44 overflow-hidden rounded-full bg-white/10">
          <span className="preloader-bar block h-full rounded-full bg-gradient-to-r from-accent to-sky-300" />
        </span>
        <span className="mt-4 block text-sm font-semibold tracking-widest text-soft" dir="ltr">
          LEARN • BUILD • INNOVATE • SUCCEED
        </span>
      </span>
    </button>
  );
}

/** Soft glow that follows the cursor (desktop, fine pointers only). */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
          ref.current.style.opacity = "1";
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [reduce]);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden size-[520px] rounded-full opacity-0 transition-opacity duration-500 lg:block"
      style={{ background: "radial-gradient(circle, rgba(0,217,255,0.09), transparent 62%)" }}
    />
  );
}

/** Magnetic hover wrapper for primary buttons (desktop). */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [transform, setTransform] = useState("");
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current || window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTransform(`translate(${x * 0.16}px, ${y * 0.22}px)`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTransform("")}
      style={{ transform, transition: transform ? "transform .15s ease-out" : "transform .35s cubic-bezier(.2,1.6,.4,1)" }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

const JAVA_CODE = `public class Atal {
  public static void main(String[] args) {
    String mission = "Learn. Build. Innovate.";
    for (int day = 1; day <= 365; day++) {
      practice("Java");
      build("real projects");
    }
    System.out.println(mission);
    System.out.println("Succeed.");
  }
}`;

/** Floating code window that types real Java code, then loops. */
export function CodeWindow() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? JAVA_CODE.length : 0);
  useEffect(() => {
    if (reduce) { setCount(JAVA_CODE.length); return; }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 2;
      if (i >= JAVA_CODE.length) {
        setCount(JAVA_CODE.length);
        timer = setTimeout(() => { i = 0; setCount(0); timer = setTimeout(tick, 500); }, 4200);
        return;
      }
      setCount(i);
      timer = setTimeout(tick, 24);
    };
    timer = setTimeout(tick, 700);
    return () => clearTimeout(timer);
  }, [reduce]);
  return (
    <div className="glass glow overflow-hidden rounded-3xl text-start" dir="ltr">
      <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
        <span className="size-3 rounded-full bg-red-400/80" />
        <span className="size-3 rounded-full bg-amber-400/80" />
        <span className="size-3 rounded-full bg-green-400/80" />
        <span className="ms-3 text-xs font-bold tracking-wide text-soft">Atal.java</span>
        <span className="ms-auto rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-extrabold text-accent ring-1 ring-accent/40">Java</span>
      </div>
      <pre className="min-h-[248px] overflow-x-auto bg-[#050d18]/90 p-5 text-[13px] leading-relaxed text-cyan-100 sm:text-sm" aria-label="Java code example">
        <code>{JAVA_CODE.slice(0, count)}<span className="typing-caret" aria-hidden /></code>
      </pre>
    </div>
  );
}

/** Card with a spotlight that follows the pointer. */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia("(hover: none)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

/** One-shot confetti burst (lesson completion). */
export function ConfettiBurst({ fireKey }: { fireKey: number }) {
  const reduce = useReducedMotion();
  if (!fireKey || reduce) return null;
  const pieces = Array.from({ length: 42 }, (_, i) => {
    const angle = (i / 42) * Math.PI * 2;
    const dist = 90 + ((i * 37) % 130);
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 70,
      r: (i * 53) % 360,
      color: ["#00d9ff", "#7dd3fc", "#34d399", "#fbbf24", "#f472b6"][i % 5],
      delay: (i % 7) * 0.02,
    };
  });
  return (
    <span key={fireKey} className="pointer-events-none fixed inset-0 z-[90] grid place-items-center" aria-hidden>
      <span className="relative">
        {pieces.map((p, i) => (
          <span
            key={i}
            className="confetti-piece absolute block h-2.5 w-1.5 rounded-sm"
            style={{
              background: p.color,
              ["--cx" as string]: `${p.x}px`,
              ["--cy" as string]: `${p.y}px`,
              ["--cr" as string]: `${p.r}deg`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </span>
    </span>
  );
}

/**
 * Public views counter. Increments once per browser session (first load),
 * then displays the animated total. On failure shows "—", never a fake number.
 * Multiple instances share one request via a module-level promise.
 */
let viewsPromise: Promise<number | null> | null = null;
function loadViews(): Promise<number | null> {
  if (!viewsPromise) {
    viewsPromise = (async () => {
      try {
        const counted = sessionStorage.getItem("atal-view-counted");
        if (!counted) {
          sessionStorage.setItem("atal-view-counted", "1");
          const res = await fetch("/api/views", { method: "POST", cache: "no-store" });
          const data = (await res.json()) as { value?: number | null };
          if (typeof data.value === "number") return data.value;
        }
        const res = await fetch("/api/views", { cache: "no-store" });
        const data = (await res.json()) as { value?: number | null };
        return typeof data.value === "number" ? data.value : null;
      } catch {
        return null;
      }
    })();
  }
  return viewsPromise;
}

export function ViewsCounter({ locale, variant = "pill" }: { locale: Locale; variant?: "pill" | "stat" }) {
  const [value, setValue] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadViews().then((v) => {
      if (!alive) return;
      if (v === null) setFailed(true);
      else setValue(v);
    });
    return () => { alive = false; };
  }, []);
  const label = viewsLabel[locale];
  if (variant === "stat") {
    return (
      <div className="glass card-shine rounded-2xl p-4 text-center">
        <Eye className="mx-auto text-accent" size={20} aria-hidden />
        <p className="mt-1.5 text-2xl font-extrabold" dir="ltr">
          {value !== null ? <Counter value={value} /> : failed ? "—" : "…"}
        </p>
        <p className="text-xs font-semibold text-soft">{label}</p>
      </div>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-bold text-accent ring-1 ring-accent/40">
      <Eye size={15} aria-hidden />
      {label}:
      <span dir="ltr">{value !== null ? <Counter value={value} /> : failed ? "—" : "…"}</span>
    </span>
  );
}
