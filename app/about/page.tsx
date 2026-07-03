import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О проекте — Куда, сколько и с кем?",
};

export default function AboutPage() {
  return (
    <div className="container flex max-w-2xl flex-col gap-6 py-12 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">О проекте</h1>
      <p className="text-muted-foreground">
        «Куда, сколько и с кем?» помогает решить, чем заняться сегодня, если скучно, тревожно, устал или просто
        не знаешь, куда пойти. Вместо длинного списка мест мы предлагаем готовые сценарии, которые реально
        можно выполнить прямо сейчас — с учётом города, настроения, энергии, бюджета и того, сколько времени
        есть в запасе.
      </p>
      <p className="text-muted-foreground">
        Без давления. Выбери то, что ближе к твоему состоянию — идеальное настроение для этого не нужно,
        достаточно маленького плана.
      </p>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold">Как это устроено</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Сейчас планы собираются по простым правилам на основе заранее подготовленных сценариев — без
          подключения к внешним сервисам или базам данных. Мы используем общие городские ориентиры и
          реалистичные предположения, а не проверенное в реальном времени расписание мест — считай это
          дружелюбной подсказкой, а не гарантией.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-border p-6">
        <h2 className="text-lg font-semibold">Чем это не является</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Не сервис бронирования и не афиша мероприятий.</li>
          <li>Не гарантирует часы работы или доступность мест.</li>
          <li>Не хранит твои данные нигде, кроме твоего браузера.</li>
        </ul>
      </div>
    </div>
  );
}
