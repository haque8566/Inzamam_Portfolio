# Full-Stack Developer Portfolio & Admin CMS

A modern, full-stack portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Node.js built-in SQLite (`node:sqlite`)** — zero external database setup required to run locally.

## Features
- **Pages**: Home (`/`), About (`/about`), Projects (`/projects` + `/projects/[slug]`), Engineering Blog (`/blogs` + `/blogs/[slug]`), Interactive Guestbook (`/guestbook`), Uses (`/uses`), Printable Resume (`/resume`), Contact (`/contact`), and Admin CMS (`/admin`).
- **Real SQLite Persistence** (`data/portfolio.db`): Projects (with views & likes), Blog posts, Guestbook signatures, Contact inquiries, Total site views, and Profile/Bio config.
- **Admin CMS (`/admin`)**: Default local password `admin123` (override with `ADMIN_PASSWORD` in `.env`). Edit your name, bio, socials, projects, blog articles, and manage contact inbox messages live.
- **UX Polish**: Dark/Light mode toggle, `Ctrl+K` Command Palette, responsive mobile menu, and printable CV.

## How to Run Locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```
