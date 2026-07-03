"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PreferenceSelector } from "@/components/PreferenceSelector";
import { QUIZ_STEPS } from "@/lib/data/options";
import { saveCurrentPreferences } from "@/lib/storage/preferences";
import type { UserPreferences } from "@/lib/types";

export default function QuizPage() {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<UserPreferences>>({});

  const step = QUIZ_STEPS[stepIndex]!;
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === QUIZ_STEPS.length - 1;
  const currentValue = answers[step.key] ?? null;
  const progress = ((stepIndex + 1) / QUIZ_STEPS.length) * 100;

  function handleSelect(value: string) {
    setAnswers((prev) => ({ ...prev, [step.key]: value }));
  }

  function handleNext() {
    if (isLastStep) {
      saveCurrentPreferences(answers as UserPreferences);
      router.push("/results");
      return;
    }
    setStepIndex((index) => Math.min(index + 1, QUIZ_STEPS.length - 1));
  }

  function handleBack() {
    setStepIndex((index) => Math.max(index - 1, 0));
  }

  return (
    <div className="container flex max-w-2xl flex-col gap-8 py-10 sm:py-16">
      <div className="flex flex-col gap-2">
        <Progress value={progress} />
        <p className="text-sm text-muted-foreground">
          Шаг {stepIndex + 1} из {QUIZ_STEPS.length}
        </p>
      </div>

      <PreferenceSelector
        title={step.title}
        subtitle={step.subtitle}
        options={step.options}
        value={currentValue}
        onChange={handleSelect}
      />

      <div className="flex items-center justify-between">
        <Button type="button" variant="ghost" onClick={handleBack} disabled={isFirstStep}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Назад
        </Button>
        <Button type="button" onClick={handleNext} disabled={!currentValue}>
          {isLastStep ? "Подобрать план" : "Далее"}
          {!isLastStep && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>
      </div>
    </div>
  );
}
