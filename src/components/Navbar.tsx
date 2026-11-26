"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Command, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/blogs", label: "Blogs" },
];

const MORE_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/uses", label: "Uses" },
  { href: "/resume", label: "Resume" },
  { href: "/admin", label: "Admin CMS" },
];

export function Navbar({
  brand = "Full Stack Developer",
  tagline = "I build fast products that rank, convert and scale.",
  logoLetter = "I",
}: {
  brand?: string;
  tagline?: string;
  logoLetter?: string;
}) {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const monogram = (logoLetter || "I").trim().charAt(0).toUpperCase() || "I";

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-24 max-w-[1440px] items-center gap-4 px-6 md:px-10">
        {/* Left floating brand pill */}
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-3 rounded-full border border-border bg-background/75 px-2 py-2 shadow-[var(--shadow-float)] backdrop-blur-xl transition-colors duration-200 hover:bg-background/90"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-base font-extrabold tracking-tight text-primary-foreground ring-1 ring-emerald-accent/40">
            {monogram}
          </span>
          <span className="hidden flex-col pr-3 leading-tight sm:flex">
            <span className="label-micro text-foreground/85">{brand}</span>
            <span className="label-micro !text-[#3f8f6b] dark:!text-[#7acfa2]">
              • {tagline}
            </span>
          </span>
        </Link>

        {/* Right floating navigation pill */}
        <div className="flex flex-1 justify-end">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-border bg-background/75 p-2 shadow-[var(--shadow-float)] backdrop-blur-xl lg:flex"
          >
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) ||
                    (item.href === "/work" && pathname.startsWith("/projects"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-secondary text-foreground"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* More dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((p) => !p)}
                onBlur={() => setTimeout(() => setMoreOpen(false), 180)}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-sm text-foreground/75 transition-colors duration-200 hover:bg-accent hover:text-foreground"
              >
                More
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-12 w-48 rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-float)] backdrop-blur-xl">
                  {MORE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-foreground transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="grid size-9 place-items-center rounded-full bg-secondary text-foreground/80 transition-colors duration-200 hover:text-foreground"
            >
              <Sun className="hidden h-4 w-4 dark:block" />
              <Moon className="block h-4 w-4 dark:hidden" />
            </button>

            <Link
              href="/contact"
              className="theme-cta rounded-full px-4 py-2 text-sm font-medium"
            >
              Book a Call
            </Link>
          </nav>
        </div>

        {/* Far-right quick command palette circle button */}
        <button
          type="button"
          onClick={openPalette}
          aria-label="Open all links"
          title="Quick Navigate (Ctrl+K)"
          className="hidden size-12 shrink-0 place-items-center rounded-full border border-border bg-background/75 text-foreground/80 backdrop-blur-xl transition-colors duration-200 hover:text-foreground lg:grid"
        >
          <Command className="h-4 w-4" />
        </button>

        {/* Mobile theme + hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="grid size-11 place-items-center rounded-full border border-border bg-background/75 backdrop-blur-xl"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 dark:hidden" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Open menu"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-background/75 backdrop-blur-xl"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-6 rounded-3xl border border-border bg-surface p-4 shadow-[var(--shadow-float)] lg:hidden space-y-1">
          {[...PRIMARY_LINKS, ...MORE_LINKS, { href: "/contact", label: "Book a Call" }].map(
            (item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-foreground/85 hover:bg-secondary"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}
