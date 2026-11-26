import { Suspense } from "react";
import { connection } from "next/server";
import { getProfile, getProjects } from "@/lib/db";
import { HomeShowcase } from "@/components/HomeShowcase";

async function HomeContent() {
  await connection();
  const profile = getProfile();
  const projects = getProjects(false);
  return <HomeShowcase profile={profile} projects={projects} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="container-shell grid min-h-[70vh] place-items-center pt-28">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-border border-t-foreground" />
            <p className="mt-4 text-sm font-semibold text-muted-foreground">Loading…</p>
          </div>
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
