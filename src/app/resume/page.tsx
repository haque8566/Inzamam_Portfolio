import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowLeft, Award, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, InstagramIcon, LeetCodeIcon, LinkedinIcon } from "@/components/BrandIcons";
import { getProfile, getProjects } from "@/lib/db";
import { PrintResumeButton } from "@/components/PrintResumeButton";

async function ResumeContent() {
  await connection();
  const profile = getProfile();
  const projects = getProjects(false);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-32 pb-16 space-y-8 print:pt-0 print:pb-0">
      <div className="no-print flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
        <PrintResumeButton />
      </div>

      <article className="panel p-8 sm:p-12 space-y-8 print:border-0 print:shadow-none print:p-0">
        <header className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{profile.name}</h1>
            <p className="mt-1 text-base font-semibold text-emerald-accent">
              {profile.role}
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
              {profile.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <GithubIcon className="h-3.5 w-3.5" /> github.com/haque8566
                </a>
              )}
              {profile.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <LinkedinIcon className="h-3.5 w-3.5" /> linkedin.com/in/haque8566
                </a>
              )}
              {profile.leetcodeUrl && (
                <a href={profile.leetcodeUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <LeetCodeIcon className="h-3.5 w-3.5" /> LeetCode
                </a>
              )}
              {profile.instagramUrl && (
                <a href={profile.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <InstagramIcon className="h-3.5 w-3.5" /> @haque8566
                </a>
              )}
            </div>
          </div>

          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {profile.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {profile.phone}</div>
            <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {profile.location}</div>
          </div>
        </header>

        {/* Skills */}
        <section className="space-y-3">
          <h2 className="label-micro">Skills</h2>
          <div className="grid gap-2 sm:grid-cols-2 text-sm">
            {profile.skills.map((s) => (
              <div key={s.title}>
                <span className="font-semibold">{s.title}: </span>
                <span className="text-muted-foreground">{s.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3">
          <h2 className="label-micro flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" /> Education
          </h2>
          <div className="space-y-2.5">
            {profile.education.map((edu, idx) => (
              <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-border bg-surface-2 px-4 py-3">
                <div>
                  <span className="font-semibold text-sm">{edu.degree}</span>
                  <span className="text-sm text-muted-foreground"> — {edu.institution}</span>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-accent">
                  {edu.score}{edu.period ? ` · ${edu.period}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-3">
          <h2 className="label-micro">Experience</h2>
          {profile.experience.map((exp, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base">
                  {exp.role} — <span className="font-medium text-emerald-accent">{exp.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </section>

        {/* Academic Projects */}
        <section className="space-y-3">
          <h2 className="label-micro">Academic &amp; Full-Stack Projects</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((p) => (
              <div key={p.id} className="rounded-2xl border border-border bg-surface-2 p-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm">{p.title}</span>
                  <span className="font-mono text-[10px] text-emerald-accent">{p.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">{p.tagline || p.description}</p>
                <p className="font-mono text-[11px] text-foreground/75 pt-1">
                  {p.techStack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hobbies / Achievements */}
        {profile.hobbies?.length > 0 && (
          <section className="space-y-2">
            <h2 className="label-micro flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5" /> Achievements &amp; Hobbies
            </h2>
            <ul className="flex flex-wrap gap-2">
              {profile.hobbies.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium"
                >
                  {h}
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

export default function ResumePage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading resume...</div>}>
      <ResumeContent />
    </Suspense>
  );
}
