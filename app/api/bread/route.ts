import { supabase } from "@/lib/supabase";

// Draait op de server: slaat de nieuwe status op in de database.
export async function POST(request: Request) {

  // Leest het POST verzoek vanuit toggleGettingBread in bread-card.tsx
  const { isGettingBread } = await request.json();

  // Update de database met de waarde
  await supabase.from("bread").update({ is_getting_bread: isGettingBread }).eq("id", 1);

  return Response.json({ ok: true });
}
