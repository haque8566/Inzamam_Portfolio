"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import type { GuestbookEntry } from "@/lib/types";

const MOODS = ["🚀", "🔥", "✨", "👋", "💡", "💻"];

export function GuestbookClient({ initialEntries }: { initialEntries: GuestbookEntry[] }) {
  const [entries, setEntries] = useState(initialEntries);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [mood, setMood] = useState("🚀");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role: role || "Visitor", mood, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not sign guestbook.");
      } else if (data.entry) {
        setEntries((prev) => [data.entry, ...prev]);
        setName("");
        setRole("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      <form onSubmit={handleSubmit} className="panel p-7 md:p-9 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="label-micro">Leave a note</p>
          <div className="flex items-center gap-1.5">
            {MOODS.map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMood(m)}
                className={`size-9 rounded-full text-base transition ${
                  mood === m ? "bg-secondary ring-2 ring-foreground" : "hover:bg-secondary/60"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name *"
            className="field text-sm"
          />
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role / Company (optional)"
            className="field text-sm"
          />
        </div>

        <textarea
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello, share feedback, or leave a note..."
          className="field text-sm"
        />

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          disabled={loading}
          type="submit"
          className="theme-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Sign Guestbook
        </button>
      </form>

      <div className="grid gap-5 sm:grid-cols-2">
        {entries.map((entry) => (
          <div key={entry.id} className="panel p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full border border-border bg-surface-2 text-lg">
                  {entry.mood}
                </span>
                <div>
                  <div className="text-sm font-bold">{entry.name}</div>
                  <div className="text-xs text-muted-foreground">{entry.role}</div>
                </div>
              </div>
              <span className="label-micro text-[10px]">{entry.createdAt.slice(0, 10)}</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{entry.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
