import Link from "next/link";
import { ArrowRight, BookOpenCheck, BrainCircuit, GraduationCap, Sparkles } from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Comprendre avec l'IA",
    description: "Pose tes questions et avance avec des explications adaptées à ton niveau.",
  },
  {
    icon: BookOpenCheck,
    title: "Réviser efficacement",
    description: "Retrouve au même endroit tes cours, fiches et entraînements.",
  },
  {
    icon: GraduationCap,
    title: "Préparer tes examens",
    description: "Entraîne-toi progressivement et identifie les notions à retravailler.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="Examatiere, accueil">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-blue-200">
            <GraduationCap size={22} />
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-950">Examatiere</span>
        </Link>
        <span className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 sm:inline-flex">
          Ton espace pour apprendre
        </span>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-28 lg:pt-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-brand-700">
            <Sparkles size={16} />
            Apprendre à ton rythme
          </div>
          <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Comprends mieux.
            <span className="block text-brand-600">Réussis ensemble.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Examatiere rassemble des outils pour apprendre, réviser et préparer tes examens,
            avec un accompagnement intelligent pensé pour les élèves.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#fonctionnalites"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-brand-700"
            >
              Découvrir la plateforme <ArrowRight size={18} />
            </Link>
            <span className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-600">
              Gratuit pour commencer
            </span>
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-400">
            Les fonctionnalités seront ajoutées progressivement. Les services externes pourront
            être soumis à des quotas d'utilisation.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-8 top-8 h-40 w-40 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="absolute -bottom-8 -right-4 h-48 w-48 rounded-full bg-indigo-200/50 blur-3xl" />
          <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xl shadow-slate-200/70 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Ton espace d'apprentissage</p>
                <p className="mt-1 text-xs text-slate-400">Un aperçu de ce qui arrive</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                En préparation
              </span>
            </div>
            <div className="mt-6 rounded-2xl bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-brand-700">
                  <BrainCircuit size={22} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Assistant pédagogique</p>
                  <p className="text-xs text-slate-500">Des explications étape par étape</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-brand-600 px-4 py-3 text-sm text-white">
                  Peux-tu m'expliquer cette notion ?
                </div>
                <div className="max-w-[90%] rounded-2xl rounded-tl-md border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-600">
                  Bien sûr ! Nous avancerons progressivement, avec des exemples simples et
                  adaptés à ton niveau.
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-100 p-4">
                <BookOpenCheck className="text-brand-600" size={20} />
                <p className="mt-3 text-sm font-semibold text-slate-800">Fiches de révision</p>
                <p className="mt-1 text-xs text-slate-400">Bientôt disponibles</p>
              </div>
              <div className="rounded-2xl border border-slate-100 p-4">
                <GraduationCap className="text-brand-600" size={20} />
                <p className="mt-3 text-sm font-semibold text-slate-800">Quiz et examens</p>
                <p className="mt-1 text-xs text-slate-400">Bientôt disponibles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Les bases</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Tout pour progresser, au même endroit.
            </h2>
            <p className="mt-4 leading-7 text-slate-500">
              Une plateforme qui évoluera avec tes besoins et ton parcours scolaire.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-brand-600">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 leading-7 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 px-6 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Examatiere. Projet en développement.
      </footer>
    </main>
  );
}
