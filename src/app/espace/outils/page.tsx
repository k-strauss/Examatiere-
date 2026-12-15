import type { Metadata } from "next";
import { StudyTools } from "@/components/study/study-tools";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Outils de révision",
  description: "Crée des fiches de révision, des quiz et des flashcards avec Examatiere.",
};

export default async function StudyToolsPage() {
  const supabase = await createClient();
  const [{ data: subjects }, { data: profile }] = await Promise.all([
    supabase.from("subjects").select("id, name").order("name"),
    supabase.from("profiles").select("school_level").maybeSingle(),
  ]);
  return <StudyTools subjects={subjects ?? []} initialLevel={profile?.school_level ?? ""} />;
}
