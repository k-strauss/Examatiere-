import { createClient } from "@/lib/supabase/server";

export async function checkAiQuota(userId: string): Promise<"allowed" | "limited" | "unavailable"> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("consume_ai_quota", {
    p_user_id: userId,
    p_minute_limit: 8,
    p_day_limit: 100,
  });
  if (error) {
    console.error("AI quota check failed", error.code);
    return "unavailable";
  }
  return data === true ? "allowed" : "limited";
}
