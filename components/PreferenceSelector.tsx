import { OptionCard } from "@/components/OptionCard";
import type { QuizOption } from "@/lib/data/options";

interface PreferenceSelectorProps {
  title: string;
  subtitle?: string;
  options: QuizOption<string>[];
  value: string | null;
  onChange: (value: string) => void;
}

export function PreferenceSelector({ title, subtitle, options, value, onChange }: PreferenceSelectorProps) {
  return (
    <fieldset className="flex flex-col gap-5">
      <legend className="flex flex-col gap-1.5">
        <span className="text-2xl font-semibold tracking-tight">{title}</span>
        {subtitle && <span className="text-muted-foreground">{subtitle}</span>}
      </legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <OptionCard
            key={option.value}
            label={option.label}
            hint={option.hint}
            selected={value === option.value}
            onSelect={() => onChange(option.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}
