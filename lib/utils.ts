import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { BudgetLevel } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Порядок бюджетов от самого дешёвого к самому гибкому. */
export const BUDGET_ORDER: BudgetLevel[] = [
  "бесплатно",
  "до 3 000 ₸",
  "до 5 000 ₸",
  "до 10 000 ₸",
  "гибкий бюджет",
];

export function budgetRank(budget: BudgetLevel): number {
  const index = BUDGET_ORDER.indexOf(budget);
  return index === -1 ? 0 : index;
}

/** true, если бюджет пользователя покрывает минимально нужный для плана бюджет. */
export function isBudgetCompatible(userBudget: BudgetLevel, minBudget: BudgetLevel): boolean {
  if (userBudget === "гибкий бюджет") return true;
  return budgetRank(userBudget) >= budgetRank(minBudget);
}

/** Простой детерминированный ГПСЧ (mulberry32), чтобы можно было варьировать выбор без Math.random напрямую. */
export function createSeededRandom(seed: number) {
  let a = seed || 1;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickRandom<T>(items: T[], random: () => number = Math.random): T {
  const index = Math.floor(random() * items.length);
  return items[Math.min(index, items.length - 1)] as T;
}

export function capitalize(text: string): string {
  return text.length === 0 ? text : text[0]!.toUpperCase() + text.slice(1);
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}
