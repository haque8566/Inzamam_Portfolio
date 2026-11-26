"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LeetCodeIcon, LinkedinIcon } from "./BrandIcons";
import { TechBadgeIcon } from "./TechIcon";
import { LiveWatchDial } from "./LiveWatchDial";
import type { ProfileData, ProjectItem } from "@/lib/types";

const POLAROIDS = [
  {
    src: "/images/profile-photo.jpg",
    caption: "Md Inzamamul Haque",
    rotate: "-rotate-6 -translate-x-5",
  },
  {
    src: "/images/polaroid-2.svg",
    caption: "Building CodeAtlas & Rentify",
    rotate: "rotate-3 translate-x-4",
  },
  {
    src: "/images/polaroid-3.svg",
    caption: "C++ & DSA on LeetCode",
    rotate: "-rotate-3 -translate-x-2",
  },
  {
    src: "/images/polaroid-4.svg",
    caption: "Jamia Millia Islamia · CS",
    rotate: "rotate-6 translate-x-2",
  },
];

const SKILL_ROWS = [
  ["C", "C++", "DSA", "HTML5", "CSS3", "JavaScript", "EJS"],
  ["Node.js", "Express.js", "REST API", "MySQL (DBMS)", "MongoDB"],
  ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Git", "GitHub"],
  ["Postman", "VS Code", "LeetCode", "Vercel"],
];

export function HomeShowcase({
  profile,
  projects,
}: {
  profile: ProfileData;
  projects: ProjectItem[];
}) {
  const [polaroidIdx, setPolaroidIdx] = useState(0);
  const [projectIdx, setProjectIdx] = useState(0);

  const safeProjects = projects.length > 0 ? projects : [];
  const activeProject = safeProjects[projectIdx] || null;
  const prevIdx = safeProjects.length
    ? (projectIdx - 1 + safeProjects.length) % safeProjects.length
    : 0;
  const nextIdx = safeProjects.length ? (projectIdx + 1) % safeProjects.length : 0;

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pt-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[900px] max-w-[140vw] -translate-x-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />

        <div className="mx-auto w-full max-w-[1200px] text-center animate-fade-up">
          <h1 className="font-display text-[clamp(2.8rem,11.5vw,10.5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-foreground">
            {profile.heroWord || "INZAMAMUL"}
          </h1>
          <p className="label-micro mt-5 md:mt-4">I build full stack products that</p>
          <p className="mt-3 font-serif text-[clamp(2rem,6.2vw,4.5rem)] italic leading-[1.05] text-foreground/95">
            ship, rank and scale.
          </p>
        </div>

        <div className="mx-auto mt-20 grid w-full max-w-[1240px] grid-cols-2 gap-6 md:mt-28">
          <div className="flex flex-col items-center text-center">
            <MapPin className="h-4 w-4 text-emerald-accent" />
            <p className="label-micro mt-2 text-foreground">Based in India,</p>
            <p className="label-micro tracking-[0.22em]">{profile.location}</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Layers className="h-4 w-4 text-cyan-accent" />
            <p className="label-micro mt-2 text-foreground">Node.js · Express · EJS,</p>
            <p className="label-micro tracking-[0.22em]">MySQL · MongoDB · C++ / DSA</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/resume"
            className="theme-cta-hover group flex items-center gap-2 rounded-full border border-border bg-background/70 px-5 py-3 text-sm font-medium backdrop-blur-xl"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </Link>
        </div>
      </section>

      {/* 2. ABOUT BENTO SECTION */}
      <section id="about" className="relative px-6 pb-24 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <div className="relative grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)_300px]">
            {/* Left Polaroid Profile Card */}
            <article className="panel flex flex-col p-8 md:p-9">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                {profile.name}
              </h3>
              <p className="label-micro mt-2 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </p>

              {/* Stacked Interactive Polaroids */}
              <div className="relative mx-auto mt-10 h-44 w-full max-w-[230px]">
                {POLAROIDS.map((item, idx) => {
                  const isActive = idx === polaroidIdx;
                  return (
                    <button
                      type="button"
                      key={item.caption}
                      onClick={() => setPolaroidIdx((idx + 1) % POLAROIDS.length)}
                      className={`absolute left-1/2 top-0 w-[48%] -translate-x-1/2 transition-all duration-300 ${
                        isActive
                          ? "z-30 scale-105 rotate-0"
                          : `z-${10 + idx} scale-95 opacity-90 ${item.rotate}`
                      }`}
                    >
                      <figure
                        className="overflow-hidden rounded-[3px] p-1.5 pb-5 shadow-[var(--shadow-float)]"
                        style={{ backgroundColor: "var(--polaroid)" }}
                      >
                        <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-900">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.src}
                            alt={item.caption}
                            className="h-full w-full object-cover object-top"
                            draggable={false}
                          />
                        </div>
                        <figcaption
                          className="mt-1.5 text-center font-serif text-[8px] italic"
                          style={{ color: "var(--polaroid-caption)" }}
                        >
                          {item.caption}
                        </figcaption>
                      </figure>
                    </button>
                  );
                })}
                <div className="absolute -bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5">
                  {POLAROIDS.map((item, idx) => (
                    <button
                      type="button"
                      key={item.caption}
                      aria-label={`Show image ${idx + 1}`}
                      onClick={() => setPolaroidIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === polaroidIdx ? "w-5 bg-foreground" : "w-1.5 bg-foreground/25"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <hr className="mt-auto pt-6 border-border" />
              <ul className="mt-6 flex items-center justify-between">
                <li>
                  <a
                    href={profile.linkedinUrl || "https://www.linkedin.com/in/haque8566/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.githubUrl || "https://github.com/haque8566"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.leetcodeUrl || "https://leetcode.com/u/Md_Inzamamul_haque/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    title="LeetCode"
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
                  >
                    <LeetCodeIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.instagramUrl || "https://www.instagram.com/haque8566"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    title={profile.email}
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:text-foreground"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </article>

            {/* Center Card: APIs & UIs */}
            <article className="panel relative p-8 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="label-micro flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-accent" />
                  Detail-driven UI
                </p>
              </div>
              <h2 className="mt-8 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.02] tracking-tight">
                APIs &amp; UIs
              </h2>
              <p className="font-serif text-[clamp(2rem,4.6vw,3.25rem)] italic leading-[1.1] text-muted-foreground">
                you can trust.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Node.js", "Express.js", "EJS", "MySQL", "MongoDB", "C++ / DSA"].map((tag) => (
                  <span
                    key={tag}
                    className="label-micro rounded-full border border-border px-3 py-1.5 text-foreground/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <p className="max-w-[340px] text-sm leading-relaxed text-muted-foreground">
                  {profile.extendedBio}
                </p>
                <div className="md:text-right">
                  <p className="text-sm font-semibold">Jamia Millia Islamia</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Diploma in Computer Science · CGPA 8.0
                  </p>
                </div>
              </div>
            </article>

            {/* Right Card: Availability & Contact */}
            <article className="panel flex flex-col p-8 md:p-9" id="contact">
              <div className="flex items-center justify-between">
                <span className="size-1.5 rounded-full bg-foreground/50" aria-hidden="true" />
                <span className="label-micro flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-foreground">
                  <span className="size-1.5 rounded-full bg-emerald-accent animate-pulse" aria-hidden="true" />
                  {profile.availability ? profile.availableText : "Booked"}
                </span>
              </div>

              <h3 className="mt-12 font-display text-2xl font-bold leading-tight tracking-tight">
                LET&apos;S BUILD SOMETHING
              </h3>
              <p className="font-serif text-xl italic text-muted-foreground">
                that actually works.
              </p>

              <hr className="mt-6 border-border" />
              <ul className="mt-6 space-y-3 text-sm font-medium">
                <li className="flex items-center gap-2.5 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <a href={`mailto:${profile.email}`} className="truncate hover:underline">
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="hover:underline">
                    {profile.phone}
                  </a>
                </li>
              </ul>

              <Link
                href="/contact"
                className="theme-cta mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-widest uppercase"
              >
                Connect now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </div>

          {/* Overlapping Center Live Analog Watch */}
          <div className="relative z-20 flex items-center justify-center py-12 lg:h-0 lg:py-0">
            <LiveWatchDial />
          </div>

          {/* Bottom 2-column Bento */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Full Stack Card */}
            <article className="panel relative min-h-[340px] overflow-hidden p-9 pt-10 md:p-12">
              <div className="pointer-events-none absolute right-[-5%] top-[10%] size-60 rounded-full bg-emerald-accent/20 blur-[80px]" />

              <div className="relative z-20 max-w-full md:max-w-[54%]">
                <h3 className="font-display text-[clamp(1.75rem,3.2vw,2.25rem)] font-bold leading-tight tracking-tight">
                  Full Stack
                </h3>
                <p className="font-serif text-[clamp(1.75rem,3.2vw,2.25rem)] italic leading-tight text-magenta-accent">
                  Web developer.
                </p>
                <p className="label-micro mt-4">&lt; Code, build, deploy /&gt;</p>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link href="/work" className="group flex items-center gap-3">
                    <span className="theme-cta grid size-10 place-items-center rounded-full">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <span className="label-micro text-foreground">See work</span>
                  </Link>
                  <a
                    href={profile.whatsappUrl || `mailto:${profile.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3"
                  >
                    <span className="theme-cta grid size-10 place-items-center rounded-full">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <span className="label-micro text-foreground">WhatsApp Me</span>
                  </a>
                </div>
              </div>

              {/* Right Orbital Portrait */}
              <div className="mt-10 flex justify-center md:mt-0 md:absolute md:right-20 md:bottom-8 md:z-10">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full border border-emerald-accent/25" />
                  <div className="size-36 md:size-44 lg:size-48 overflow-hidden rounded-full border-4 border-background shadow-[var(--shadow-float)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/profile-photo.jpg"
                      alt={`${profile.name} - Full Stack Developer`}
                      className="h-full w-full object-cover object-[58%_18%] scale-125 origin-[58%_22%]"
                    />
                  </div>
                  <span className="absolute bottom-2 right-2 flex size-5 items-center justify-center rounded-full border-2 border-background bg-emerald-accent">
                    <span className="size-1.5 rounded-full bg-background" />
                  </span>
                  <span className="absolute -left-8 top-2 rounded-full border border-border bg-background/85 px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl">
                    Node.js
                  </span>
                  <span className="absolute -right-8 top-8 rounded-full border border-border bg-background/85 px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl">
                    Express
                  </span>
                  <span className="absolute -left-10 bottom-10 rounded-full border border-border bg-background/85 px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl">
                    MySQL
                  </span>
                  <span className="absolute -right-8 bottom-14 rounded-full border border-border bg-background/85 px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl">
                    MongoDB
                  </span>
                  <span className="absolute left-1/2 -translate-x-1/2 -bottom-6 rounded-full border border-border bg-background/85 px-3 py-1.5 text-[10px] font-medium backdrop-blur-xl whitespace-nowrap">
                    C++ &amp; DSA
                  </span>
                </div>
              </div>
            </article>

            {/* Global Time Zones + Dotted Globe Card */}
            <article className="panel relative flex min-h-[340px] flex-col justify-center overflow-hidden p-9 md:p-12 lg:pl-24">
              <div className="relative z-10 max-w-[280px]">
                <p className="label-micro">Available globally</p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight">
                  Adaptable across time zones
                </h3>
                <ul className="mt-6 space-y-2.5">
                  <li className="label-micro inline-flex items-center gap-2 rounded-full border border-amber-accent/60 px-3 py-1.5 text-amber-accent">
                    🇮🇳 India / IST
                  </li>
                  <li className="label-micro flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5">
                    🇺🇸 US / EST
                  </li>
                  <li className="label-micro flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5">
                    🇦🇪 Middle East
                  </li>
                </ul>
              </div>

              {/* 3D Dotted Globe */}
              <div
                className="pointer-events-none relative aspect-square mt-6 ml-auto w-[52%] md:mt-0 md:absolute md:bottom-[-4%] md:right-[-10%] lg:right-[-22%] lg:w-[58%]"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "var(--globe-rim)", filter: "blur(14px)" }}
                />
                <div
                  className="absolute inset-[2%] overflow-hidden rounded-full"
                  style={{
                    background: "var(--globe-body)",
                    boxShadow: "var(--globe-body-shadow)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      backgroundImage: "radial-gradient(var(--globe-dot) 1px, transparent 1.1px)",
                      backgroundSize: "10px 10px",
                    }}
                  />
                </div>
                <div
                  className="absolute inset-[2%] rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 160deg, transparent 0deg, var(--globe-crescent) 40deg, transparent 120deg)",
                    maskImage: "radial-gradient(circle, transparent 68%, black 76%, black 100%)",
                    filter: "blur(1px)",
                  }}
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. VENTURE SHOWCASE CAROUSEL */}
      <section id="work" className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro text-center">Academic &amp; full-stack builds</p>
          <h2 className="mt-4 text-center font-display text-[clamp(2.25rem,6.5vw,5rem)] font-extrabold leading-none tracking-[-0.03em]">
            VENTURE{" "}
            <span className="font-serif font-normal italic text-muted-foreground">SHOWCASE</span>
          </h2>

          {safeProjects.length > 0 && activeProject && (
            <>
              <div
                className="relative mt-14 flex items-center justify-center"
                role="region"
                aria-roledescription="carousel"
                aria-label="Project showcase"
              >
                <div className="relative flex w-full items-center justify-center">
                  {/* Previous Card */}
                  {safeProjects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setProjectIdx(prevIdx)}
                      aria-label={`Show ${safeProjects[prevIdx].title}`}
                      className="hidden sm:block absolute w-[min(92vw,480px)] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-float)] transition-all duration-500"
                      style={{ opacity: 0.32, zIndex: 1, transform: "translateX(-62%) scale(0.86)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/project-${(prevIdx % 5) + 1}.svg`}
                        alt={safeProjects[prevIdx].title}
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  )}

                  {/* Active Center Card */}
                  <div className="relative z-10 w-[min(92vw,480px)] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-float)] transition-all duration-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/project-${(projectIdx % 5) + 1}.svg`}
                      alt={activeProject.title}
                      className="aspect-square w-full object-cover"
                    />
                  </div>

                  {/* Next Card */}
                  {safeProjects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setProjectIdx(nextIdx)}
                      aria-label={`Show ${safeProjects[nextIdx].title}`}
                      className="hidden sm:block absolute w-[min(92vw,480px)] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[var(--shadow-float)] transition-all duration-500"
                      style={{ opacity: 0.32, zIndex: 1, transform: "translateX(62%) scale(0.86)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/images/project-${(nextIdx % 5) + 1}.svg`}
                        alt={safeProjects[nextIdx].title}
                        className="aspect-square w-full object-cover"
                      />
                    </button>
                  )}
                </div>

                {/* Prev / Next Buttons */}
                <button
                  type="button"
                  onClick={() => setProjectIdx(prevIdx)}
                  aria-label="Previous project"
                  className="absolute left-2 z-20 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:-translate-x-0.5 md:left-[6%]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setProjectIdx(nextIdx)}
                  aria-label="Next project"
                  className="absolute right-2 z-20 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:translate-x-0.5 md:right-[6%]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Carousel dots */}
              <div className="mt-8 flex items-center justify-center gap-2">
                {safeProjects.map((proj, idx) => (
                  <button
                    type="button"
                    key={proj.id}
                    aria-label={`Go to ${proj.title}`}
                    aria-current={idx === projectIdx ? "true" : "false"}
                    onClick={() => setProjectIdx(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === projectIdx
                        ? "w-8 bg-foreground/80"
                        : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                    }`}
                  />
                ))}
              </div>

              {/* Active Project Details */}
              <div className="mx-auto mt-10 max-w-[620px] text-center">
                <h3 className="font-display text-2xl font-bold tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {activeProject.description}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="theme-cta-hover label-micro flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  )}
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="theme-cta-hover label-micro flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-foreground"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 4. SKILLS SECTION WITH SPINNING ORB */}
      <section id="skills" className="relative overflow-hidden px-6 py-20 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <div className="relative mx-auto aspect-square w-[min(78vw,340px)]">
            <div className="orb-glow animate-orb-spin absolute inset-0" />
            <div
              className="absolute inset-[6%] rounded-full"
              style={{
                background: "var(--orb-core)",
                boxShadow: "var(--orb-core-shadow)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-[-25%] -z-10 rounded-full opacity-30 blur-[70px]"
              style={{ background: "var(--gradient-orb)" }}
            />
          </div>

          <p className="label-micro mt-6 text-center">My skillset</p>
          <h2 className="mt-4 text-center font-display text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-none tracking-[-0.03em]">
            The Magic <span className="font-serif italic text-magenta-accent">Behind</span>
          </h2>

          <div className="mt-12 space-y-3">
            {SKILL_ROWS.map((row, rIdx) => (
              <ul key={rIdx} className="flex flex-wrap justify-center gap-3">
                {row.map((tech) => (
                  <li key={tech}>
                    <span className="pill-tech">
                      <TechBadgeIcon name={tech} />
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM CTA SECTION */}
      <section className="relative overflow-hidden px-6 py-32 md:px-10 md:py-40">
        <div className="mx-auto flex max-w-[1310px] items-center">
          <div className="relative z-10">
            <h2 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Let&apos;s create
              <span className="block text-muted-foreground">something real.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="theme-cta rounded-full px-6 py-3 text-sm font-medium"
              >
                Start a project
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="theme-cta-hover rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 top-1/2 size-[70px] -translate-y-1/2 rounded-full opacity-70 blur-[3px]"
          style={{ background: "var(--gradient-orb)" }}
        >
          <div className="absolute inset-1.5 rounded-full bg-background" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-1/2 size-[min(46vw,260px)] -translate-y-1/2 rounded-full opacity-80 blur-[14px] md:right-[4%]"
          style={{ background: "var(--gradient-orb)" }}
        >
          <div className="absolute inset-[10%] rounded-full bg-background" />
        </div>
      </section>
    </div>
  );
}
