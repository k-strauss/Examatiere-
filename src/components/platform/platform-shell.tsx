"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, CalendarDays, ChevronLeft, GraduationCap, LayoutDashboard, LogOut, Menu, MessageCircle, Settings, Sparkles, TrendingUp, X } from "lucide-react";
import { signOutAction } from "@/app/auth/actions";

const navigation = [
  { href: "/espace", label: "Vue d’ensemble", icon: LayoutDashboard },
  { href: "/espace/assistant", label: "Assistant IA", icon: MessageCircle },
  { href: "/espace/cours", label: "Mes cours", icon: BookOpen },
  { href: "/espace/outils", label: "Outils de révision", icon: Sparkles },
  { href: "/espace/revisions", label: "Mes révisions", icon: BookOpen },
  { href: "/espace/progression", label: "Ma progression", icon: TrendingUp },
  { href: "/espace/planning", label: "Planning", icon: CalendarDays },
];

export function PlatformShell({ children, userEmail }: { children: React.ReactNode; userEmail: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const initials = userEmail.slice(0, 1).toUpperCase() || "?";

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-3 px-6 py-6" onClick={() => setMobileOpen(false)}>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white"><GraduationCap size={22} /></span>
        <span className="text-lg font-extrabold tracking-tight text-slate-950">examatiere<span className="text-blue-600">.</span></span>
      </Link>
      <div className="px-4 pb-3 pt-5"><p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Espace de travail</p></div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Navigation de l’espace personnel">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = href === "/espace" ? pathname === href : pathname.startsWith(href);
          return <Link key={href} href={href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><Icon size={18} />{label}</Link>;
        })}
      </nav>
      <div className="m-4 rounded-2xl bg-slate-950 p-4 text-white">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-blue-200"><Sparkles size={18} /></div>
        <p className="mt-3 text-sm font-bold">Ton espace évolue</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">Retrouve tes outils de révision et ton parcours personnalisé.</p>
      </div>
      <div className="border-t border-slate-100 p-3">
        <Link href="/espace/parametres" onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${pathname === "/espace/parametres" ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}`}><Settings size={18} /> Paramètres</Link>
        <form action={signOutAction}><button type="submit" className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-400 transition hover:bg-slate-50 hover:text-red-600"><LogOut size={18} /> Déconnexion</button></form>
        <Link href="/" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"><ChevronLeft size={18} /> Retour au site</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white lg:block">{sidebar}</aside>
      {mobileOpen && <div className="fixed inset-0 z-50 lg:hidden">
        <button aria-label="Fermer le menu" className="absolute inset-0 bg-slate-950/40" onClick={() => setMobileOpen(false)} />
        <aside className="absolute inset-y-0 left-0 w-[min(19rem,88vw)] bg-white shadow-2xl">
          <div className="absolute right-3 top-5 z-10"><button onClick={() => setMobileOpen(false)} aria-label="Fermer le menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button></div>
          {sidebar}
        </aside>
      </div>}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMobileOpen(true)} aria-label="Ouvrir le menu" className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden"><Menu size={19} /></button><span className="text-sm font-semibold text-slate-500">Mon espace</span></div>
          <div className="flex max-w-[65%] items-center gap-3"><span className="hidden truncate text-xs text-slate-500 sm:inline">{userEmail}</span><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700" aria-label="Profil">{initials}</span></div>
        </header>
        <main className="mx-auto w-full max-w-7xl p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
