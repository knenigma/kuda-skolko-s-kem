import Link from "next/link";
import { Compass, Heart, Info } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
          <Compass className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate">Куда, сколько и с кем?</span>
        </Link>
        <nav className="flex shrink-0 items-center gap-1" aria-label="Основная навигация">
          <Link
            href="/saved"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Сохранённые</span>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">О проекте</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
