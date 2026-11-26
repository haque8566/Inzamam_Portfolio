import { Suspense } from "react";
import { connection } from "next/server";
import { getGuestbookEntries } from "@/lib/db";
import { GuestbookClient } from "@/components/GuestbookClient";

async function GuestbookContent() {
  await connection();
  const entries = getGuestbookEntries();

  return (
    <div>
      <section className="relative overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[720px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
          style={{ background: "var(--gradient-orb)" }}
        />
        <div className="mx-auto max-w-[1310px]">
          <p className="label-micro">Guestbook</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
            Sign
            <span className="ml-3 font-serif text-[0.82em] font-normal italic text-muted-foreground">
              my wall.
            </span>
          </h1>
          <p className="mt-6 max-w-[680px] text-base leading-relaxed text-muted-foreground">
            Drop a quick message, feedback, or shoutout — stored permanently in the SQLite backend.
          </p>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-10">
        <div className="mx-auto max-w-[1310px]">
          <GuestbookClient initialEntries={entries} />
        </div>
      </section>
    </div>
  );
}

export default function GuestbookPage() {
  return (
    <Suspense fallback={<div className="pt-40 p-16 text-center text-sm text-muted-foreground">Loading guestbook...</div>}>
      <GuestbookContent />
    </Suspense>
  );
}
