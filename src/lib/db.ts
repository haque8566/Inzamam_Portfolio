import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  DEFAULT_BLOGS,
  DEFAULT_GUESTBOOK,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
} from "./seed";
import type {
  BlogPost,
  ContactMessage,
  GuestbookEntry,
  ProfileData,
  ProjectItem,
} from "./types";

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "portfolio.db");

declare global {
  var __portfolioDb: DatabaseSync | undefined;
}

function createDb(): DatabaseSync {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      tagline TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL,
      content TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Full-Stack',
      tech_stack TEXT NOT NULL DEFAULT '[]',
      live_url TEXT NOT NULL DEFAULT '',
      github_url TEXT NOT NULL DEFAULT '',
      gradient TEXT NOT NULL DEFAULT 'from-emerald-500/20 via-cyan-500/15 to-blue-600/20',
      featured INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      likes INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Production',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Engineering',
      tags TEXT NOT NULL DEFAULT '[]',
      read_time TEXT NOT NULL DEFAULT '4 min read',
      published INTEGER NOT NULL DEFAULT 1,
      views INTEGER NOT NULL DEFAULT 0,
      likes INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS guestbook (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Visitor',
      mood TEXT NOT NULL DEFAULT '👋',
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT 'Project Inquiry',
      budget TEXT NOT NULL DEFAULT 'Flexible',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'unread',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_stats (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      total_views INTEGER NOT NULL DEFAULT 1240,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedInitialData(db);
  return db;
}

function seedInitialData(db: DatabaseSync) {
  const existingProfile = db.prepare("SELECT id FROM profile WHERE id = 1").get();
  if (!existingProfile) {
    db.prepare("INSERT INTO profile (id, data) VALUES (1, ?)").run(JSON.stringify(DEFAULT_PROFILE));
  }

  const statsRow = db.prepare("SELECT id FROM site_stats WHERE id = 1").get();
  if (!statsRow) {
    db.prepare("INSERT INTO site_stats (id, total_views) VALUES (1, 1248)").run();
  }

  const projectCount = db.prepare("SELECT COUNT(*) as c FROM projects").get() as { c: number };
  if (projectCount.c === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (slug, title, tagline, description, content, category, tech_stack, live_url, github_url, gradient, featured, views, likes, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of DEFAULT_PROJECTS) {
      insertProject.run(
        p.slug,
        p.title,
        p.tagline,
        p.description,
        p.content,
        p.category,
        JSON.stringify(p.techStack),
        p.liveUrl,
        p.githubUrl,
        p.gradient,
        p.featured ? 1 : 0,
        p.views,
        p.likes,
        p.status
      );
    }
  }

  const blogCount = db.prepare("SELECT COUNT(*) as c FROM blogs").get() as { c: number };
  if (blogCount.c === 0) {
    const insertBlog = db.prepare(`
      INSERT INTO blogs (slug, title, excerpt, content, category, tags, read_time, published, views, likes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const b of DEFAULT_BLOGS) {
      insertBlog.run(
        b.slug,
        b.title,
        b.excerpt,
        b.content,
        b.category,
        JSON.stringify(b.tags),
        b.readTime,
        b.published ? 1 : 0,
        b.views,
        b.likes
      );
    }
  }

  const guestCount = db.prepare("SELECT COUNT(*) as c FROM guestbook").get() as { c: number };
  if (guestCount.c === 0) {
    const insertGuest = db.prepare(`
      INSERT INTO guestbook (name, role, mood, message) VALUES (?, ?, ?, ?)
    `);
    for (const g of DEFAULT_GUESTBOOK) {
      insertGuest.run(g.name, g.role, g.mood, g.message);
    }
  }
}

export function getDb(): DatabaseSync {
  if (!globalThis.__portfolioDb) {
    globalThis.__portfolioDb = createDb();
  }
  return globalThis.__portfolioDb;
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapProjectRow(row: Record<string, unknown>): ProjectItem {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    tagline: String(row.tagline || ""),
    description: String(row.description),
    content: String(row.content || ""),
    category: String(row.category || "Full-Stack"),
    techStack: safeJsonParse<string[]>(String(row.tech_stack || "[]"), []),
    liveUrl: String(row.live_url || ""),
    githubUrl: String(row.github_url || ""),
    gradient: String(row.gradient || "from-emerald-500/20 via-cyan-500/15 to-blue-600/20"),
    featured: Boolean(row.featured),
    views: Number(row.views || 0),
    likes: Number(row.likes || 0),
    status: String(row.status || "Production"),
    createdAt: String(row.created_at || ""),
  };
}

function mapBlogRow(row: Record<string, unknown>): BlogPost {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    content: String(row.content),
    category: String(row.category || "Engineering"),
    tags: safeJsonParse<string[]>(String(row.tags || "[]"), []),
    readTime: String(row.read_time || "4 min read"),
    published: Boolean(row.published),
    views: Number(row.views || 0),
    likes: Number(row.likes || 0),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

// --- Profile ---
export function getProfile(): ProfileData {
  const db = getDb();
  const row = db.prepare("SELECT data FROM profile WHERE id = 1").get() as { data: string } | undefined;
  if (!row) return DEFAULT_PROFILE;
  return { ...DEFAULT_PROFILE, ...safeJsonParse<Partial<ProfileData>>(row.data, {}) };
}

export function updateProfile(next: Partial<ProfileData>): ProfileData {
  const db = getDb();
  const current = getProfile();
  const merged: ProfileData = { ...current, ...next };
  db.prepare("UPDATE profile SET data = ?, updated_at = datetime('now') WHERE id = 1").run(
    JSON.stringify(merged)
  );
  return merged;
}

// --- Stats ---
export function getSiteViews(): number {
  const db = getDb();
  const row = db.prepare("SELECT total_views FROM site_stats WHERE id = 1").get() as
    | { total_views: number }
    | undefined;
  return row ? Number(row.total_views) : 1248;
}

export function incrementSiteViews(): number {
  const db = getDb();
  db.prepare("UPDATE site_stats SET total_views = total_views + 1, updated_at = datetime('now') WHERE id = 1").run();
  return getSiteViews();
}

// --- Projects ---
export function getProjects(featuredOnly = false): ProjectItem[] {
  const db = getDb();
  const sql = featuredOnly
    ? "SELECT * FROM projects WHERE featured = 1 ORDER BY id DESC"
    : "SELECT * FROM projects ORDER BY featured DESC, id DESC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapProjectRow);
}

export function getProjectBySlug(slug: string): ProjectItem | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM projects WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapProjectRow(row) : null;
}

export function createProject(input: Omit<ProjectItem, "id" | "views" | "likes" | "createdAt">): ProjectItem {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO projects (slug, title, tagline, description, content, category, tech_stack, live_url, github_url, gradient, featured, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const res = stmt.run(
    input.slug,
    input.title,
    input.tagline,
    input.description,
    input.content,
    input.category,
    JSON.stringify(input.techStack),
    input.liveUrl,
    input.githubUrl,
    input.gradient,
    input.featured ? 1 : 0,
    input.status
  );
  const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(Number(res.lastInsertRowid)) as Record<
    string,
    unknown
  >;
  return mapProjectRow(row);
}

export function updateProject(id: number, input: Partial<ProjectItem>): ProjectItem | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const current = mapProjectRow(existing);
  const merged = { ...current, ...input };
  db.prepare(`
    UPDATE projects
    SET slug = ?, title = ?, tagline = ?, description = ?, content = ?, category = ?, tech_stack = ?, live_url = ?, github_url = ?, gradient = ?, featured = ?, status = ?
    WHERE id = ?
  `).run(
    merged.slug,
    merged.title,
    merged.tagline,
    merged.description,
    merged.content,
    merged.category,
    JSON.stringify(merged.techStack),
    merged.liveUrl,
    merged.githubUrl,
    merged.gradient,
    merged.featured ? 1 : 0,
    merged.status,
    id
  );
  return getProjectBySlug(merged.slug);
}

export function deleteProject(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM projects WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function bumpProjectMetric(slug: string, metric: "views" | "likes"): ProjectItem | null {
  const db = getDb();
  const col = metric === "likes" ? "likes" : "views";
  db.prepare(`UPDATE projects SET ${col} = ${col} + 1 WHERE slug = ?`).run(slug);
  return getProjectBySlug(slug);
}

// --- Blogs ---
export function getBlogs(includeDrafts = false): BlogPost[] {
  const db = getDb();
  const sql = includeDrafts
    ? "SELECT * FROM blogs ORDER BY id DESC"
    : "SELECT * FROM blogs WHERE published = 1 ORDER BY id DESC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapBlogRow);
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM blogs WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapBlogRow(row) : null;
}

export function createBlog(
  input: Omit<BlogPost, "id" | "views" | "likes" | "createdAt" | "updatedAt">
): BlogPost {
  const db = getDb();
  const res = db
    .prepare(`
    INSERT INTO blogs (slug, title, excerpt, content, category, tags, read_time, published)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `)
    .run(
      input.slug,
      input.title,
      input.excerpt,
      input.content,
      input.category,
      JSON.stringify(input.tags),
      input.readTime,
      input.published ? 1 : 0
    );
  const row = db.prepare("SELECT * FROM blogs WHERE id = ?").get(Number(res.lastInsertRowid)) as Record<
    string,
    unknown
  >;
  return mapBlogRow(row);
}

export function updateBlog(id: number, input: Partial<BlogPost>): BlogPost | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM blogs WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const current = mapBlogRow(existing);
  const merged = { ...current, ...input };
  db.prepare(`
    UPDATE blogs
    SET slug = ?, title = ?, excerpt = ?, content = ?, category = ?, tags = ?, read_time = ?, published = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    merged.slug,
    merged.title,
    merged.excerpt,
    merged.content,
    merged.category,
    JSON.stringify(merged.tags),
    merged.readTime,
    merged.published ? 1 : 0,
    id
  );
  return getBlogBySlug(merged.slug);
}

export function deleteBlog(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM blogs WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function bumpBlogMetric(slug: string, metric: "views" | "likes"): BlogPost | null {
  const db = getDb();
  const col = metric === "likes" ? "likes" : "views";
  db.prepare(`UPDATE blogs SET ${col} = ${col} + 1 WHERE slug = ?`).run(slug);
  return getBlogBySlug(slug);
}

// --- Guestbook ---
export function getGuestbookEntries(): GuestbookEntry[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM guestbook ORDER BY id DESC LIMIT 100").all() as Record<
    string,
    unknown
  >[];
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    role: String(r.role || "Visitor"),
    mood: String(r.mood || "👋"),
    message: String(r.message),
    createdAt: String(r.created_at),
  }));
}

export function createGuestbookEntry(input: {
  name: string;
  role?: string;
  mood?: string;
  message: string;
}): GuestbookEntry {
  const db = getDb();
  const res = db
    .prepare("INSERT INTO guestbook (name, role, mood, message) VALUES (?, ?, ?, ?)")
    .run(input.name.trim(), (input.role || "Visitor").trim(), input.mood || "👋", input.message.trim());
  const row = db.prepare("SELECT * FROM guestbook WHERE id = ?").get(Number(res.lastInsertRowid)) as Record<
    string,
    unknown
  >;
  return {
    id: Number(row.id),
    name: String(row.name),
    role: String(row.role),
    mood: String(row.mood),
    message: String(row.message),
    createdAt: String(row.created_at),
  };
}

export function deleteGuestbookEntry(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM guestbook WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

// --- Contacts ---
export function getContactMessages(): ContactMessage[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM contacts ORDER BY id DESC").all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    email: String(r.email),
    subject: String(r.subject),
    budget: String(r.budget),
    message: String(r.message),
    status: (r.status as ContactMessage["status"]) || "unread",
    createdAt: String(r.created_at),
  }));
}

export function createContactMessage(input: {
  name: string;
  email: string;
  subject?: string;
  budget?: string;
  message: string;
}): ContactMessage {
  const db = getDb();
  const res = db
    .prepare("INSERT INTO contacts (name, email, subject, budget, message) VALUES (?, ?, ?, ?, ?)")
    .run(
      input.name.trim(),
      input.email.trim(),
      (input.subject || "Project Inquiry").trim(),
      (input.budget || "Flexible").trim(),
      input.message.trim()
    );
  const row = db.prepare("SELECT * FROM contacts WHERE id = ?").get(Number(res.lastInsertRowid)) as Record<
    string,
    unknown
  >;
  return {
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    subject: String(row.subject),
    budget: String(row.budget),
    message: String(row.message),
    status: (row.status as ContactMessage["status"]) || "unread",
    createdAt: String(row.created_at),
  };
}

export function updateContactStatus(id: number, status: ContactMessage["status"]): boolean {
  const db = getDb();
  const res = db.prepare("UPDATE contacts SET status = ? WHERE id = ?").run(status, id);
  return Number(res.changes) > 0;
}

export function deleteContactMessage(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM contacts WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function getAdminSummary() {
  const db = getDb();
  const projects = (db.prepare("SELECT COUNT(*) as c FROM projects").get() as { c: number }).c;
  const blogs = (db.prepare("SELECT COUNT(*) as c FROM blogs").get() as { c: number }).c;
  const guestbook = (db.prepare("SELECT COUNT(*) as c FROM guestbook").get() as { c: number }).c;
  const unreadMessages = (
    db.prepare("SELECT COUNT(*) as c FROM contacts WHERE status = 'unread'").get() as { c: number }
  ).c;
  const totalLikes = (
    db.prepare("SELECT COALESCE(SUM(likes), 0) as s FROM projects").get() as { s: number }
  ).s;
  return {
    siteViews: getSiteViews(),
    projects,
    blogs,
    guestbook,
    unreadMessages,
    totalLikes,
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
