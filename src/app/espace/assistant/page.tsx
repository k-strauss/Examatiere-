import type { Metadata } from "next";
import { ChatInterface } from "@/components/assistant/chat-interface";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Assistant pédagogique",
  description: "Pose tes questions et apprends avec l’assistant pédagogique Examatiere.",
};

export default async function AssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ conversation?: string }>;
}) {
  const { conversation: requestedId } = await searchParams;
  const supabase = await createClient();

  const { data: conversations } = await supabase
    .from("conversations")
    .select("id, title, updated_at")
    .order("updated_at", { ascending: false })
    .limit(30);

  const conversationIds = new Set((conversations ?? []).map((item) => item.id));
  const activeId = requestedId && conversationIds.has(requestedId) ? requestedId : null;

  let initialMessages: { id: string; role: "user" | "assistant"; content: string }[] = [];
  if (activeId) {
    const { data } = await supabase
      .from("messages")
      .select("id, role, content")
      .eq("conversation_id", activeId)
      .order("created_at", { ascending: true })
      .limit(100);
    initialMessages = (data ?? []).filter((item): item is typeof item & { role: "user" | "assistant" } =>
      item.role === "user" || item.role === "assistant");
  }

  return (
    <ChatInterface
      initialConversations={conversations ?? []}
      initialMessages={initialMessages}
      initialConversationId={activeId}
    />
  );
}
