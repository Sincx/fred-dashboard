// Signed login cookie. Web Crypto only, so it runs in middleware and in routes.

export const SESSION_COOKIE = "fred_session";
export const SESSION_SECONDS = 30 * 24 * 60 * 60;

const encoder = new TextEncoder();

// Keyed by the password, so changing DASHBOARD_PASSWORD logs everyone out.
function hmacKey(password: string) {
  return crypto.subtle.importKey(
    "raw", encoder.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"],
  );
}

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");

/** Cookie value: "<expiry in unix seconds>.<hex HMAC of the expiry>". */
export async function createSession(password: string): Promise<string> {
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(password), encoder.encode(expires));
  return `${expires}.${toHex(signature)}`;
}

export async function isValidSession(value: string | undefined): Promise<boolean> {
  const password = process.env.DASHBOARD_PASSWORD;
  const match = /^(\d{1,12})\.([0-9a-f]{64})$/.exec(value ?? "");
  if (!password || !match) return false;
  const [, expires, hex] = match;
  if (Number(expires) <= Date.now() / 1000) return false;
  const signature = Uint8Array.from(hex.match(/../g)!, (h) => parseInt(h, 16));
  return crypto.subtle.verify("HMAC", await hmacKey(password), signature, encoder.encode(expires));
}
