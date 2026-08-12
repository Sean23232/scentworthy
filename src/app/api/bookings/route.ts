import { NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const b = (await req.json()) as {
      experienceId?: number;
      name?: string;
      email?: string;
      seats?: number;
      note?: string;
    };
    if (!b.experienceId || !b.name || !b.email) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }
    await db.insert(bookings).values({
      experienceId: b.experienceId,
      name: b.name,
      email: b.email,
      seats: b.seats ?? 1,
      note: b.note ?? "",
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
