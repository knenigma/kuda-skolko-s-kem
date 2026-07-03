import type { Activity } from "@/lib/types";

/** Базовые типы активностей из PRD §5.1 — используются как справочник категорий. */
export const ACTIVITIES: Activity[] = [
  { id: "quiet-cafe", name: "Спокойная кофейня", category: "еда и напитки", indoorOutdoor: "в помещении" },
  { id: "walk", name: "Прогулка", category: "прогулка", indoorOutdoor: "на улице" },
  { id: "bookstore", name: "Книжный магазин", category: "культура", indoorOutdoor: "в помещении" },
  { id: "museum", name: "Музей/выставка", category: "культура", indoorOutdoor: "в помещении" },
  { id: "gym-pool", name: "Спортзал/бассейн", category: "спорт", indoorOutdoor: "в помещении" },
  { id: "cinema", name: "Кино", category: "развлечения", indoorOutdoor: "в помещении" },
  { id: "board-games", name: "Настольные игры", category: "развлечения", indoorOutdoor: "в помещении" },
  { id: "park", name: "Парк", category: "прогулка", indoorOutdoor: "на улице" },
  { id: "waterfront", name: "Прогулка у набережной", category: "прогулка", indoorOutdoor: "на улице" },
  { id: "cheap-food", name: "Недорогая еда", category: "еда и напитки", indoorOutdoor: "в помещении" },
  { id: "solo-recovery", name: "Восстановление одному", category: "перезагрузка", indoorOutdoor: "смешанный вариант" },
  { id: "friend-meetup", name: "Встреча с другом", category: "общение", indoorOutdoor: "смешанный вариант" },
  { id: "city-route", name: "Недорогой городской маршрут", category: "прогулка", indoorOutdoor: "смешанный вариант" },
  { id: "home-recovery", name: "Домашний восстановительный план", category: "перезагрузка", indoorOutdoor: "в помещении" },
  { id: "scenic-walk", name: "Прогулка с красивым видом", category: "прогулка", indoorOutdoor: "на улице" },
  { id: "quiet-reset-spot", name: "Тихое место для перезагрузки", category: "перезагрузка", indoorOutdoor: "смешанный вариант" },
];
