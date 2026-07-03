"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isPlanSaved, removeSavedPlan, savePlan } from "@/lib/storage/savedPlans";
import type { Plan } from "@/lib/types";

interface SavedPlanButtonProps {
  plan: Plan;
  onChange?: (saved: boolean) => void;
}

export function SavedPlanButton({ plan, onChange }: SavedPlanButtonProps) {
  const [saved, setSaved] = useState(false);

  // Проверяем localStorage только после монтирования, чтобы избежать
  // расхождения между серверным и клиентским рендером (SSR не видит localStorage).
  useEffect(() => {
    setSaved(isPlanSaved(plan.id));
  }, [plan.id]);

  function toggle() {
    if (saved) {
      removeSavedPlan(plan.id);
      setSaved(false);
      onChange?.(false);
    } else {
      savePlan(plan);
      setSaved(true);
      onChange?.(true);
    }
  }

  return (
    <Button type="button" variant={saved ? "secondary" : "outline"} size="sm" onClick={toggle} aria-pressed={saved}>
      {saved ? <BookmarkCheck className="h-4 w-4" aria-hidden="true" /> : <Bookmark className="h-4 w-4" aria-hidden="true" />}
      {saved ? "Сохранено" : "Сохранить"}
    </Button>
  );
}
