import { Suspense } from "react";
import { connection } from "next/server";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { GithubIcon, InstagramIcon, LeetCodeIcon, LinkedinIcon } from "@/components/BrandIcons";
import { getProfile } from "@/lib/db";
import { ContactForm } from "@/components/ContactForm";

async function ContactContent() {
  await connection();
  const profile = getProfile();

  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[720px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro">Contact</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Let&apos;s build
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              something real.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            Full stack products, WordPress, SEO, local lead generation, AI automation, Flutter apps and production support. Your enquiry is stored safely in SQLite.
          </p>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-10">
        <div className="mx-auto grid max-w-[1310px] gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="panel p-8 md:p-10">
            <p className="label-micro">Direct channels</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">Email</span>
                    <span className="block truncate text-sm font-medium">{profile.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsappUrl || `tel:${profile.phone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">WhatsApp</span>
                    <span className="block truncate text-sm font-medium">{profile.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl || "https://linkedin.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">LinkedIn</span>
                    <span className="block truncate text-sm font-medium">LinkedIn profile</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl || "https://github.com"}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">GitHub</span>
                    <span className="block truncate text-sm font-medium">@haque8566</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.leetcodeUrl || "https://leetcode.com/u/Md_Inzamamul_haque/"}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <LeetCodeIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">LeetCode</span>
                    <span className="block truncate text-sm font-medium">Md_Inzamamul_haque</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={profile.instagramUrl || "https://www.instagram.com/haque8566"}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-cta-hover group flex items-center gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors group-hover:border-primary-foreground/25 group-hover:bg-primary-foreground/10 group-hover:text-primary-foreground">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-micro block group-hover:text-primary-foreground/70">Instagram</span>
                    <span className="block truncate text-sm font-medium">@haque8566</span>
                  </span>
                </a>
              </li>
            </ul>

            <hr className="my-8 border-border" />
            <p className="label-micro flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {profile.availability ? profile.availableText : "Open for upcoming engagements"} · Remote, hybrid &amp; full-time opportunities.
            </p>
            <div className="mt-7 rounded-2xl border border-border bg-surface-2 p-4 text-xs leading-6 text-muted-foreground">
              Contact submissions are persisted directly to the SQLite inbox and visible inside your Admin CMS (/admin).
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading contact page...</div>}>
      <ContactContent />
    </Suspense>
  );
}
