import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { getProfile, getProjects, getSiteViews } from "@/lib/db";
import { DEFAULT_PROFILE } from "@/lib/seed";

export const metadata: Metadata = {
  title: "Full Stack MERN Developer | Portfolio",
  description:
    "Full stack MERN & Next.js developer building fast products that rank, convert and scale.",
};

async function NavbarSlot() {
  await connection();
  const profile = getProfile();
  return (
    <Navbar
      brand={profile.brand}
      tagline={profile.tagline}
      logoLetter={profile.heroWord?.[0] || "I"}
    />
  );
}

async function FooterSlot() {
  await connection();
  const profile = getProfile();
  const projects = getProjects(false);
  const views = getSiteViews();
  return (
    <Footer
      profile={profile}
      projects={projects}
      initialViews={views}
      year={new Date().getFullYear()}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('portfolio-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=Poppins:wght@600;700;800;900&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <CommandPalette />
          <Suspense fallback={<header className="h-24 w-full" />}>
            <NavbarSlot />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense
            fallback={
              <Footer
                profile={DEFAULT_PROFILE}
                projects={[]}
                initialViews={1248}
                year={2026}
              />
            }
          >
            <FooterSlot />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
