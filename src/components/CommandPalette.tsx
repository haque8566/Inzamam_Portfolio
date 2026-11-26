"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  FileText,
  Home,
  Laptop,
  Lock,
  Mail,
  MessageSquareHeart,
  Search,
  User,
  X,
} from "lucide-react";

const COMMANDS = [
  { label: "Home", href: "/", hint: "Overview & hero", icon: Home },
  { label: "About & Experience", href: "/about", hint: "Bio, skills & timeline", icon: User },
  { label: "Work & Projects", href: "/work", hint: "Case studies & live demos", icon: Briefcase },
  { label: "Services", href: "/services", hint: "Full-stack, AI, SEO & DevOps", icon: Briefcase },
  { label: "Blogs & Articles", href: "/blogs", hint: "Engineering & AI write-ups", icon: BookOpen },
  { label: "Guestbook", href: "/guestbook", hint: "Leave a public note", icon: MessageSquareHeart },
  { label: "Uses / Setup", href: "/uses", hint: "Tools, editor & stack", icon: Laptop },
  { label: "Resume (Printable)", href: "/resume", hint: "Clean CV view", icon: FileText },
  { label: "Contact", href: "/contact", hint: "Start a project inquiry", icon: Mail },
  { label: "Admin CMS", href: "/admin", hint: "Edit profile, projects & posts", icon: Lock },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenTrigger = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenTrigger);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenTrigger);
    };
  }, []);

  if (!open) return null;

  const filtered = COMMANDS.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.hint.toLowerCase().includes(query.toLowerCase())
  );

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-20 sm:pt-28"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0e1017] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page or section..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            onClick={() => setOpen(false)}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-500">No matching destinations.</p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  onClick={() => navigate(item.href)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">{item.label}</div>
                      <div className="text-xs text-zinc-500">{item.hint}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">{item.href}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
