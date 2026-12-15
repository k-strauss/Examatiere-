"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, Bot, LoaderCircle, Plus, Sparkles, UserRound } from "lucide-react";

type Message = { id: string; role: "user" | "assistant"; content: string };
type Conversation = { id: string; title: string; updated_at: string };

export function ChatInterface({
  initialConversations,
  initialMessages,
  initialConversationId,
}: {
  initialConversations: Conversation[];
  initialMessages: Message[];
  initialConversationId: string | null;
}) {
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState(initialMessages);
  const [conversationId, setConversationId] = useState(initialConversationId);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, pending]);

  function newConversation() {
    setConversationId(null);
    setMessages([]);
    setDraft("");
    setError("");
    inputRef.current?.focus();
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || pending) return;

    const temporaryId = `temporary-${Date.now()}`;
    setMessages((current) => [...current, { id: temporaryId, role: "user", content }]);
    setDraft("");
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content, conversationId }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Une erreur est survenue.");

      setConversationId(result.conversationId);
      setMessages((current) => [...current, {
        id: `answer-${Date.now()}`,
        role: "assistant",
        content: result.answer,
      }]);
      setConversations((current) => {
        const exists = current.some((item) => item.id === result.conversationId);
        const next = {
          id: result.conversationId,
          title: content.slice(0, 72),
          updated_at: new Date().toISOString(),
        };
        return exists ? [next, ...current.filter((item) => item.id !== result.conversationId)] : [next, ...current];
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Impossible d’envoyer ton message.");
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="grid min-h-[calc(100vh-9rem)] gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden rounded-2xl border border-slate-200 bg-white p-4 lg:block">
        <button onClick={newConversation} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
          <Plus size={17} /> Nouvelle discussion
        </button>
        <p className="mb-3 mt-6 px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Historique récent</p>
        <div className="space-y-1">
          {conversations.map((conversation) => (
            <Link key={conversation.id} href={`/espace/assistant?conversation=${conversation.id}`}
              className={`block rounded-xl px-3 py-3 text-sm transition ${conversation.id === conversationId ? "bg-blue-50 font-semibold text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
              <span className="block truncate">{conversation.title || "Nouvelle conversation"}</span>
            </Link>
          ))}
          {conversations.length === 0 && <p className="px-2 py-3 text-xs leading-5 text-slate-400">Tes discussions apparaîtront ici.</p>}
        </div>
      </aside>

      <section className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link href="/espace" aria-label="Retour à l’espace" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><ArrowLeft size={18} /></Link>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Sparkles size={20} /></span>
            <div><h1 className="text-sm font-extrabold text-slate-900">Assistant Examatiere</h1><p className="text-xs text-slate-500">Un accompagnement pour comprendre et progresser</p></div>
          </div>
          <button onClick={newConversation} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 lg:hidden"><Plus size={15} /> Nouveau</button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 && (
            <div className="mx-auto flex min-h-[42vh] max-w-lg flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><Bot size={28} /></span>
              <h2 className="mt-5 text-xl font-black tracking-tight text-slate-900">Que veux-tu apprendre aujourd’hui ?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Pose une question, demande une explication ou partage un exercice. Je t’aiderai à avancer étape par étape.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {["Explique-moi les fractions", "Aide-moi à réviser la Révolution française", "Comment résoudre une équation ?"].map((suggestion) => (
                  <button key={suggestion} onClick={() => setDraft(suggestion)} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">{suggestion}</button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => (
            <article key={message.id} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${message.role === "user" ? "bg-slate-100 text-slate-600" : "bg-blue-100 text-blue-700"}`}>
                {message.role === "user" ? <UserRound size={16} /> : <Bot size={17} />}
              </span>
              <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-7 ${message.role === "user" ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-800"}`}>
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
              </div>
            </article>
          ))}

          {pending && <div className="flex items-center gap-3 text-sm text-slate-500"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700"><Bot size={17} /></span><LoaderCircle size={16} className="animate-spin" /> Examatiere prépare une explication…</div>}
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={sendMessage} className="border-t border-slate-100 p-3 sm:p-5">
          <label htmlFor="assistant-message" className="sr-only">Ton message</label>
          <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100">
            <textarea id="assistant-message" ref={inputRef} value={draft} onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }}
              rows={1} maxLength={8000} placeholder="Écris ta question ici…" disabled={pending}
              className="max-h-36 min-h-11 flex-1 resize-y bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 disabled:opacity-60" />
            <button type="submit" disabled={!draft.trim() || pending} aria-label="Envoyer le message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"><ArrowUp size={19} /></button>
          </div>
          <div className="mt-2 flex items-center justify-between px-1"><p className="text-[10px] text-slate-400">Vérifie les informations importantes : une IA peut se tromper.</p><span className="text-[10px] tabular-nums text-slate-400">{draft.length}/8000</span></div>
        </form>
      </section>
    </div>
  );
}
