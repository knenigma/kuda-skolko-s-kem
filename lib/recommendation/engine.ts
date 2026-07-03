import { PLAN_TEMPLATES, type PlanTemplate } from "@/lib/data/planTemplates";
import { getLandmark, type LandmarkKey } from "@/lib/data/cityVariants";
import {
  BUDGET_OPTIONS,
  CITY_OPTIONS,
  ENERGY_OPTIONS,
  MOOD_OPTIONS,
  PREFERENCE_OPTIONS,
  SOCIAL_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/data/options";
import { capitalize, createSeededRandom, isBudgetCompatible, pickRandom, shuffle } from "@/lib/utils";
import type { City, Plan, TimelineStepData, UserPreferences } from "@/lib/types";

/**
 * Rule-based движок рекомендаций. Работает только с обычными данными
 * (UserPreferences → Plan), без обращения к DOM/React — это позволяет
 * в будущем заменить его вызовом AI API, не трогая UI-слой.
 */

const TEMPLATE_ID_SEPARATOR = "::";
const LANDMARK_TOKEN = /\{\{landmark:([a-zA-Z]+)\}\}/g;
const MOOD_TOKEN = /\{\{mood\}\}/g;
const ENERGY_TOKEN = /\{\{energy\}\}/g;
const SOCIAL_TOKEN = /\{\{social\}\}/g;
const TIME_TOKEN = /\{\{time\}\}/g;

function scoreTemplate(template: PlanTemplate, prefs: UserPreferences): number {
  let score = 0;

  if (template.moodTags.includes(prefs.mood)) score += 3;
  if (template.socialTags.includes(prefs.social)) score += 3;
  if (template.energyTags.includes(prefs.energy)) score += 2;
  if (template.timeOptions.includes(prefs.time)) score += 2;
  if (template.preference.includes(prefs.preference) || template.preference.includes("смешанный вариант")) {
    score += 2;
  }
  score += isBudgetCompatible(prefs.budget, template.minBudget) ? 2 : -5;
  if (template.cityTag === prefs.city) score += 1;

  return score;
}

function renderLandmarks(text: string, city: City, random: () => number): string {
  return text.replace(LANDMARK_TOKEN, (_match, key: string) => getLandmark(city, key as LandmarkKey, random));
}

function renderWhyItFits(template: PlanTemplate, prefs: UserPreferences): string {
  return template.whyItFitsTemplate
    .replace(MOOD_TOKEN, prefs.mood)
    .replace(ENERGY_TOKEN, prefs.energy)
    .replace(SOCIAL_TOKEN, prefs.social)
    .replace(TIME_TOKEN, prefs.time);
}

function renderPlan(template: PlanTemplate, prefs: UserPreferences, random: () => number): Plan {
  const timeline: TimelineStepData[] = template.timeline.map((step, index) => ({
    step: index + 1,
    activity: step.activity,
    description: renderLandmarks(step.description, prefs.city, random),
  }));

  return {
    id: `${template.id}${TEMPLATE_ID_SEPARATOR}${Math.floor(random() * 1_000_000)}`,
    title: template.title,
    description: template.description,
    city: prefs.city,
    estimatedBudget: capitalize(template.minBudget),
    duration: prefs.time,
    moodTags: template.moodTags,
    energyTags: template.energyTags,
    socialTags: template.socialTags,
    timeline,
    backupOption: renderLandmarks(template.backupOption, prefs.city, random),
    whyItFits: renderWhyItFits(template, prefs),
  };
}

/** Возвращает id шаблона, из которого был сгенерирован план — используется, чтобы не повторять шаблоны. */
export function getTemplateId(planId: string): string {
  return planId.split(TEMPLATE_ID_SEPARATOR)[0] ?? planId;
}

function rankedTemplates(prefs: UserPreferences, excludeTemplateIds: string[]): PlanTemplate[] {
  const candidates = PLAN_TEMPLATES.filter(
    (template) =>
      (template.cityTag === "any" || template.cityTag === prefs.city) &&
      !excludeTemplateIds.includes(template.id),
  );

  const scored = candidates.map((template) => ({ template, score: scoreTemplate(template, prefs) }));
  const groups = new Map<number, PlanTemplate[]>();
  for (const { template, score } of scored) {
    const group = groups.get(score) ?? [];
    group.push(template);
    groups.set(score, group);
  }

  const random = createSeededRandom(Date.now() + excludeTemplateIds.length);
  const orderedScores = [...groups.keys()].sort((a, b) => b - a);
  const ordered: PlanTemplate[] = [];
  for (const score of orderedScores) {
    ordered.push(...shuffle(groups.get(score) ?? [], random));
  }
  return ordered;
}

/** Генерирует 3 плана под предпочтения пользователя. */
export function generatePlans(prefs: UserPreferences): Plan[] {
  const random = createSeededRandom(Date.now());
  const templates = rankedTemplates(prefs, []).slice(0, 3);
  return templates.map((template) => renderPlan(template, prefs, random));
}

/** Генерирует один новый план, не повторяя уже показанные шаблоны. */
export function generateSimilarPlan(prefs: UserPreferences, excludeTemplateIds: string[]): Plan {
  const random = createSeededRandom(Date.now());
  const [next] = rankedTemplates(prefs, excludeTemplateIds);
  const [fallback] = rankedTemplates(prefs, []);
  const template = next ?? fallback ?? PLAN_TEMPLATES[0]!;
  return renderPlan(template, prefs, random);
}

/** Случайные предпочтения для кнопки «Удиви меня». */
export function randomPreferences(): UserPreferences {
  return {
    city: pickRandom(CITY_OPTIONS).value,
    mood: pickRandom(MOOD_OPTIONS).value,
    energy: pickRandom(ENERGY_OPTIONS).value,
    time: pickRandom(TIME_OPTIONS).value,
    budget: pickRandom(BUDGET_OPTIONS).value,
    social: pickRandom(SOCIAL_OPTIONS).value,
    preference: pickRandom(PREFERENCE_OPTIONS).value,
  };
}
