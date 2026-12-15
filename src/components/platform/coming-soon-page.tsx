"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Sparkles } from "lucide-react";

type Props = {
  title: string;
  description: string;
  icon: "book" | "tools" | "calendar";
  items: string[];
};

export function ComingSoonPage({ title, description, icon, items }: Props) {
  const Icon = icon === "book" ? BookOpen : icon === "calendar" ? CalendarDays : Sparkles;
  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <Link href="/espace" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-blue-700"><ArrowLeft size={14} /> Retour au tableau de bord</Link>
      <div>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={23} /></span>
        <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-950">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">Bientôt disponible</span>
        <h2 className="mt-5 text-lg font-extrabold text-slate-900">Ce que tu pourras faire</h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => <li key={item} className="flex items-start gap-3 text-sm text-slate-600"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />{item}</li>)}
        </ul>
        <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">Cette page est une structure d’interface. Les fonctionnalités ne sont pas encore connectées à une base de données.</p>
        <Link href="/espace" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800">Revenir à l’accueil de mon espace <ArrowRight size={16} /></Link>
      </div>
    </div>
  );
}
