import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  GraduationCap,
  Layers3,
  MessageCircle,
  Sparkles,
  Target,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    number: "01",
    title: "Un assistant qui explique",
    description:
      "Pose tes questions, demande des exemples et avance étape par étape, à ton rythme.",
  },
  {
    icon: Layers3,
    number: "02",
    title: "Des révisions mieux organisées",
    description:
      "Retrouve tes fiches, tes exercices et tes ressources dans un seul espace clair.",
  },
  {
    icon: Target,
    number: "03",
    title: "Un entraînement ciblé",
    description:
      "Entraîne-toi avec des quiz et des examens blancs pour savoir où concentrer tes efforts.",
  },
];

const subjects = ["Mathématiques", "Français", "Histoire-géo", "Sciences"];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3" aria-label="Examatiere, accueil">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-blue-200/70 transition-transform group-hover:-rotate-3">
            <GraduationCap size={24} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-extrabold tracking-tight">examatiere<span className="text-brand-600">.</span></span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex" aria-label="Navigation principale">
          <Link className="transition hover:text-brand-600" href="#fonctionnalites">Fonctionnalités</Link>
          <Link className="transition hover:text-brand-600" href="#methode">Notre approche</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/connexion" className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-brand-700 sm:inline-flex">Connexion</Link>
          <Link href="/inscription" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700">
            Créer un compte <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(191,219,254,0.55),transparent_42%),linear-gradient(180deg,#f8fbff_0%,#ffffff_90%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.03fr_0.97fr] lg:px-10 lg:pb-32 lg:pt-24">
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-wide text-brand-700 shadow-sm shadow-blue-100/60">
              <Sparkles size={15} /> APPRENDRE, COMPRENDRE, PROGRESSER
            </div>
            <h1 className="text-[clamp(3.1rem,7vw,5.6rem)] font-black leading-[0.99] tracking-[-0.065em] text-slate-950">
              Le plaisir de
              <span className="block text-brand-600">comprendre.</span>
              Le pouvoir de
              <span className="block">progresser.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Un espace d’apprentissage pensé pour t’aider à comprendre tes cours,
              organiser tes révisions et préparer tes examens avec confiance.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#fonctionnalites" className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-200/70 transition hover:-translate-y-0.5 hover:bg-brand-700">
                Découvrir Examatiere <ArrowRight size={18} />
              </Link>
              <Link href="#methode" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand-700">
                Notre approche
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-600" /> Pensé pour les élèves</span>
              <span className="inline-flex items-center gap-2"><Check size={16} className="text-emerald-600" /> Accessible sur mobile</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -right-10 top-4 h-52 w-52 rounded-full bg-blue-200/60 blur-3xl" />
            <div className="absolute -bottom-12 left-0 h-48 w-48 rounded-full bg-indigo-100/80 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white bg-white/90 p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,0.35)] ring-1 ring-slate-200/70 backdrop-blur sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4 pt-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white"><GraduationCap size={19} /></span>
                  <div><p className="text-sm font-extrabold">Mon espace</p><p className="text-[11px] text-slate-400">Un aperçu de la plateforme</p></div>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">Aperçu</span>
              </div>
              <div className="p-2 pt-5 sm:p-3">
                <div className="flex items-end justify-between gap-3">
                  <div><p className="text-xs font-semibold text-brand-600">TON ESPACE DE TRAVAIL</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight">On commence ?</h2><p className="mt-1 text-sm text-slate-500">Choisis une matière pour avancer.</p></div>
                  <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-brand-600"><BookOpen size={21} /></span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {subjects.map((subject, index) => (
                    <div key={subject} className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-blue-200 hover:bg-blue-50/50">
                      <span className={`mb-4 flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${index % 2 === 0 ? "bg-blue-100 text-brand-700" : "bg-violet-100 text-violet-700"}`}>{subject.slice(0, 1)}</span>
                      <p className="text-sm font-bold text-slate-800">{subject}</p>
                      <p className="mt-1 text-xs text-slate-400">Espace matière</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-slate-950 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-blue-200"><MessageCircle size={20} /></span>
                    <div><p className="text-sm font-bold">Besoin d’une explication ?</p><p className="mt-0.5 text-xs text-slate-400">L’assistant pédagogique sera bientôt là.</p></div>
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-400">
                    Écris ta question ici… <ArrowRight size={15} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -left-5 top-1/3 hidden items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 text-xs font-bold text-slate-700 shadow-xl shadow-slate-200/70 sm:flex">
              <Sparkles size={16} className="text-amber-500" /> Apprendre à ton rythme
            </div>
          </div>
        </div>
      </section>

      <section id="fonctionnalites" className="border-y border-slate-100 bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-brand-600">Un espace, plusieurs possibilités</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Tout ce qu’il faut pour avancer.</h2>
            <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">Des outils complémentaires pour rendre tes séances de travail plus simples et plus efficaces.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, number, title, description }) => (
              <article key={number} className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100/60">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white"><Icon size={23} /></span>
                  <span className="text-xs font-bold tracking-widest text-slate-300">{number}</span>
                </div>
                <h3 className="mt-7 text-xl font-extrabold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="methode" className="bg-slate-950 py-20 text-white sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-300">Notre ambition</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Une aide pour apprendre. Pas pour apprendre à ta place.</h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-400">Examatiere est conçu pour encourager la compréhension, la pratique et l’autonomie. Les fonctionnalités seront déployées progressivement.</p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-6 py-5">
            <p className="text-sm font-bold">Les essentiels resteront gratuits.</p>
            <p className="mt-1 text-xs text-slate-400">Certains services externes peuvent avoir des limites.</p>
          </div>
        </div>
      </section>

      <footer className="bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <Link href="/" className="text-lg font-extrabold tracking-tight">examatiere<span className="text-brand-600">.</span></Link>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
            <Link href="/conditions-utilisation" className="transition hover:text-brand-700">Conditions d’utilisation</Link>
            <Link href="/confidentialite" className="transition hover:text-brand-700">Confidentialité</Link>
            <span>© {new Date().getFullYear()} Examatiere.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
