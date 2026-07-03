import type { UserPreferences } from "@/lib/types";

const CURRENT_PREFERENCES_KEY = "kss:current-preferences";

/** Черновик предпочтений между анкетой и страницей результатов — живёт только на время сессии. */
export function saveCurrentPreferences(prefs: UserPreferences): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(CURRENT_PREFERENCES_KEY, JSON.stringify(prefs));
}

export function getCurrentPreferences(): UserPreferences | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(CURRENT_PREFERENCES_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserPreferences;
  } catch {
    return null;
  }
}

export function clearCurrentPreferences(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(CURRENT_PREFERENCES_KEY);
}
