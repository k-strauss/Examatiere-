import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Target,
} from "lucide-react";

const shortcuts = [
  { href: "/espace/assistant", title: "Discuter avec l’assistant IA", description: "Pose tes questions et obtiens des explications étape par étape.", icon: MessageCircle, tone: "bg-blue-50 text-blue-700" },
  { href: "/espace/outils", title: "Créer une fiche de révision", description: "Structure les notions importantes d’un cours.", icon: FileText, tone: "bg-violet-50 text-violet-700" },
  { href: "/espace/outils", title: "M’entraîner avec un quiz", description: "Vérifie ce que tu as compris.", icon: Target, tone: "bg-emerald-50 text-emerald-700" },
  { href: "/espace/cours", title: "Retrouver mes cours", description: "Centralise tes matières et tes ressources.", icon: BookOpen, tone: "bg-amber-50 text-amber-700" },
  { href: "/espace/progression", title: "Suivre ma progression", description: "Personnalise ton profil et tes objectifs.", icon: GraduationCap, tone: "bg-indigo-50 text-indigo-700" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-100 sm:p-9">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-100">
              <Sparkles size={14} /> Ton espace d’apprentissage
            </span>
            <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">Bienvenue sur ton espace.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Organise tes cours, prépare tes révisions et avance à ton rythme. Tes outils sont regroupés ici.
            </p>
          </div>
          <Link href="/espace/assistant" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
            Ouvrir l’assistant <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section aria-label="Résumé de l'espace" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Mes matières", value: "—", hint: "À personnaliser", icon: BookOpen },
          { label: "Fiches créées", value: "—", hint: "Aucune donnée enregistrée", icon: FileText },
          { label: "Quiz réalisés", value: "—", hint: "Aucune donnée enregistrée", icon: Target },
          { label: "Temps de révision", value: "—", hint: "Suivi bientôt disponible", icon: Clock3 },
        ].map(({ label, value, hint, icon: Icon }) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500"><Icon size={18} /></span>
            </div>
            <p className="mt-4 text-3xl font-black tracking-tight text-slate-900">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{hint}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">Accès rapides</h2>
              <p className="mt-1 text-sm text-slate-500">Choisis ce que tu souhaites faire.</p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">Espace de départ</span>
          </div>
          <div className="mt-5 space-y-3">
            {shortcuts.map(({ href, title, description, icon: Icon, tone }) => (
              <Link key={title} href={href} className="group flex items-center gap-4 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/40">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={20} /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-800">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-500">{description}</span></span>
                <ArrowRight size={17} className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600"><CalendarDays size={20} /></span>
            <div><h2 className="text-lg font-extrabold tracking-tight text-slate-900">Mon organisation</h2><p className="text-xs text-slate-500">Ton suivi personnel</p></div>
          </div>
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
            <CheckCircle2 size={26} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-bold text-slate-700">Ton planning apparaîtra ici</p>
            <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-slate-400">Tu pourras bientôt organiser tes séances et suivre tes objectifs.</p>
            <Link href="/espace/planning" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-800">Voir le planning <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <GraduationCap className="mt-0.5 shrink-0 text-blue-700" size={22} />
          <div><h2 className="text-sm font-extrabold text-slate-900">Tes outils de révision sont prêts à être configurés</h2><p className="mt-1 text-sm leading-6 text-slate-600">Tu peux retrouver l’assistant pédagogique, générer des fiches de révision sauvegardées, créer des quiz corrigés et préparer des flashcards. Les réponses et générations IA nécessitent une clé fournisseur configurée côté serveur.</p></div>
        </div>
      </section>
    </div>
  );
}
