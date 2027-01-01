import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_SECONDS, createSession } from "@/lib/session";

const sha256 = (s: string) => createHash("sha256").update(s, "utf8").digest();

export async function POST(req: NextRequest) {
  const expected = process.env.DASHBOARD_PASSWORD;
  if (!expected) {
    return NextResponse.json({ error: "DASHBOARD_PASSWORD not set on the server" }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const given = typeof body?.password === "string" ? body.password : "";
  // Hashing first gives equal-length buffers, which timingSafeEqual requires.
  if (!timingSafeEqual(sha256(given), sha256(expected))) {
    return NextResponse.json({ error: "Wrong password" }, { status: 401 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(SESSION_COOKIE, await createSession(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return res;
}
