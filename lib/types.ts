export type City = "Астана" | "Алматы" | "Шымкент" | "Другой город";

export type Mood =
  | "устал"
  | "скучно"
  | "одиноко"
  | "хочу что-то новое"
  | "хочу расслабиться"
  | "хочу выйти из дома"
  | "хочу встретиться с кем-то"
  | "хочу побыть один";

export type EnergyLevel = "низкий" | "средний" | "высокий";

export type TimeAvailable = "1 час" | "2 часа" | "3 часа" | "вечер" | "целый день";

export type BudgetLevel = "бесплатно" | "до 3 000 ₸" | "до 5 000 ₸" | "до 10 000 ₸" | "гибкий бюджет";

export type SocialMode = "один" | "с другом" | "свидание" | "компания";

export type IndoorOutdoorPreference = "в помещении" | "на улице" | "смешанный вариант";

export interface Activity {
  id: string;
  name: string;
  category: string;
  indoorOutdoor: IndoorOutdoorPreference;
}

export interface TimelineStepData {
  step: number;
  activity: string;
  description: string;
}

export interface UserPreferences {
  city: City;
  mood: Mood;
  energy: EnergyLevel;
  time: TimeAvailable;
  budget: BudgetLevel;
  social: SocialMode;
  preference: IndoorOutdoorPreference;
}

export interface Plan {
  id: string;
  title: string;
  description: string;
  city: City;
  estimatedBudget: string;
  duration: TimeAvailable;
  moodTags: Mood[];
  energyTags: EnergyLevel[];
  socialTags: SocialMode[];
  timeline: TimelineStepData[];
  backupOption: string;
  whyItFits: string;
  savedAt?: string;
}
