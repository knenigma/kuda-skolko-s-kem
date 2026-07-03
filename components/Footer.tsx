import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="container flex flex-col items-center gap-3 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p>Куда, сколько и с кем? — простые планы на сегодня.</p>
        <nav className="flex items-center gap-4" aria-label="Дополнительная навигация">
          <Link href="/about" className="transition-colors hover:text-foreground">
            О проекте
          </Link>
          <Link href="/saved" className="transition-colors hover:text-foreground">
            Сохранённые планы
          </Link>
        </nav>
      </div>
    </footer>
  );
}
