import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";

type Item = { name: string; size: string; scent: string; qty: number; price: number };

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: string; email?: string; items?: Item[] };
    const items = body.items ?? [];
    if (!body.name || !body.email || items.length === 0) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }
    const total = items.reduce((n, i) => n + i.qty * i.price, 0);
    const reference = `SW-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    await db.insert(orders).values({
      reference,
      name: body.name,
      email: body.email,
      total: total.toFixed(2),
      items,
    });
    return NextResponse.json({ ok: true, reference });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
