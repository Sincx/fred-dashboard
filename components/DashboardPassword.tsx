"use client";

import { setDashboardPassword, useDashboardPassword } from "@/lib/dashboard-password";

export function DashboardPassword({ hint }: { hint: string }) {
  const password = useDashboardPassword();
  return (
    <div className="mb-4">
      <label htmlFor="dashboard-password" className="block text-sm font-medium mb-1" style={{ color: "var(--text-primary)" }}>
        Password
      </label>
      <input
        id="dashboard-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setDashboardPassword(e.target.value)}
        className="w-full px-3 py-2 rounded-lg text-sm"
        style={{ maxWidth: "320px", backgroundColor: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border)" }}
      />
      <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{hint}</p>
    </div>
  );
}
