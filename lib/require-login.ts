import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/session";

/**
 * Second check, behind middleware.ts, for routes that spend API credit or
 * write to Turso. Returns an error response, or null when logged in.
 */
export async function requireLogin(req: NextRequest): Promise<NextResponse | null> {
  if (await isValidSession(req.cookies.get(SESSION_COOKIE)?.value)) return null;
  return NextResponse.json({ error: "Not logged in — reload the page" }, { status: 401 });
}
