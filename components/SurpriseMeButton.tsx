"use client";

import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { randomPreferences } from "@/lib/recommendation/engine";
import { saveCurrentPreferences } from "@/lib/storage/preferences";

export function SurpriseMeButton() {
  const router = useRouter();

  function handleClick() {
    saveCurrentPreferences(randomPreferences());
    router.push("/results");
  }

  return (
    <Button type="button" variant="outline" size="lg" onClick={handleClick}>
      <Sparkles className="h-4 w-4" aria-hidden="true" />
      Удиви меня
    </Button>
  );
}
