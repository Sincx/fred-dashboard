"use client";

import { useSyncExternalStore } from "react";

// Kept for this browser tab only. Checked server-side by lib/require-password.ts.
const KEY = "fred-dashboard-password";
const CHANGED = "fred-dashboard-password-changed";

const read = () => sessionStorage.getItem(KEY) ?? "";

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

export function useDashboardPassword(): string {
  return useSyncExternalStore(subscribe, read, () => "");
}

export function setDashboardPassword(value: string) {
  sessionStorage.setItem(KEY, value);
  window.dispatchEvent(new Event(CHANGED));
}

/** Headers for a JSON request to a password-protected route. */
export function protectedJsonHeaders(): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-dashboard-password": encodeURIComponent(read()),
  };
}
