import { NextResponse } from "next/server";
import { put } from "../../../lib/store";

export const dynamic = "force-dynamic";

const ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

export async function POST(req: Request) {
  let body: { type?: string; id?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { type, id } = body;
  if (!id || !ID_RE.test(id) || (type !== "visit" && type !== "install")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const day = new Date().toISOString().slice(0, 10);

  if (type === "visit") {
    await put(`v/${day}/${id}`);
    await put(`p/${day}/${crypto.randomUUID()}`);
  } else {
    await put(`i/${id}`, day);
  }

  return NextResponse.json({ ok: true });
}
