import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { getProfile } from "@/lib/db";
import { DynamicIcon } from "@/components/IconMap";

async function ServicesContent() {
  await connection();
  const profile = getProfile();

  return (
    <div className="mx-auto max-w-[1310px] px-6 md:px-10 pt-36 pb-20 space-y-12">
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <p className="label-micro inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-emerald-accent" />
          What I Offer
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          Services &amp; <span className="font-serif italic font-normal text-muted-foreground">Solutions</span>
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          End-to-end engineering from UI architecture and scalable APIs to SEO, AI agents, and cloud DevOps.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.services.map((service) => (
          <div key={service.title} className="panel card-hover p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="grid size-12 place-items-center rounded-2xl border border-border bg-surface-2 text-emerald-accent">
                <DynamicIcon name={service.icon} className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold">{service.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
            <ul className="space-y-2 border-t border-border pt-4">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-accent shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <Link href="/contact" className="theme-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
          Book a Discovery Call
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="pt-36 p-16 text-center text-sm text-muted-foreground">Loading services...</div>}>
      <ServicesContent />
    </Suspense>
  );
}
