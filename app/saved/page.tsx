"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { PlanCard } from "@/components/PlanCard";
import { buttonVariants } from "@/components/ui/button";
import { getSavedPlans, removeSavedPlan } from "@/lib/storage/savedPlans";
import type { Plan } from "@/lib/types";

export default function SavedPlansPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPlans(getSavedPlans());
    setLoaded(true);
  }, []);

  function handleRemove(planId: string) {
    setPlans(removeSavedPlan(planId));
  }

  return (
    <div className="container flex flex-col gap-8 py-10 sm:py-14">
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Сохранённые планы</h1>
        <p className="text-muted-foreground">Планы, которые ты сохранил, чтобы вернуться к ним позже.</p>
      </div>

      {!loaded ? (
        <p className="text-center text-muted-foreground">Загружаем сохранённые планы...</p>
      ) : plans.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-8 w-8" aria-hidden="true" />}
          title="Пока пусто"
          description="Сохрани план со страницы результатов, и он появится здесь."
          action={
            <Link href="/quiz" className={buttonVariants()}>
              Подобрать план
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onRemove={() => handleRemove(plan.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
