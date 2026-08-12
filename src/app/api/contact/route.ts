import { NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      body?: string;
    };
    if (!body.name || !body.email || !body.body) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }
    await db.insert(messages).values({
      name: body.name,
      email: body.email,
      subject: body.subject ?? "",
      body: body.body,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
