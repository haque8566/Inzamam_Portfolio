"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const BUDGET_OPTIONS = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
  "Full-Time / Retainer",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Full-Stack Web Project");
  const [budget, setBudget] = useState("$500 – $1,500");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, budget, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="panel p-8 md:p-10 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-accent" />
        <h3 className="font-display text-2xl font-bold">Enquiry Saved!</h3>
        <p className="text-sm text-muted-foreground">
          Your submission has been saved safely to the database. I will get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="theme-cta-hover rounded-full border border-border bg-surface-2 px-5 py-2.5 text-xs font-semibold"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6 md:p-8 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          <span className="label-micro">Your Name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="field text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          <span className="label-micro">Email Address</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="field text-sm"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          <span className="label-micro">Subject</span>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="SaaS Dashboard / AI Bot"
            className="field text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          <span className="label-micro">Estimated Budget</span>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="field text-sm"
          >
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium">
        <span className="label-micro">Project Details</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your goals, timeline, and what you want to build..."
          className="field text-sm"
        />
      </label>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        disabled={loading}
        type="submit"
        className="theme-cta inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-widest disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
