import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkAiQuota } from "@/lib/security/ai-quota";
import { isStudyMode, isValidGeneratedFlashcards, isValidGeneratedQuiz, type StudyMode } from "@/lib/security/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_TOPIC = 160;
const MAX_SOURCE = 12_000;

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

function extractJson(value: string) {
  const cleaned = value.trim().replace(/^\u0060\u0060\u0060(?:json)?\s*/i, "").replace(/\s*\u0060\u0060\u0060$/, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("Invalid JSON from AI provider");
  return JSON.parse(cleaned.slice(start, end + 1)) as unknown;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 32_000) return fail("La requête est trop volumineuse.", 413);

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return fail("Connecte-toi pour utiliser les outils de révision.", 401);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("La requête est invalide.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("La requête est invalide.", 400);

  if (body.mode === "save-quiz") {
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 200) : "";
    const score = Number(body.score);
    const total = Number(body.total);
    if (!title || !Number.isInteger(total) || total < 1 || total > 30 || !Number.isFinite(score) || score < 0 || score > 100) {
      return fail("Les résultats du quiz sont invalides.", 400);
    }
    const subjectId = typeof body.subjectId === "string" ? body.subjectId : null;
    const { error } = await supabase.from("quiz_results").insert({
      user_id: user.id,
      subject_id: subjectId,
      quiz_title: title,
      score,
      total_questions: total,
    });
    if (error) return fail("Impossible d’enregistrer ton résultat.", 500);
    return NextResponse.json({ saved: true });
  }

  const mode = body.mode;
  if (!isStudyMode(mode)) return fail("Outil non reconnu.", 400);
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const level = typeof body.level === "string" ? body.level.trim().slice(0, 80) : "Non précisé";
  const source = typeof body.source === "string" ? body.source.trim().slice(0, MAX_SOURCE) : "";
  const subjectId = typeof body.subjectId === "string" ? body.subjectId : null;

  if (subjectId && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(subjectId)) return fail("Identifiant de matière invalide.", 400);
  if (!topic || topic.length > MAX_TOPIC) return fail(`Le sujet doit contenir entre 1 et ${MAX_TOPIC} caractères.`, 400);
  if (subjectId) {
    const { data: subject } = await supabase.from("subjects").select("id").eq("id", subjectId).eq("user_id", user.id).maybeSingle();
    if (!subject) return fail("Cette matière est introuvable.", 404);
  }

  const apiKey = process.env.AI_PROVIDER_API_KEY;
  if (!apiKey) return fail("Le service IA n’est pas configuré. Ajoute AI_PROVIDER_API_KEY dans les variables du serveur.", 503);

  const quota = await checkAiQuota(user.id);
  if (quota === "limited") return NextResponse.json({ error: "Tu as atteint la limite temporaire de demandes IA. Réessaie dans une minute." }, { status: 429, headers: { "Retry-After": "60" } });
  if (quota === "unavailable") return fail("La vérification de sécurité est indisponible. Réessaie plus tard.", 503);

  const prompts: Record<StudyMode, string> = {
    sheet: `Crée une fiche de révision claire, structurée et exacte sur le sujet demandé pour le niveau indiqué. Utilise des titres, définitions, points essentiels, exemples et un mini-récapitulatif. Réponds en français en texte Markdown. N'invente pas de programme officiel. Si un cours source est fourni, base-toi dessus et signale les éventuelles limites. Sujet : ${topic}. Niveau : ${level}. Cours fourni : ${source || "Aucun"}`,
    exercise: `Résous et corrige l’exercice fourni en français et au niveau indiqué. Présente ce que l’on cherche, les notions utiles, le raisonnement détaillé étape par étape, la réponse finale et une vérification. Si l’énoncé est absent ou incomplet, demande les informations manquantes au lieu d’inventer. Sujet : ${topic}. Niveau : ${level}. Énoncé / données : ${source || "Aucun énoncé fourni"}`,
    quiz: `Crée exactement 8 questions à choix multiples sur le sujet. Réponds UNIQUEMENT avec un objet JSON valide de la forme {"title":"...","questions":[{"question":"...","options":["...","...","...","..."],"answer":0,"explanation":"..."}]}. answer est l'index de la bonne réponse entre 0 et 3. Chaque question a exactement 4 options et une seule bonne réponse. Niveau : ${level}. Sujet : ${topic}. Cours fourni : ${source || "Aucun"}. N'ajoute aucun texte autour du JSON.`,
    exam: `Prépare un examen blanc de 20 questions à choix multiples couvrant plusieurs notions du sujet, avec difficulté progressive. Réponds UNIQUEMENT avec un objet JSON valide de la forme {"title":"...","questions":[{"question":"...","options":["...","...","...","..."],"answer":0,"explanation":"..."}]}. answer est l’index de la bonne réponse entre 0 et 3. Chaque question a exactement 4 options et une seule bonne réponse. Niveau : ${level}. Sujet : ${topic}. Cours fourni : ${source || "Aucun"}. N’ajoute aucun texte autour du JSON.`,
    flashcards: `Crée 10 cartes de mémorisation utiles sur ce sujet. Réponds UNIQUEMENT avec un objet JSON valide de la forme {"title":"...","cards":[{"front":"Question ou notion","back":"Réponse courte et exacte"}]}. Niveau : ${level}. Sujet : ${topic}. Cours fourni : ${source || "Aucun"}. N'ajoute aucun texte autour du JSON.`,
  };

  const endpoint = (process.env.AI_API_URL || "https://api.openai.com/v1/chat/completions").replace(/\/$/, "");
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: mode === "sheet" ? 1800 : mode === "exercise" ? 3000 : mode === "exam" ? 4500 : 2200,
        messages: [
          { role: "system", content: "Tu es un enseignant expert, rigoureux et bienveillant. Ne fabrique pas de faits. Le contenu doit être adapté à un élève." },
          { role: "user", content: prompts[mode] },
        ],
      }),
      signal: AbortSignal.timeout(25_000),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("Study tool provider status", response.status);
      return fail("Le service IA ne répond pas pour le moment. Réessaie plus tard.", 502);
    }
    const result = await response.json();
    const generated = result?.choices?.[0]?.message?.content;
    if (typeof generated !== "string" || !generated.trim()) return fail("La génération n’a pas renvoyé de contenu.", 502);

    if (mode === "sheet" || mode === "exercise") {
      const title = (mode === "exercise" ? "Correction — " : "") + topic.slice(0, 200);
      const { data: saved, error } = await supabase.from("revision_sheets").insert({
        user_id: user.id, subject_id: subjectId, title, content: generated.trim().slice(0, 30_000),
      }).select("id").single();
      if (error || !saved) return fail("La fiche a été créée mais n’a pas pu être sauvegardée.", 500);
      return NextResponse.json({ title, content: generated.trim(), savedId: saved.id });
    }

    const parsed = extractJson(generated) as Record<string, unknown>;
    if (mode === "quiz" || mode === "exam") {
      const expectedQuestions = mode === "exam" ? 20 : 8;
      if (!isValidGeneratedQuiz(parsed, expectedQuestions)) return fail("Le quiz généré est incomplet. Essaie une nouvelle fois.", 502);
      return NextResponse.json({ title: typeof parsed.title === "string" ? parsed.title : topic, questions: parsed.questions, subjectId });
    }

    if (!isValidGeneratedFlashcards(parsed)) return fail("Les flashcards générées sont incomplètes. Essaie une nouvelle fois.", 502);
    const cards = parsed.cards;
    const title = typeof parsed.title === "string" ? parsed.title : topic;
    const { data: saved, error: saveError } = await supabase.from("revision_sheets").insert({
      user_id: user.id,
      subject_id: subjectId,
      title: ("Flashcards — " + title).slice(0, 200),
      content: JSON.stringify({ kind: "flashcards", cards }),
    }).select("id").single();
    if (saveError || !saved) return fail("Les cartes ont été créées mais n’ont pas pu être sauvegardées.", 500);
    return NextResponse.json({ title, cards, savedId: saved.id });
  } catch (error) {
    console.error("Study tool generation failed", error instanceof Error ? error.message : "unknown error");
    return fail("Impossible de générer le contenu. Vérifie ta connexion puis réessaie.", 502);
  }
}
