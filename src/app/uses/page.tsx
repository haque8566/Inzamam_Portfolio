import { Suspense } from "react";
import { connection } from "next/server";
import { getProfile } from "@/lib/db";

async function UsesContent() {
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
          <p className="label-micro">Uses</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Tools that earn
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              their place.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            A practical list of the software and services I rely on across full stack development, WordPress, SEO, AI, Flutter and production deployments.
          </p>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-10">
        <div className="mx-auto grid max-w-[1310px] gap-6 lg:grid-cols-2">
          {profile.uses.map((group) => (
            <article key={group.category} className="panel h-full p-8 md:p-9">
              <p className="label-micro">{group.category}</p>
              <ul className="mt-6 divide-y divide-border">
                {group.items.map((item) => (
                  <li key={item.name} className="flex flex-wrap justify-between gap-2 py-4">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground">{item.description}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function UsesPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading setup...</div>}>
      <UsesContent />
    </Suspense>
  );
}
