"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, GraduationCap, ShieldCheck } from "lucide-react";
import { signInAction, signUpAction, type AuthFormState } from "@/app/auth/actions";

type AuthPanelProps = { mode: "login" | "register" };
const initialState: AuthFormState = {};

export function AuthPanel({ mode }: AuthPanelProps) {
  const isRegister = mode === "register";
  const [state, formAction, pending] = useActionState(isRegister ? signUpAction : signInAction, initialState);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_left,rgba(219,234,254,0.8),transparent_45%),#f8fafc] px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-brand-700"><ArrowLeft size={16} /> Retour à l’accueil</Link>
        <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-9">
          <Link href="/" className="mb-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white"><GraduationCap size={24} /></span>
            <span className="text-xl font-extrabold tracking-tight text-slate-950">examatiere<span className="text-brand-600">.</span></span>
          </Link>
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-600">{isRegister ? "Rejoindre Examatiere" : "Ravi de te revoir"}</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">{isRegister ? "Créer un compte" : "Se connecter"}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{isRegister ? "Prépare ton espace d’apprentissage et retrouve tes outils au même endroit." : "Connecte-toi pour retrouver ton espace personnel."}</p>
          <form action={formAction} className="mt-8 space-y-5">
            {isRegister && <div>
              <label htmlFor="full-name" className="mb-2 block text-sm font-semibold text-slate-700">Prénom et nom</label>
              <input id="full-name" name="name" autoComplete="name" required maxLength={100} placeholder="Ton nom" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-blue-50" />
            </div>}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Adresse e-mail</label>
              <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="toi@exemple.fr" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-blue-50" />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">Mot de passe</label>
              <input id="password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={isRegister ? 10 : 1} placeholder={isRegister ? "10 caractères minimum" : "Ton mot de passe"} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-blue-50" />
            </div>
            {isRegister && <label className="flex items-start gap-3 text-xs leading-5 text-slate-500">
              <input type="checkbox" name="accepted_terms" required className="mt-1 accent-blue-600" />
              <span>J’ai lu les <Link className="font-semibold text-brand-700 underline" href="/conditions-utilisation">conditions d’utilisation</Link> et la <Link className="font-semibold text-brand-700 underline" href="/confidentialite">politique de confidentialité</Link>.</span>
            </label>}
            {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
            {state.success && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{state.success}</p>}
            <button type="submit" disabled={pending} className="w-full rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-60">{pending ? "Patiente un instant…" : isRegister ? "Créer mon compte" : "Se connecter"}</button>
          </form>
          <div className="mt-6 flex items-start gap-2 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-800"><ShieldCheck size={16} className="mt-0.5 shrink-0" /><p>La session est gérée côté serveur avec des cookies sécurisés. Ne partage jamais ton mot de passe.</p></div>
          <p className="mt-7 text-center text-sm text-slate-500">{isRegister ? "Tu as déjà un compte ?" : "Tu n’as pas encore de compte ?"}{" "}<Link href={isRegister ? "/connexion" : "/inscription"} className="font-bold text-brand-700 hover:underline">{isRegister ? "Se connecter" : "Créer un compte"}</Link></p>
        </section>
        <p className="mt-6 text-center text-xs text-slate-400">© {new Date().getFullYear()} Examatiere</p>
      </div>
    </main>
  );
}
