import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CalendarCheck, CheckCircle2, Clock3, Flag, GraduationCap, Plus, Target, TrendingUp } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { addLearningGoal, addLearningSubject, addStudySession, deleteLearningGoal, toggleLearningGoal, updateLearningProfile } from "./actions";

export const metadata: Metadata = {
  title: "Ma progression",
  description: "Personnalise ton profil scolaire, organise tes objectifs et suis tes révisions.",
};

const levels = ["Primaire", "6e", "5e", "4e", "3e", "Seconde", "Première", "Terminale", "Études supérieures", "Autre"];

type Search = Promise<{ saved?: string; error?: string }>;

export default async function ProgressPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const [{ data: profile }, { data: subjects }, { data: goals }, { data: quizzes }, { data: sessions }] = await Promise.all([
    supabase.from("profiles").select("full_name, school_level").eq("id", user!.id).maybeSingle(),
    supabase.from("subjects").select("id, name").order("name"),
    supabase.from("study_goals").select("id, title, target_date, completed, created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("quiz_results").select("id, quiz_title, score, total_questions, completed_at, subject_id").order("completed_at", { ascending: false }).limit(100),
    supabase.from("study_sessions").select("id, duration_minutes, note, studied_at, subject_id").order("studied_at", { ascending: false }).limit(100),
  ]);

  const results = quizzes ?? [];
  const completed = results.length;
  const average = completed ? Math.round(results.reduce((sum, item) => sum + Number(item.score), 0) / completed) : null;
  const totalMinutes = (sessions ?? []).reduce((sum, item) => sum + item.duration_minutes, 0);
  const goalsDone = (goals ?? []).filter((goal) => goal.completed).length;
  const subjectStats = (subjects ?? []).map((subject) => {
    const subjectResults = results.filter((result) => (result as typeof result & { subject_id?: string | null }).subject_id === subject.id);
    const subjectAverage = subjectResults.length ? Math.round(subjectResults.reduce((sum, item) => sum + Number(item.score), 0) / subjectResults.length) : null;
    return { ...subject, count: subjectResults.length, average: subjectAverage };
  });
  const weakest = [...subjectStats].filter((subject) => subject.average !== null).sort((a, b) => a.average! - b.average!)[0];
  const recommendation = weakest
    ? `Tes résultats sont les plus faibles en ${weakest.name} (${weakest.average} % de moyenne). Reprends une fiche de cours puis fais un quiz pour consolider ces notions.`
    : completed
      ? "Continue tes entraînements : plusieurs résultats dans une même matière permettront de dégager tes points forts et les notions à retravailler."
      : "Ajoute tes matières et réalise quelques quiz. Tes résultats permettront ensuite de repérer les notions à renforcer.";

  const savedMessages: Record<string, string> = {
    profile: "Ton profil scolaire a été enregistré.",
    subject: "La matière a été ajoutée.",
    goal: "Ton objectif a été ajouté.",
    session: "Ta séance de révision a été enregistrée.",
  };
  const errorMessages: Record<string, string> = {
    profile: "Impossible d’enregistrer ton profil.",
    subject: "Impossible d’ajouter cette matière. Vérifie qu’elle est bien renseignée.",
    goal: "Impossible d’enregistrer cet objectif.",
    session: "Séance invalide ou impossible à enregistrer.",
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-100"><TrendingUp size={14} /> Parcours personnalisé</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Ma progression</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Définis ton niveau, organise tes matières et tes objectifs. Examatiere t’aide à voir où concentrer tes efforts.</p>
      </header>

      {params.saved && savedMessages[params.saved] && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{savedMessages[params.saved]}</p>}
      {params.error && errorMessages[params.error] && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMessages[params.error]}</p>}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Quiz réalisés", value: String(completed), icon: Target },
          { label: "Moyenne des quiz", value: average === null ? "—" : `${average} %`, icon: TrendingUp },
          { label: "Temps enregistré", value: totalMinutes >= 60 ? `${Math.floor(totalMinutes / 60)} h ${totalMinutes % 60} min` : `${totalMinutes} min`, icon: Clock3 },
          { label: "Objectifs terminés", value: `${goalsDone}/${(goals ?? []).length}`, icon: CheckCircle2 },
        ].map(({ label, value, icon: Icon }) => <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-500">{label}</p><Icon size={18} className="text-blue-600" /></div><p className="mt-3 text-2xl font-black text-slate-950">{value}</p></article>)}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3"><GraduationCap className="text-blue-600" size={21} /><div><h2 className="font-extrabold text-slate-900">Mon profil scolaire</h2><p className="text-xs text-slate-500">Pour adapter les explications et les révisions.</p></div></div>
          <form action={updateLearningProfile} className="mt-5 space-y-4">
            <div><label htmlFor="full_name" className="mb-1.5 block text-xs font-bold text-slate-700">Prénom et nom (facultatif)</label><input id="full_name" name="full_name" maxLength={100} defaultValue={profile?.full_name ?? ""} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100" /></div>
            <div><label htmlFor="school_level" className="mb-1.5 block text-xs font-bold text-slate-700">Niveau scolaire</label><select id="school_level" name="school_level" defaultValue={profile?.school_level ?? ""} className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"><option value="">Choisir mon niveau</option>{levels.map((level) => <option key={level} value={level}>{level}</option>)}</select></div>
            <button className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700">Enregistrer mon profil</button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3"><BookOpen className="text-blue-600" size={21} /><div><h2 className="font-extrabold text-slate-900">Mes matières</h2><p className="text-xs text-slate-500">Construis ton espace de travail personnel.</p></div></div>
          <form action={addLearningSubject} className="mt-5 flex gap-2"><label className="sr-only" htmlFor="subject-name">Nouvelle matière</label><input id="subject-name" name="name" required maxLength={100} placeholder="Ex. : Mathématiques" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400" /><button aria-label="Ajouter la matière" className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-bold text-white"><Plus size={15} /> Ajouter</button></form>
          <div className="mt-4 flex flex-wrap gap-2">{(subjects ?? []).map((subject) => <span key={subject.id} className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800">{subject.name}</span>)}{(subjects ?? []).length === 0 && <p className="text-xs text-slate-400">Aucune matière pour le moment.</p>}</div>
          <p className="mt-4 text-[11px] leading-5 text-slate-400">Les matières sont privées et accessibles uniquement depuis ton compte.</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3"><Flag className="text-amber-600" size={21} /><div><h2 className="font-extrabold text-slate-900">Mes objectifs</h2><p className="text-xs text-slate-500">Découpe ton travail en étapes réalisables.</p></div></div>
          <form action={addLearningGoal} className="mt-5 grid gap-2 sm:grid-cols-[1fr_150px_auto]"><label className="sr-only" htmlFor="goal-title">Nouvel objectif</label><input id="goal-title" name="title" required maxLength={160} placeholder="Ex. : Revoir les équations" className="min-w-0 rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400" /><label className="sr-only" htmlFor="goal-date">Date cible</label><input id="goal-date" name="target_date" type="date" min={new Date().toISOString().slice(0, 10)} className="rounded-xl border border-slate-200 px-2 py-2.5 text-xs text-slate-600" /><button className="rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-bold text-white">Ajouter</button></form>
          <div className="mt-4 space-y-2">{(goals ?? []).map((goal) => <div key={goal.id} className="flex items-center gap-2 rounded-xl border border-slate-100 p-3"><form action={toggleLearningGoal}><input type="hidden" name="id" value={goal.id} /><input type="hidden" name="completed" value={String(!goal.completed)} /><button aria-label={goal.completed ? "Rouvrir l’objectif" : "Terminer l’objectif"} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${goal.completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 text-transparent"}`}><CheckCircle2 size={15} /></button></form><div className="min-w-0 flex-1"><p className={`text-xs font-semibold ${goal.completed ? "text-slate-400 line-through" : "text-slate-800"}`}>{goal.title}</p>{goal.target_date && <p className="mt-1 text-[10px] text-slate-400">Échéance : {new Date(`${goal.target_date}T12:00:00`).toLocaleDateString("fr-FR")}</p>}</div><form action={deleteLearningGoal}><input type="hidden" name="id" value={goal.id} /><button className="px-2 py-1 text-[10px] font-semibold text-slate-400 hover:text-red-600">Supprimer</button></form></div>)}{(goals ?? []).length === 0 && <p className="py-4 text-center text-xs text-slate-400">Ajoute un objectif pour commencer.</p>}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3"><Clock3 className="text-violet-600" size={21} /><div><h2 className="font-extrabold text-slate-900">Enregistrer une séance</h2><p className="text-xs text-slate-500">Ajoute le temps consacré à tes révisions.</p></div></div>
          <form action={addStudySession} className="mt-5 space-y-3">
            <div><label htmlFor="duration_minutes" className="mb-1.5 block text-xs font-bold text-slate-700">Durée (minutes)</label><input id="duration_minutes" name="duration_minutes" type="number" min="1" max="600" required placeholder="30" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400" /></div>
            <div><label htmlFor="session-subject" className="mb-1.5 block text-xs font-bold text-slate-700">Matière (facultatif)</label><select id="session-subject" name="subject_id" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="">Sans matière</option>{(subjects ?? []).map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></div>
            <div><label htmlFor="session-note" className="mb-1.5 block text-xs font-bold text-slate-700">Note (facultatif)</label><input id="session-note" name="note" maxLength={300} placeholder="Ce que j’ai travaillé…" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-400" /></div>
            <button className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700">Enregistrer ma séance</button>
          </form>
        </div>
      </section>

      <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-6">
        <div className="flex items-center gap-2"><Target size={19} className="text-blue-700" /><h2 className="font-extrabold text-slate-900">Conseil pour progresser</h2></div>
        <p className="mt-3 text-sm leading-6 text-slate-700">{recommendation}</p>
        <div className="mt-4 flex flex-wrap gap-2"><Link href="/espace/outils" className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white">Créer un support de révision</Link><Link href="/espace/revisions" className="rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-blue-700">Voir mes résultats</Link></div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2"><CalendarCheck size={19} className="text-emerald-600" /><h2 className="font-extrabold text-slate-900">Dernières séances</h2></div>
        <div className="mt-4 space-y-2">{(sessions ?? []).slice(0, 8).map((session) => <div key={session.id} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2.5"><div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-700">{session.note || subjects?.find((subject) => subject.id === session.subject_id)?.name || "Séance de révision"}</p><p className="mt-1 text-[10px] text-slate-400">{new Date(session.studied_at).toLocaleDateString("fr-FR")}</p></div><span className="shrink-0 text-xs font-bold text-slate-700">{session.duration_minutes} min</span></div>)}{(sessions ?? []).length === 0 && <p className="py-4 text-center text-xs text-slate-400">Tes séances enregistrées apparaîtront ici.</p>}</div>
      </section>
    </div>
  );
}
