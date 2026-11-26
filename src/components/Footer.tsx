"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, InstagramIcon, LeetCodeIcon, LinkedinIcon } from "./BrandIcons";
import type { ProfileData, ProjectItem } from "@/lib/types";

export function Footer({
  profile,
  projects = [],
  initialViews,
  year = 2026,
}: {
  profile: ProfileData;
  projects?: ProjectItem[];
  initialViews: number;
  year?: number;
}) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    const key = "portfolio_viewed_session";
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      fetch("/api/views", { method: "POST" })
        .then((r) => r.json())
        .then((data) => {
          if (typeof data.totalViews === "number") setViews(data.totalViews);
        })
        .catch(() => {});
    }
  }, []);

  return (
    <footer className="no-print px-6 pb-8 pt-6 md:px-10">
      <div className="panel mx-auto max-w-[1380px] px-8 pb-8 pt-14 md:px-14 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="max-w-[420px]">
            <p className="font-display text-2xl font-bold uppercase tracking-tight">
              {profile.name}
            </p>
            <p className="mt-4 font-serif text-sm italic leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </a>
              </li>
              {profile.githubUrl && (
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </li>
              )}
              {profile.leetcodeUrl && (
                <li>
                  <a
                    href={profile.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <LeetCodeIcon className="h-4 w-4" />
                    <span>LeetCode</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <nav aria-label="General">
            <p className="label-micro">General</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/blogs">
                  Blogs
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/guestbook">
                  Guestbook
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/uses">
                  Uses
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/admin">
                  Admin CMS
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Relevant">
            <p className="label-micro">Relevant</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/about">
                  About Me
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/work">
                  Projects
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground" href="/resume">
                  Resume
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Projects">
            <p className="label-micro">Projects</p>
            <ul className="mt-5 space-y-3">
              {projects.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link
                    className="text-sm font-medium text-foreground/85 transition-colors hover:text-foreground"
                    href={`/projects/${p.slug}`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <hr className="mt-14 border-border" />

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <p className="label-micro">
            © {year} {profile.name}. All rights reserved · {views.toLocaleString()} views
          </p>
          <ul className="flex shrink-0 items-center gap-4">
            {profile.linkedinUrl && (
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </li>
            )}
            {profile.githubUrl && (
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              </li>
            )}
            {profile.leetcodeUrl && (
              <li>
                <a
                  href={profile.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                </a>
              </li>
            )}
            {profile.instagramUrl && (
              <li>
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
