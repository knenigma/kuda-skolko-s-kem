import type { TimelineStepData } from "@/lib/types";

interface TimelineStepProps {
  step: TimelineStepData;
  isLast?: boolean;
}

export function TimelineStep({ step, isLast }: TimelineStepProps) {
  return (
    <li className="relative flex gap-3 pb-5 last:pb-0">
      <div className="flex flex-col items-center">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
          {step.step}
        </span>
        {!isLast && <span className="mt-1 w-px flex-1 bg-border" aria-hidden="true" />}
      </div>
      <div className="pt-0.5">
        <p className="font-medium">{step.activity}</p>
        <p className="text-sm text-muted-foreground">{step.description}</p>
      </div>
    </li>
  );
}
