import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { listKeys } from "../../../../lib/store";

export const dynamic = "force-dynamic";

function samePassword(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return NextResponse.json({ error: "ADMIN_PASSWORD n'est pas configuré sur le serveur." }, { status: 503 });
  }

  let password = "";
  try {
    password = String((await req.json()).password ?? "");
  } catch {
    // corps invalide : mot de passe vide
  }
  if (!samePassword(password, expected)) {
    return NextResponse.json({ error: "Mot de passe incorrect." }, { status: 401 });
  }

  const [visitors, pages, installs] = await Promise.all([listKeys("v/"), listKeys("p/"), listKeys("i/")]);

  const days: { date: string; visitors: number; views: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const date = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    days.push({
      date,
      visitors: visitors.filter((k) => k.startsWith(`v/${date}/`)).length,
      views: pages.filter((k) => k.startsWith(`p/${date}/`)).length,
    });
  }

  const uniqueVisitors = new Set(visitors.map((k) => k.split("/")[2])).size;

  return NextResponse.json({
    totals: { views: pages.length, uniqueVisitors, installs: installs.length },
    days,
  });
}
