"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BudgetBadge } from "@/components/BudgetBadge";
import { TimelineStep } from "@/components/TimelineStep";
import { SavedPlanButton } from "@/components/SavedPlanButton";
import type { Plan } from "@/lib/types";

interface PlanCardProps {
  plan: Plan;
  onGenerateSimilar?: () => void;
  onRemove?: () => void;
}

function formatPlanAsText(plan: Plan): string {
  const timelineText = plan.timeline
    .map((step) => `${step.step}. ${step.activity} — ${step.description}`)
    .join("\n");

  return [
    plan.title,
    plan.description,
    "",
    `Город: ${plan.city}`,
    `Бюджет: ${plan.estimatedBudget}`,
    `Время: ${plan.duration}`,
    "",
    "План:",
    timelineText,
    "",
    `Запасной вариант: ${plan.backupOption}`,
    "",
    `Почему подходит: ${plan.whyItFits}`,
  ].join("\n");
}

export function PlanCard({ plan, onGenerateSimilar, onRemove }: PlanCardProps) {
  const [copied, setCopied] = useState(false);
  const tags = [...new Set([...plan.moodTags, ...plan.energyTags, ...plan.socialTags])];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatPlanAsText(plan));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Буфер обмена может быть недоступен (например, без HTTPS) — просто не показываем подтверждение.
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <BudgetBadge budget={plan.estimatedBudget} />
          <Badge variant="outline">{plan.duration}</Badge>
          <Badge variant="outline">{plan.city}</Badge>
        </div>
        <CardTitle>{plan.title}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6">
        <ol className="flex flex-col">
          {plan.timeline.map((step, index) => (
            <TimelineStep key={step.step} step={step} isLast={index === plan.timeline.length - 1} />
          ))}
        </ol>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="rounded-xl bg-muted/50 p-4 text-sm">
          <p className="font-medium">Почему подходит</p>
          <p className="mt-1 text-muted-foreground">{plan.whyItFits}</p>
        </div>

        <div className="rounded-xl border border-dashed border-border p-4 text-sm">
          <p className="font-medium">Если что-то пойдёт не так</p>
          <p className="mt-1 text-muted-foreground">{plan.backupOption}</p>
        </div>
      </CardContent>

      <CardFooter>
        {onRemove ? (
          <Button type="button" variant="outline" size="sm" onClick={onRemove}>
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Удалить
          </Button>
        ) : (
          <SavedPlanButton plan={plan} />
        )}

        {onGenerateSimilar && (
          <Button type="button" variant="outline" size="sm" onClick={onGenerateSimilar}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Сгенерировать похожий
          </Button>
        )}

        <Button type="button" variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {copied ? "Скопировано" : "Скопировать план"}
        </Button>
      </CardFooter>
    </Card>
  );
}
