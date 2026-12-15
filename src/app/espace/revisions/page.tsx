import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CheckCircle2, FileText, Layers3, Target } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Mes révisions",
  description: "Retrouve tes fiches et tes supports de mémorisation Examatiere.",
};

type FlashcardPayload = { kind: "flashcards"; cards: { front: string; back: string }[] };

export default async function RevisionsPage() {
  const supabase = await createClient();
  const [{ data: sheets }, { data: results }] = await Promise.all([
    supabase.from("revision_sheets").select("id, title, content, created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("quiz_results").select("id, quiz_title, score, total_questions, completed_at").order("completed_at", { ascending: false }).limit(20),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <Link href="/espace/outils" className="text-xs font-bold text-blue-700 hover:text-blue-800">← Retour aux outils de révision</Link>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Mes révisions</h1>
        <p className="mt-2 text-sm text-slate-500">Retrouve les fiches et flashcards sauvegardées ainsi que tes derniers résultats.</p>
      </header>

      <section>
        <div className="mb-4 flex items-center gap-2"><FileText size={19} className="text-blue-600" /><h2 className="text-lg font-extrabold text-slate-900">Fiches et flashcards</h2></div>
        <div className="space-y-3">
          {(sheets ?? []).map((sheet) => {
            let flashcards: FlashcardPayload | null = null;
            try {
              const parsed = JSON.parse(sheet.content) as Partial<FlashcardPayload>;
              if (parsed.kind === "flashcards" && Array.isArray(parsed.cards)) flashcards = parsed as FlashcardPayload;
            } catch { /* Contenu de fiche texte classique. */ }
            return (
              <article key={sheet.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${flashcards ? "bg-violet-50 text-violet-700" : "bg-blue-50 text-blue-700"}`}>{flashcards ? <Layers3 size={19} /> : <FileText size={19} />}</span>
                  <div className="min-w-0 flex-1"><h3 className="font-bold text-slate-900">{sheet.title}</h3><p className="mt-1 text-[11px] text-slate-400">{flashcards ? `${flashcards.cards.length} cartes de mémorisation` : "Fiche de révision"} · {new Date(sheet.created_at).toLocaleDateString("fr-FR")}</p></div>
                </div>
                {flashcards ? <div className="mt-4 grid gap-2 sm:grid-cols-2">{flashcards.cards.slice(0, 6).map((card, index) => <div key={index} className="rounded-xl bg-violet-50/70 p-3"><p className="text-xs font-bold text-violet-800">{card.front}</p><p className="mt-1 text-xs leading-5 text-slate-600">{card.back}</p></div>)}</div> : <details className="mt-4"><summary className="cursor-pointer text-xs font-bold text-blue-700">Afficher la fiche</summary><div className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{sheet.content}</div></details>}
              </article>
            );
          })}
          {(sheets ?? []).length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><BookOpen size={25} className="mx-auto text-slate-300" /><p className="mt-3 text-sm font-bold text-slate-700">Aucun support pour le moment</p><p className="mt-1 text-xs text-slate-500">Tes prochaines fiches et flashcards apparaîtront ici.</p><Link href="/espace/outils" className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white">Créer un support</Link></div>}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2"><Target size={19} className="text-emerald-600" /><h2 className="text-lg font-extrabold text-slate-900">Résultats de quiz</h2></div>
        <div className="space-y-2">
          {(results ?? []).map((result) => <article key={result.id} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><CheckCircle2 size={18} /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-slate-800">{result.quiz_title}</p><p className="mt-1 text-[11px] text-slate-400">{result.total_questions} questions · {new Date(result.completed_at).toLocaleDateString("fr-FR")}</p></div><span className="text-lg font-black tabular-nums text-slate-900">{Math.round(Number(result.score))}%</span></article>)}
          {(results ?? []).length === 0 && <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-500">Tes résultats de quiz apparaîtront ici après ton premier entraînement.</p>}
        </div>
      </section>
    </div>
  );
}
