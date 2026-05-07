"use client";

import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Mic, Paperclip, Send, Sparkles, Settings, Search, Plus, RefreshCcw } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = ["Create a startup launch plan", "Write product copy", "Generate API architecture"];

export default function ChatUI() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Welcome to **SHAHZAIN AI**. I can help with strategy, writing, coding, and deep research." }
  ]);
  const [input, setInput] = useState("");

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const send = () => {
    if (!canSend) return;
    setMessages(prev => ([...prev, { role: "user", content: input }, { role: "assistant", content: "Thinking... streaming premium response in real implementation." }]));
    setInput("");
  };

  return <div className="h-screen flex bg-brand-softBlack text-white">
    <aside className="w-80 border-r border-white/10 p-4 hidden md:flex flex-col gap-4">
      <button className="w-full rounded-xl bg-brand-yellow text-black p-3 font-medium flex items-center justify-center gap-2"><Plus size={16} /> New chat</button>
      <div className="bg-white/10 rounded-xl p-2 flex items-center gap-2"><Search size={16} /><input placeholder="Search chats" className="bg-transparent w-full outline-none text-sm" /></div>
      <div className="space-y-2 text-sm text-gray-300">
        <p className="glass rounded-lg p-3">Product roadmap</p>
        <p className="glass rounded-lg p-3">Marketing prompts</p>
      </div>
      <div className="mt-auto glass rounded-xl p-3 text-sm">
        <p className="font-semibold">SHAHZAIN AI Pro</p>
        <p className="text-gray-300">Voice, files, and multimodal tools enabled.</p>
      </div>
    </aside>

    <main className="flex-1 flex flex-col">
      <header className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2"><Sparkles size={18} className="text-brand-yellow" /> SHAHZAIN AI Platform</div>
        <button className="glass rounded-lg p-2"><Settings size={16} /></button>
      </header>

      <div className="p-4 flex gap-2 overflow-x-auto border-b border-white/10">
        {suggestions.map((s) => <button key={s} onClick={() => setInput(s)} className="glass rounded-full px-4 py-2 text-sm whitespace-nowrap">{s}</button>)}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, i) => <div key={i} className={`max-w-4xl rounded-2xl p-4 ${m.role === "assistant" ? "glass" : "bg-brand-yellow text-black ml-auto"}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
          {m.role === "assistant" && <div className="mt-3 flex gap-3 text-xs"><button className="inline-flex gap-1 items-center"><Copy size={12} />Copy</button><button className="inline-flex gap-1 items-center"><RefreshCcw size={12} />Regenerate</button></div>}
        </div>)}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="glass rounded-2xl p-3 flex gap-2 items-end">
          <button className="p-2"><Paperclip size={18} /></button>
          <button className="p-2"><Mic size={18} /></button>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Message SHAHZAIN AI" className="flex-1 bg-transparent resize-none outline-none max-h-40" rows={1} />
          <button onClick={send} disabled={!canSend} className="p-2 rounded-xl bg-brand-yellow text-black disabled:opacity-40"><Send size={18} /></button>
        </div>
      </div>
    </main>
  </div>;
}
