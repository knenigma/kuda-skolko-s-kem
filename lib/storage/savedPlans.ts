import type { Plan } from "@/lib/types";

const SAVED_PLANS_KEY = "kss:saved-plans";

function readAll(): Plan[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(SAVED_PLANS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Plan[]) : [];
  } catch {
    return [];
  }
}

function writeAll(plans: Plan[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SAVED_PLANS_KEY, JSON.stringify(plans));
}

export function getSavedPlans(): Plan[] {
  return readAll().sort((a, b) => (b.savedAt ?? "").localeCompare(a.savedAt ?? ""));
}

export function isPlanSaved(planId: string): boolean {
  return readAll().some((plan) => plan.id === planId);
}

export function savePlan(plan: Plan): Plan[] {
  const plans = readAll();
  if (plans.some((existing) => existing.id === plan.id)) return plans;
  const next = [...plans, { ...plan, savedAt: new Date().toISOString() }];
  writeAll(next);
  return next;
}

export function removeSavedPlan(planId: string): Plan[] {
  const next = readAll().filter((plan) => plan.id !== planId);
  writeAll(next);
  return next;
}
