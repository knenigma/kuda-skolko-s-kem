import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SurpriseMeButton } from "@/components/SurpriseMeButton";

const SCENARIOS = [
  "Спокойный вечер одному",
  "Перезагрузка после работы за 2 часа",
  "Выходной без большого бюджета",
  "Хочу выйти из дома, но без сложных планов",
  "Что-то новое, но недорого",
  "План для интроверта",
  "Я устал, но не хочу сидеть дома",
  "Простая встреча с другом",
  "Ненапряжное свидание",
];

export default function HomePage() {
  return (
    <div className="container flex flex-col gap-16 py-12 sm:py-20">
      <section className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">
          Куда, сколько и с кем?
        </span>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Найди простой план на сегодня
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Не нужно идеального настроения, достаточно маленького плана. Ответь на несколько вопросов — и получи
          три готовых сценария, которые реально можно сделать прямо сейчас.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quiz" className={buttonVariants({ size: "lg" })}>
            Подобрать план
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <SurpriseMeButton />
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-center text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Примеры того, что можно получить
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {SCENARIOS.map((scenario) => (
            <span key={scenario} className="rounded-full border border-border bg-card px-4 py-2 text-sm">
              {scenario}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
