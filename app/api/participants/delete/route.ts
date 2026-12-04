import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
import { verifyParticipant } from "@/lib/server/auth";

/** Erase a participant and all their responses (cascade). The signed token proves the request comes from their device. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!verifyParticipant(body.id, body.token)) return NextResponse.json({ error: "Unknown participant" }, { status: 401 });
  const { error } = await db().from("participants").delete().eq("id", body.id);
  if (error) return NextResponse.json({ error: "Could not delete" }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
