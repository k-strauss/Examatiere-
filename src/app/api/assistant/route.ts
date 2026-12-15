import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAiQuota } from "@/lib/security/ai-quota";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_MESSAGE_LENGTH = 8_000;
const MAX_CONTEXT_MESSAGES = 12;
const SYSTEM_PROMPT = `Tu es Examatiere, un assistant pédagogique bienveillant qui aide les élèves à apprendre.
Réponds en français sauf si l'élève demande une autre langue. Adapte les explications au niveau scolaire communiqué, sans inventer le niveau.
Explique étape par étape, donne des exemples simples et vérifie la compréhension lorsque c'est utile.
Pour un exercice, privilégie les indices et le raisonnement avant de donner la solution complète, sauf demande explicite.
Ne prétends pas connaître un programme officiel si la classe, le pays ou le référentiel ne sont pas précisés.
N'invente jamais de sources, de notes, de résultats ou de faits. Signale clairement les incertitudes.
Reste adapté à un public scolaire, respectueux et encourageant. Ne demande pas de données personnelles sensibles.
Si une question concerne une urgence, la santé, la sécurité ou un danger immédiat, encourage à contacter un adulte de confiance ou un service compétent.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) return jsonError("La requête est trop volumineuse.", 413);

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return jsonError("Connecte-toi pour utiliser l’assistant.", 401);

  let payload: { message?: unknown; conversationId?: unknown };
  try {
    payload = await request.json();
  } catch {
    return jsonError("La requête est invalide.", 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return jsonError("La requête est invalide.", 400);

  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const conversationId = typeof payload.conversationId === "string" ? payload.conversationId : null;
  if (conversationId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(conversationId)) return jsonError("Identifiant de conversation invalide.", 400);
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return jsonError(`Ton message doit contenir entre 1 et ${MAX_MESSAGE_LENGTH} caractères.`, 400);
  }

  const apiKey = process.env.AI_PROVIDER_API_KEY;
  if (!apiKey) return jsonError("L’assistant IA n’est pas encore configuré. Ajoute la clé du fournisseur IA dans les variables d’environnement du serveur.", 503);

  const quota = await checkAiQuota(user.id);
  if (quota === "limited") return NextResponse.json({ error: "Tu as atteint la limite temporaire de demandes IA. Réessaie dans une minute." }, { status: 429, headers: { "Retry-After": "60" } });
  if (quota === "unavailable") return jsonError("La vérification de sécurité est indisponible. Réessaie plus tard.", 503);

  let activeConversationId = conversationId;
  if (activeConversationId) {
    const { data: conversation, error } = await supabase
      .from("conversations")
      .select("id")
      .eq("id", activeConversationId)
      .eq("user_id", user.id)
      .maybeSingle();
    if (error || !conversation) return jsonError("Cette conversation est introuvable.", 404);
  } else {
    const title = message.slice(0, 72).replace(/\s+/g, " ");
    const { data: conversation, error } = await supabase
      .from("conversations")
      .insert({ user_id: user.id, title: title || "Nouvelle conversation" })
      .select("id")
      .single();
    if (error || !conversation) return jsonError("Impossible de créer la conversation.", 500);
    activeConversationId = conversation.id;
  }

  if (!activeConversationId) return jsonError("Impossible de préparer la conversation.", 500);

  const { data: previousMessages, error: historyError } = await supabase
    .from("messages")
    .select("role, content")
    .eq("conversation_id", activeConversationId)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(MAX_CONTEXT_MESSAGES);

  if (historyError) return jsonError("Impossible de charger l’historique de la conversation.", 500);

  const { error: saveUserError } = await supabase.from("messages").insert({
    conversation_id: activeConversationId,
    user_id: user.id,
    role: "user",
    content: message,
  });
  if (saveUserError) return jsonError("Ton message n’a pas pu être enregistré.", 500);

  const history: ChatMessage[] = [...(previousMessages ?? []).reverse(), { role: "user", content: message }]
    .filter((item): item is ChatMessage => (item.role === "user" || item.role === "assistant") && typeof item.content === "string");

  const { data: learningProfile } = await supabase
    .from("profiles")
    .select("school_level")
    .eq("id", user.id)
    .maybeSingle();
  const allowedLevels = ["Primaire", "6e", "5e", "4e", "3e", "Seconde", "Première", "Terminale", "Études supérieures", "Autre"];
  const safeSchoolLevel = allowedLevels.includes(learningProfile?.school_level ?? "") ? learningProfile?.school_level : null;
  const personalizedSystemPrompt = safeSchoolLevel
    ? SYSTEM_PROMPT + "\nNiveau scolaire indiqué par l’élève : " + safeSchoolLevel + ". Adapte le vocabulaire, les exemples et la profondeur des explications à ce niveau, sans présumer du pays ou du programme officiel."
    : SYSTEM_PROMPT;

  const endpoint = (process.env.AI_API_URL || "https://api.openai.com/v1/chat/completions").replace(/\/$/, "");
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  try {
    const providerResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 1_200,
        messages: [{ role: "system", content: personalizedSystemPrompt }, ...history],
      }),
      signal: AbortSignal.timeout(25_000),
      cache: "no-store",
    });

    if (!providerResponse.ok) {
      console.error("AI provider returned status", providerResponse.status);
      return jsonError("Le service IA ne répond pas pour le moment. Réessaie dans quelques instants.", 502);
    }

    const result = await providerResponse.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
      return jsonError("L’assistant n’a pas renvoyé de réponse exploitable.", 502);
    }

    const { error: saveAssistantError } = await supabase.from("messages").insert({
      conversation_id: activeConversationId,
      user_id: user.id,
      role: "assistant",
      content: answer.trim().slice(0, 30_000),
    });
    if (saveAssistantError) return jsonError("La réponse a été générée mais n’a pas pu être enregistrée.", 500);

    await supabase.from("conversations").update({ updated_at: new Date().toISOString() })
      .eq("id", activeConversationId).eq("user_id", user.id);

    return NextResponse.json({
      conversationId: activeConversationId,
      answer: answer.trim(),
    });
  } catch (error) {
    console.error("AI request failed", error instanceof Error ? error.message : "unknown error");
    return jsonError("Impossible de contacter l’assistant. Vérifie ta connexion puis réessaie.", 502);
  }
}
