import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

/** Request header carrying the password, encodeURIComponent-encoded. */
const PASSWORD_HEADER = "x-dashboard-password";

const sha256 = (s: string) => createHash("sha256").update(s, "utf8").digest();

/**
 * Returns an error response unless the request carries DASHBOARD_PASSWORD,
 * or null when it may proceed. Fails closed: with no password configured,
 * every request is refused.
 */
export function requirePassword(req: NextRequest): NextResponse | null {
  const expected = process.env.DASHBOARD_PASSWORD;
  if (!expected) {
    return NextResponse.json({ error: "DASHBOARD_PASSWORD not set on the server" }, { status: 503 });
  }

  let given = "";
  try { given = decodeURIComponent(req.headers.get(PASSWORD_HEADER) ?? ""); } catch { /* malformed: treated as wrong */ }

  // Hashing first gives equal-length buffers, which timingSafeEqual requires.
  if (!timingSafeEqual(sha256(given), sha256(expected))) {
    return NextResponse.json({ error: "Wrong or missing password" }, { status: 401 });
  }
  return null;
}
