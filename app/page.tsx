import Link from "next/link";
import { connection } from "next/server";

import { BreadCard } from "@/components/home/bread-card";
import { supabase } from "@/lib/supabase";

// Server Component: draait op de server, elke keer als iemand de pagina opent.
export default async function Home() {
  
  // Render de pagina bij elk bezoek opnieuw, zodat de status actueel is.
  await connection();

  // Haal uit de database op of er al brood gehaald wordt.
  const { data } = await supabase.from("bread").select("is_getting_bread").single();

  // Toon de broodkaart en de link naar /info.
  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted p-4">
      <BreadCard initialValue={data?.is_getting_bread} />
      <Link
        href="/info"
        className="fixed right-4 bottom-3 text-xs text-muted-foreground hover:underline"
      >
        Info en privacy
      </Link>
    </main>
  );
}
