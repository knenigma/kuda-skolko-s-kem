import { Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function BudgetBadge({ budget }: { budget: string }) {
  return (
    <Badge variant="accent" className="gap-1.5">
      <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
      {budget}
    </Badge>
  );
}
