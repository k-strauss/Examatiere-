import { createClient } from "@/lib/supabase/server";

export async function checkAiQuota(userId: string): Promise<"allowed" | "limited" | "unavailable"> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("consume_ai_quota", {
    p_user_id: userId,
  });
  if (error) {
    console.error("AI quota check failed", error.code);
    return "unavailable";
  }
  return data === true ? "allowed" : "limited";
}
