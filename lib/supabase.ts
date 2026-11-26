import { createClient } from "@supabase/supabase-js";

// Maakt een verbinding met supabase en exporteer het obkject
// zodat deze beschikbaar is in andere bestanden
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
