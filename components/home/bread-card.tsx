"use client";

import confetti from "canvas-confetti";
import { Sandwich } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

// Client Component: draait in de browser, zodat de pagina kan reageren op klikken.
export function BreadCard({ initialValue }:
  {
    initialValue: boolean
  }
) {

  // Houdt bij wat de waarde is van isGettingBread
  const [isGettingBread, setIsGettingBread] = useState(initialValue);

  // Als een collega klikt, meldt de database dat en passen we de knop aan.
  useEffect(() => {
    // Maak een open verbinding met Supabase aan.
    const channel = supabase.channel("bread");

    // Luister naar elke update en zet de knop op de nieuwe waarde.
    channel.on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "bread" },
      (change) => setIsGettingBread(change.new.is_getting_bread),
    );

    // Open de websocket verbinding en begin te luisteren.
    channel.subscribe();

    // Sluit de verbinding als de pagina sluit.
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Roept de API aan als je klikt op de brood halen.
  async function toggleGettingBread() {
    if (!isGettingBread) confetti();

    setIsGettingBread(!isGettingBread);
    await fetch("/api/bread", {
      method: "POST",
      body: JSON.stringify({ isGettingBread: !isGettingBread }),
    });
  }

  return (
    <Card className="w-full max-w-sm gap-6 px-2 py-6 text-center shadow-sm">
      <CardHeader className="justify-items-center gap-2">
        <div
          className={`mb-2 flex size-16 items-center justify-center rounded-full ${isGettingBread
            ? "bg-green-100 text-green-600"
            : "bg-muted text-muted-foreground"
            }`}
        >
          <Sandwich className="size-8" />
        </div>

        <CardTitle className="text-2xl font-semibold">
          Wordt er al brood gehaald?
        </CardTitle>
        <CardDescription
          className={isGettingBread ? "text-base text-green-600" : "text-base"}
        >
          {isGettingBread ? "Ja, iemand is onderweg!" : "Nee, nog niet :("}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Button
          variant={isGettingBread ? "outline" : "default"}
          size="lg"
          className="w-full cursor-pointer"
          onClick={toggleGettingBread}
        >
          {isGettingBread ? "Toch niet" : "Ik haal brood!"}
        </Button>
      </CardContent>
    </Card>
  );
}
