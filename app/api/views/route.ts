import { NextResponse } from "next/server";

// Public website views counter backed by the free abacus counter service.
// POST increments once (client guards with sessionStorage so one visit = one
// increment), GET reads the current total. Migrate to Supabase analytics
// later (see README). Never fabricate a number on failure.
const BASE = "https://abacus.jasoncameron.dev";
const NS = "ilhamuddinatal-website";
const KEY = "visits";

export const dynamic = "force-dynamic";

async function fetchCount(path: string): Promise<number | null> {
  try {
    const res = await fetch(`${BASE}/${path}/${NS}/${KEY}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: unknown };
    return typeof data.value === "number" ? data.value : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const value = await fetchCount("get");
  return NextResponse.json(
    { ok: value !== null, value },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST() {
  const value = await fetchCount("hit");
  return NextResponse.json(
    { ok: value !== null, value },
    { headers: { "Cache-Control": "no-store" } }
  );
}
