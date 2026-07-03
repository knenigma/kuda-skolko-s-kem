"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlanCard } from "@/components/PlanCard";
import { EmptyState } from "@/components/EmptyState";
import { generatePlans, generateSimilarPlan, getTemplateId } from "@/lib/recommendation/engine";
import { clearCurrentPreferences, getCurrentPreferences } from "@/lib/storage/preferences";
import type { Plan, UserPreferences } from "@/lib/types";

export default function ResultsPage() {
  const router = useRouter();
  const [prefs, setPrefs] = useState<UserPreferences | null>(null);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const current = getCurrentPreferences();
    setPrefs(current);
    if (current) {
      setPlans(generatePlans(current));
    }
    setLoaded(true);
  }, []);

  function handleGenerateSimilar(index: number) {
    if (!prefs) return;
    const excludeIds = plans.map((plan) => getTemplateId(plan.id));
    const next = generateSimilarPlan(prefs, excludeIds);
    setPlans((current) => current.map((plan, i) => (i === index ? next : plan)));
  }

  function handleRestart() {
    clearCurrentPreferences();
    router.push("/quiz");
  }

  if (!loaded) {
    return (
      <div className="container py-16">
        <p className="text-center text-muted-foreground">Подбираем планы...</p>
      </div>
    );
  }

  if (!prefs) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={<Sparkles className="h-8 w-8" aria-hidden="true" />}
          title="Пока нет параметров для плана"
          description="Пройди короткую анкету, чтобы получить три плана под твоё настроение и время."
          action={
            <Button type="button" onClick={() => router.push("/quiz")}>
              Пройти анкету
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container flex flex-col gap-8 py-10 sm:py-14">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-muted-foreground">Вот три простых плана, которые реально можно сделать сегодня.</p>
        <Button type="button" variant="outline" onClick={handleRestart}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Начать заново
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <PlanCard key={plan.id} plan={plan} onGenerateSimilar={() => handleGenerateSimilar(index)} />
        ))}
      </div>
    </div>
  );
}
