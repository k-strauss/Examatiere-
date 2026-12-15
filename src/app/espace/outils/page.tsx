import type { Metadata } from "next";
import { StudyTools } from "@/components/study/study-tools";

export const metadata: Metadata = {
  title: "Outils de révision",
  description: "Crée des fiches de révision, des quiz et des flashcards avec Examatiere.",
};

export default function StudyToolsPage() {
  return <StudyTools />;
}
