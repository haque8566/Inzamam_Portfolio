"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import type { ProfileData } from "@/lib/types";

export function HeroSection({
  profile,
  siteViews,
}: {
  profile: ProfileData;
  siteViews: number;
}) {
  const roles = profile.roles?.length ? profile.roles : [profile.role];
  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<"stack" | "status">("stack");

  useEffect(() => {
    if (roles.length <= 1) return;
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % roles.length);
    }, 3200);
    return () => clearInterval(id);
  }, [roles.length]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24">
      {/* Ambient radial glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-blue-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              {profile.availability && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {profile.availableText}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 px-3 py-1 text-xs text-zinc-600 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                {profile.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Hi, I&apos;m {profile.name}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
                Building{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                  full-stack
                </span>{" "}
                web &amp; AI systems that ship fast.
              </h1>
              <div className="flex items-center gap-2 pt-1 text-base sm:text-lg font-medium text-zinc-700 dark:text-zinc-300">
                <Sparkles className="h-4 w-4 shrink-0 text-emerald-500" />
                <span className="transition-all duration-300">{roles[roleIdx]}</span>
              </div>
            </div>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 hover:brightness-110 transition"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-emerald-500/50 transition"
              >
                Hire / Contact Me
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                <FileText className="h-4 w-4 text-cyan-500" />
                View Resume
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 px-3 py-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:border-emerald-500/40 transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied {profile.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/60 px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Right column: Interactive Developer Bento Terminal */}
          <div className="lg:col-span-5 space-y-4">
            <div className="animate-float rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-[#0d1018]/90 shadow-2xl shadow-emerald-500/5 backdrop-blur-xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-4 py-3 bg-zinc-50/80 dark:bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-800/80 p-0.5 text-[11px] font-mono">
                  <button
                    onClick={() => setTab("stack")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      tab === "stack"
                        ? "bg-white dark:bg-zinc-950 text-zinc-900 dark:text-emerald-400 shadow-xs"
                        : "text-zinc-500"
                    }`}
                  >
                    stack.ts
                  </button>
                  <button
                    onClick={() => setTab("status")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      tab === "status"
                        ? "bg-white dark:bg-zinc-950 text-zinc-900 dark:text-cyan-400 shadow-xs"
                        : "text-zinc-500"
                    }`}
                  >
                    status.json
                  </button>
                </div>
              </div>

              <div className="p-5 font-mono text-xs sm:text-[13px] leading-6 text-zinc-700 dark:text-zinc-300">
                {tab === "stack" ? (
                  <pre className="overflow-x-auto">
                    <code>
                      <span className="text-violet-500">const</span>{" "}
                      <span className="text-cyan-600 dark:text-cyan-400">engineer</span> = {"{\n"}
                      {"  "}name: <span className="text-emerald-600 dark:text-emerald-400">&quot;{profile.name}&quot;</span>,{"\n"}
                      {"  "}focus: <span className="text-emerald-600 dark:text-emerald-400">&quot;MERN + Next.js + AI&quot;</span>,{"\n"}
                      {"  "}databases: [<span className="text-amber-600 dark:text-amber-300">&quot;SQLite&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;MongoDB&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;Postgres&quot;</span>],{"\n"}
                      {"  "}aiTools: [<span className="text-amber-600 dark:text-amber-300">&quot;RAG&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;Agents&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;n8n&quot;</span>],{"\n"}
                      {"  "}shipsCleanCode: <span className="text-cyan-500">true</span>{"\n"}
                      {"};"}
                    </code>
                  </pre>
                ) : (
                  <pre className="overflow-x-auto">
                    <code>
                      {"{\n"}
                      {"  "}&quot;status&quot;: <span className="text-emerald-500">&quot;{profile.availability ? "available" : "booked"}&quot;</span>,{"\n"}
                      {"  "}&quot;location&quot;: <span className="text-amber-500">&quot;{profile.location}&quot;</span>,{"\n"}
                      {"  "}&quot;responseTime&quot;: <span className="text-cyan-400">&quot;&lt; 12 hours&quot;</span>,{"\n"}
                      {"  "}&quot;portfolioViews&quot;: <span className="text-violet-400">{siteViews}</span>{"\n"}
                      {"}"}
                    </code>
                  </pre>
                )}
              </div>

              <div className="grid grid-cols-3 border-t border-zinc-200 dark:border-white/10 divide-x divide-zinc-200 dark:divide-white/10 bg-zinc-50/70 dark:bg-white/[0.02]">
                <div className="p-3.5 text-center">
                  <div className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                    {profile.yearsExp}
                  </div>
                  <div className="text-[11px] text-zinc-500">Years Exp</div>
                </div>
                <div className="p-3.5 text-center">
                  <div className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                    {profile.projectsCount}
                  </div>
                  <div className="text-[11px] text-zinc-500">Shipped</div>
                </div>
                <div className="p-3.5 text-center">
                  <div className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                    {profile.clientsCount}
                  </div>
                  <div className="text-[11px] text-zinc-500">Clients</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-500" />
                <span>Full-stack CMS enabled — edit everything in</span>
              </div>
              <Link href="/admin" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
                /admin →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
