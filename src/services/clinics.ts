import { supabase } from "@/lib/supabase";

export async function getClinics() {
  const { data, error } = await supabase
    .from("clinics")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}
