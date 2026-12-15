"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, FileText, Layers3, LoaderCircle, RotateCcw, Sparkles, Target } from "lucide-react";

type Tool = "sheet" | "exercise" | "quiz" | "exam" | "flashcards";
type Question = { question: string; options: string[]; answer: number; explanation: string };
type Card = { front: string; back: string };
type QuizData = { title: string; questions: Question[]; subjectId: string | null };
type FlashcardData = { title: string; cards: Card[] };
type Subject = { id: string; name: string };

const tools: { id: Tool; title: string; description: string; icon: typeof FileText }[] = [
  { id: "sheet", title: "Fiche de révision", description: "Transforme un sujet ou un cours en fiche structurée.", icon: FileText },
  { id: "exercise", title: "Corriger un exercice", description: "Obtiens une correction expliquée étape par étape.", icon: BookOpen },
  { id: "quiz", title: "Quiz interactif", description: "Teste tes connaissances avec 8 questions corrigées.", icon: Target },
  { id: "exam", title: "Examen blanc", description: "Entraîne-toi sur 20 questions à difficulté progressive.", icon: ClipboardList },
  { id: "flashcards", title: "Flashcards", description: "Mémorise les notions avec des cartes question-réponse.", icon: Layers3 },
];

export function StudyTools({ subjects, initialLevel }: { subjects: Subject[]; initialLevel: string }) {
  const [tool, setTool] = useState<Tool>("sheet");
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState(initialLevel);
  const [source, setSource] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sheet, setSheet] = useState<{ title: string; content: string } | null>(null);
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [flashcards, setFlashcards] = useState<FlashcardData | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [savedResult, setSavedResult] = useState(false);

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!topic.trim() || loading) return;
    setLoading(true);
    setError("");
    setSheet(null);
    setQuiz(null);
    setFlashcards(null);
    setAnswers([]);
    setSubmitted(false);
    setSavedResult(false);
    try {
      const response = await fetch("/api/study-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: tool, topic, level, source, subjectId: subjectId || null }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "La génération a échoué.");
      if (tool === "sheet" || tool === "exercise") setSheet({ title: result.title, content: result.content });
      if (tool === "quiz" || tool === "exam") setQuiz(result as QuizData);
      if (tool === "flashcards") { setFlashcards(result as FlashcardData); setCardIndex(0); setShowBack(false); }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  async function finishQuiz() {
    if (!quiz || submitted) return;
    setSubmitted(true);
    const correct = quiz.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
    const score = Math.round((correct / quiz.questions.length) * 100);
    try {
      const response = await fetch("/api/study-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "save-quiz", title: quiz.title, score, total: quiz.questions.length, subjectId: quiz.subjectId }),
      });
      if (response.ok) setSavedResult(true);
      else {
        const result = await response.json();
        setError(result.error || "Le résultat n’a pas pu être enregistré.");
      }
    } catch {
      setError("Le résultat n’a pas pu être enregistré. Tu peux tout de même consulter ta correction.");
    }
  }

  const correctCount = quiz?.questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0) ?? 0;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-100"><Sparkles size={14} /> Boîte à outils intelligente</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Révise plus efficacement.</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Crée des supports adaptés à ton sujet et à ton niveau, puis entraîne-toi à ton rythme.</p>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {tools.map(({ id, title, description, icon: Icon }) => (
          <button key={id} type="button" onClick={() => { setTool(id); setError(""); setSheet(null); setQuiz(null); setFlashcards(null); }}
            aria-pressed={tool === id}
            className={`rounded-2xl border p-5 text-left transition ${tool === id ? "border-blue-300 bg-blue-50 ring-2 ring-blue-100" : "border-slate-200 bg-white hover:border-slate-300"}`}>
            <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tool === id ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}><Icon size={20} /></span>
            <span className="mt-4 block text-sm font-extrabold text-slate-900">{title}</span>
            <span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span>
          </button>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <form onSubmit={generate} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div><h2 className="text-lg font-extrabold text-slate-900">Préparer mon support</h2><p className="mt-1 text-xs leading-5 text-slate-500">Précise le sujet pour obtenir un contenu plus pertinent.</p></div>
          <div><label htmlFor="study-topic" className="mb-1.5 block text-xs font-bold text-slate-700">Sujet à travailler</label><input id="study-topic" required maxLength={160} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Ex. : Les fractions, la photosynthèse…" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></div>
          <div><label htmlFor="study-subject" className="mb-1.5 block text-xs font-bold text-slate-700">Matière (facultatif)</label><select id="study-subject" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-400"><option value="">Choisir une matière</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></div>
          <div><label htmlFor="study-level" className="mb-1.5 block text-xs font-bold text-slate-700">Mon niveau (facultatif)</label><input id="study-level" maxLength={80} value={level} onChange={(e) => setLevel(e.target.value)} placeholder="Ex. : 3e, Terminale, Première année…" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></div>
          <div><label htmlFor="study-source" className="mb-1.5 block text-xs font-bold text-slate-700">Mon cours ou mes notes (facultatif)</label><textarea id="study-source" rows={5} maxLength={12000} value={source} onChange={(e) => setSource(e.target.value)} placeholder={tool === "exercise" ? "Colle ici l’énoncé complet de ton exercice…" : "Colle ici tes notes pour personnaliser le support…"} className="w-full resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /><p className="mt-1 text-right text-[10px] text-slate-400">{source.length}/12000 caractères</p></div>
          <button type="submit" disabled={!topic.trim() || loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300">{loading ? <><LoaderCircle size={17} className="animate-spin" /> Création en cours…</> : <><Sparkles size={17} /> Générer avec l’IA</>}</button>
          <p className="text-[10px] leading-5 text-slate-400">Le contenu généré peut contenir des erreurs. Vérifie les notions importantes avec ton cours.</p>
        </form>

        <div className="min-h-[420px] rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          {error && <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          {!sheet && !quiz && !flashcards && !loading && <div className="flex min-h-[370px] flex-col items-center justify-center text-center"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><BookOpen size={26} /></span><h2 className="mt-4 text-lg font-extrabold text-slate-900">Ton espace de révision</h2><p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Choisis un outil, indique un sujet et lance la génération. Ton contenu apparaîtra ici.</p></div>}
          {loading && <div className="flex min-h-[370px] flex-col items-center justify-center text-center"><LoaderCircle size={30} className="animate-spin text-blue-600" /><p className="mt-4 text-sm font-bold text-slate-700">Préparation de ton support…</p><p className="mt-1 text-xs text-slate-400">Cela peut prendre quelques secondes.</p></div>}

          {sheet && <article><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700"><CheckCircle2 size={16} /> Fiche sauvegardée</div><h2 className="mt-3 text-2xl font-black text-slate-900">{sheet.title}</h2><div className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-700">{sheet.content}</div></article>}

          {quiz && <div className="space-y-5"><div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">{tool === "exam" ? "Examen blanc" : "Quiz interactif"}</p><h2 className="mt-1 text-xl font-black text-slate-900">{quiz.title}</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{quiz.questions.length} questions</span></div>
            {quiz.questions.map((question, index) => <fieldset key={index} className="rounded-xl border border-slate-200 p-4"><legend className="px-1 text-sm font-bold text-slate-800">{index + 1}. {question.question}</legend><div className="mt-2 space-y-2">{question.options.map((option, optionIndex) => <label key={optionIndex} className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition ${submitted && optionIndex === question.answer ? "border-emerald-300 bg-emerald-50" : submitted && answers[index] === optionIndex ? "border-red-300 bg-red-50" : answers[index] === optionIndex ? "border-blue-300 bg-blue-50" : "border-slate-100 hover:bg-slate-50"}`}><input type="radio" name={`question-${index}`} disabled={submitted} checked={answers[index] === optionIndex} onChange={() => setAnswers((current) => { const next = [...current]; next[index] = optionIndex; return next; })} className="mt-0.5 accent-blue-600" /><span>{option}</span></label>)}</div>{submitted && <p className="mt-3 text-xs leading-5 text-slate-600"><strong>Explication :</strong> {question.explanation}</p>}</fieldset>)}
            {!submitted ? <button type="button" disabled={quiz.questions.some((_, index) => answers[index] === undefined)} onClick={finishQuiz} className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:bg-slate-300">Valider mes réponses</button> : <div className="rounded-xl bg-blue-50 p-5 text-center"><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Ton résultat</p><p className="mt-1 text-3xl font-black text-slate-900">{correctCount}/{quiz.questions.length}</p><p className="mt-1 text-sm text-slate-600">{Math.round(correctCount / quiz.questions.length * 100)} % de bonnes réponses</p><p className="mt-2 text-xs text-slate-500">{savedResult ? "Résultat enregistré dans ton compte." : "Correction affichée. L’enregistrement du résultat n’a pas été confirmé."}</p><button type="button" onClick={() => { setQuiz(null); setSubmitted(false); setAnswers([]); }} className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-700"><RotateCcw size={14} /> Créer un autre quiz</button></div>}</div>}

          {flashcards && <div><p className="text-[10px] font-bold uppercase tracking-wider text-violet-700">Cartes de mémorisation</p><h2 className="mt-1 text-xl font-black text-slate-900">{flashcards.title}</h2><p className="mt-1 text-xs text-slate-500">Carte {cardIndex + 1} sur {flashcards.cards.length} · Cartes sauvegardées dans ton espace · Clique sur la carte pour la retourner.</p><button type="button" onClick={() => setShowBack((value) => !value)} className="mt-6 flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border border-violet-100 bg-violet-50 p-8 text-center transition hover:bg-violet-100"><span className="text-[10px] font-bold uppercase tracking-widest text-violet-600">{showBack ? "Réponse" : "Question"}</span><span className="mt-4 text-lg font-bold leading-8 text-slate-900">{showBack ? flashcards.cards[cardIndex].back : flashcards.cards[cardIndex].front}</span><span className="mt-6 text-xs text-violet-600">Appuie pour retourner</span></button><div className="mt-4 flex items-center justify-between"><button type="button" disabled={cardIndex === 0} onClick={() => { setCardIndex((i) => i - 1); setShowBack(false); }} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 disabled:opacity-30"><ChevronLeft size={15} /> Précédente</button><button type="button" disabled={cardIndex === flashcards.cards.length - 1} onClick={() => { setCardIndex((i) => i + 1); setShowBack(false); }} className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-30">Suivante <ChevronRight size={15} /></button></div></div>}
        </div>
      </section>
      <section className="grid gap-3 sm:grid-cols-3"><div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"><FileText size={19} className="text-blue-600" /><span className="text-xs font-semibold text-slate-600">Fiches sauvegardées</span></div><div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"><ClipboardList size={19} className="text-emerald-600" /><span className="text-xs font-semibold text-slate-600">Résultats de quiz enregistrés</span></div><div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"><Layers3 size={19} className="text-violet-600" /><span className="text-xs font-semibold text-slate-600">Flashcards pour mémoriser</span></div></section>
    </div>
  );
}
