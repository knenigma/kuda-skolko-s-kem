import type {
  BudgetLevel,
  City,
  EnergyLevel,
  IndoorOutdoorPreference,
  Mood,
  SocialMode,
  TimeAvailable,
} from "@/lib/types";

export interface QuizOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
}

export const CITY_OPTIONS: QuizOption<City>[] = [
  { value: "Астана", label: "Астана" },
  { value: "Алматы", label: "Алматы" },
  { value: "Шымкент", label: "Шымкент" },
  { value: "Другой город", label: "Другой город", hint: "Подберём план с общими ориентирами" },
];

export const MOOD_OPTIONS: QuizOption<Mood>[] = [
  { value: "устал", label: "Устал" },
  { value: "скучно", label: "Скучно" },
  { value: "одиноко", label: "Одиноко" },
  { value: "хочу что-то новое", label: "Хочу что-то новое" },
  { value: "хочу расслабиться", label: "Хочу расслабиться" },
  { value: "хочу выйти из дома", label: "Хочу выйти из дома" },
  { value: "хочу встретиться с кем-то", label: "Хочу встретиться с кем-то" },
  { value: "хочу побыть один", label: "Хочу побыть один" },
];

export const ENERGY_OPTIONS: QuizOption<EnergyLevel>[] = [
  { value: "низкий", label: "Низкий" },
  { value: "средний", label: "Средний" },
  { value: "высокий", label: "Высокий" },
];

export const TIME_OPTIONS: QuizOption<TimeAvailable>[] = [
  { value: "1 час", label: "1 час" },
  { value: "2 часа", label: "2 часа" },
  { value: "3 часа", label: "3 часа" },
  { value: "вечер", label: "Вечер" },
  { value: "целый день", label: "Целый день" },
];

export const BUDGET_OPTIONS: QuizOption<BudgetLevel>[] = [
  { value: "бесплатно", label: "Бесплатно" },
  { value: "до 3 000 ₸", label: "До 3 000 ₸" },
  { value: "до 5 000 ₸", label: "До 5 000 ₸" },
  { value: "до 10 000 ₸", label: "До 10 000 ₸" },
  { value: "гибкий бюджет", label: "Гибкий бюджет" },
];

export const SOCIAL_OPTIONS: QuizOption<SocialMode>[] = [
  { value: "один", label: "Один" },
  { value: "с другом", label: "С другом" },
  { value: "свидание", label: "Свидание" },
  { value: "компания", label: "Компания" },
];

export const PREFERENCE_OPTIONS: QuizOption<IndoorOutdoorPreference>[] = [
  { value: "в помещении", label: "В помещении" },
  { value: "на улице", label: "На улице" },
  { value: "смешанный вариант", label: "Смешанный вариант" },
];

export interface QuizStep {
  key: keyof import("@/lib/types").UserPreferences;
  title: string;
  subtitle?: string;
  options: QuizOption<string>[];
}

export const QUIZ_STEPS: QuizStep[] = [
  { key: "city", title: "В каком ты городе?", options: CITY_OPTIONS },
  { key: "mood", title: "Какое сейчас настроение?", subtitle: "Без давления — выбери то, что ближе к твоему состоянию.", options: MOOD_OPTIONS },
  { key: "energy", title: "Сколько сейчас энергии?", options: ENERGY_OPTIONS },
  { key: "time", title: "Сколько у тебя свободного времени?", options: TIME_OPTIONS },
  { key: "budget", title: "Какой бюджет комфортен?", options: BUDGET_OPTIONS },
  { key: "social", title: "С кем планируешь провести время?", options: SOCIAL_OPTIONS },
  { key: "preference", title: "Что тебе ближе?", options: PREFERENCE_OPTIONS },
];
