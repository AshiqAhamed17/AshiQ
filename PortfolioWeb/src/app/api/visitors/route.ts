import { NextResponse } from "next/server";

// Free, no-auth hit counter — /hit increments and returns the new total,
// /get reads the current total without incrementing (used to exclude the
// site owner's own visits from the count).
const NAMESPACE = "ashiqahamed17-portfolio";
const COUNTER_KEY = "visitors";
const BASE = "https://abacus.jasoncameron.dev";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const readOnly = searchParams.get("readOnly") === "1";
  const endpoint = readOnly ? "get" : "hit";

  try {
    const res = await fetch(`${BASE}/${endpoint}/${NAMESPACE}/${COUNTER_KEY}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("counter error");
    const data = await res.json();
    return NextResponse.json({ count: data.value ?? null });
  } catch {
    return NextResponse.json({ count: null });
  }
}
