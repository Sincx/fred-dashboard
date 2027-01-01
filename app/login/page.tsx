"use client";

import { FormEvent, useState } from "react";

// Only same-site paths, so a crafted link can't send the login elsewhere.
function destination(): string {
  const next = new URLSearchParams(window.location.search).get("next") ?? "/";
  const url = new URL(next, window.location.origin);
  return url.origin === window.location.origin ? url.pathname : "/";
}

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Login failed");
      // A full load, so nothing prefetched while logged out is reused.
      window.location.replace(destination());
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card mx-auto mt-16" style={{ maxWidth: "360px" }}>
      <h1 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Log in</h1>
      <label htmlFor="password" className="block text-sm font-medium mb-1" style={{ color: "var(--text-primary)" }}>
        Password
      </label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        autoFocus
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-3 py-2 rounded-lg text-sm mb-3"
        style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border)" }}
      />
      <button type="submit" className="btn-primary w-full" disabled={busy || !password}>
        {busy ? "Logging in…" : "Log in"}
      </button>
      {error && <p role="alert" className="text-sm mt-3" style={{ color: "var(--accent-red)" }}>{error}</p>}
    </form>
  );
}
