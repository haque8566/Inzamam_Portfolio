"use client";

import { useCallback, useState } from "react";
import {
  BookOpen,
  Briefcase,
  Check,
  Eye,
  Heart,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  MessageSquareHeart,
  Plus,
  Trash2,
  User,
} from "lucide-react";
import type {
  BlogPost,
  ContactMessage,
  GuestbookEntry,
  ProfileData,
  ProjectItem,
} from "@/lib/types";

type Tab = "profile" | "projects" | "blogs" | "inbox" | "guestbook";

interface Summary {
  siteViews: number;
  projects: number;
  blogs: number;
  guestbook: number;
  unreadMessages: number;
  totalLikes: number;
}

const inputCls =
  "w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/80 px-3.5 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:border-emerald-500 focus:outline-none";

interface AdminInitialData {
  summary: Summary;
  profile: ProfileData;
  projects: ProjectItem[];
  blogs: BlogPost[];
  messages: ContactMessage[];
  guestbook: GuestbookEntry[];
}

export function AdminDashboard({
  initialAuthed,
  initialData,
}: {
  initialAuthed: boolean;
  initialData?: AdminInitialData | null;
}) {
  const [authed, setAuthed] = useState(initialAuthed);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<Tab>("profile");
  const [summary, setSummary] = useState<Summary | null>(initialData?.summary ?? null);
  const [profile, setProfile] = useState<ProfileData | null>(initialData?.profile ?? null);
  const [projects, setProjects] = useState<ProjectItem[]>(initialData?.projects ?? []);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialData?.blogs ?? []);
  const [messages, setMessages] = useState<ContactMessage[]>(initialData?.messages ?? []);
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>(initialData?.guestbook ?? []);
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);

  // New project form
  const [projForm, setProjForm] = useState({
    title: "",
    tagline: "",
    category: "Full-Stack",
    status: "Production",
    techStack: "Next.js, TypeScript, Tailwind CSS",
    liveUrl: "",
    githubUrl: "",
    description: "",
    content: "",
    featured: true,
  });

  // New blog form
  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "Engineering",
    tags: "Next.js, Architecture",
    excerpt: "",
    content: "",
    published: true,
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const loadAllData = useCallback(async () => {
    const [authRes, profRes, projRes, blogRes, msgRes, guestRes] = await Promise.all([
      fetch("/api/admin/auth").then((r) => r.json()),
      fetch("/api/profile").then((r) => r.json()),
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/blogs?all=1").then((r) => r.json()),
      fetch("/api/contact").then((r) => r.json()),
      fetch("/api/guestbook").then((r) => r.json()),
    ]);
    if (authRes.summary) setSummary(authRes.summary);
    if (profRes.profile) setProfile(profRes.profile);
    if (projRes.projects) setProjects(projRes.projects);
    if (blogRes.blogs) setBlogs(blogRes.blogs);
    if (msgRes.messages) setMessages(msgRes.messages);
    if (guestRes.entries) setGuestbook(guestRes.entries);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid password");
      } else {
        setAuthed(true);
        setPassword("");
        await loadAllData();
      }
    } catch {
      setAuthError("Network error");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (res.ok) showToast("Profile updated across the whole site!");
    } finally {
      setSaving(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projForm),
      });
      if (res.ok) {
        setProjForm({
          title: "",
          tagline: "",
          category: "Full-Stack",
          status: "Production",
          techStack: "Next.js, TypeScript, Tailwind CSS",
          liveUrl: "",
          githubUrl: "",
          description: "",
          content: "",
          featured: true,
        });
        await loadAllData();
        showToast("Project published!");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (slug: string) => {
    await fetch(`/api/projects/${slug}`, { method: "DELETE" });
    await loadAllData();
    showToast("Project deleted.");
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogForm),
      });
      if (res.ok) {
        setBlogForm({
          title: "",
          category: "Engineering",
          tags: "Next.js, Architecture",
          excerpt: "",
          content: "",
          published: true,
        });
        await loadAllData();
        showToast("Article published!");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (slug: string) => {
    await fetch(`/api/blogs/${slug}`, { method: "DELETE" });
    await loadAllData();
    showToast("Article deleted.");
  };

  const updateMsgStatus = async (id: number, status: ContactMessage["status"]) => {
    await fetch("/api/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await loadAllData();
  };

  const deleteMsg = async (id: number) => {
    await fetch(`/api/contact?id=${id}`, { method: "DELETE" });
    await loadAllData();
    showToast("Message deleted.");
  };

  const deleteGuestEntry = async (id: number) => {
    await fetch(`/api/guestbook?id=${id}`, { method: "DELETE" });
    await loadAllData();
    showToast("Guestbook entry removed.");
  };

  if (!authed) {
    return (
      <div className="mx-auto max-w-md px-4 pt-36 pb-20">
        <form
          onSubmit={handleLogin}
          className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-[#0e1017] p-8 shadow-xl space-y-5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Admin CMS Sign In</h1>
            <p className="text-xs text-zinc-500">
              Edit your name, bio, projects, blog articles, and view contact inquiries.
              Default local password: <code className="text-emerald-500">admin123</code> (set <code className="text-cyan-500">ADMIN_PASSWORD</code> in <code className="text-cyan-500">.env</code>).
            </p>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className={inputCls}
          />
          {authError && <p className="text-xs text-rose-500">{authError}</p>}
          <button
            disabled={authLoading}
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-2.5 text-sm font-semibold text-zinc-950 hover:brightness-110 transition"
          >
            {authLoading ? "Verifying..." : "Unlock Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-32 pb-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white">
            Portfolio Admin CMS
          </h1>
          <p className="text-sm text-zinc-500">
            Changes persist immediately to SQLite and revalidate across all pages.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              {toast}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-rose-500/40 hover:text-rose-500 transition"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Analytics cards */}
      {summary && (
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {[
            { label: "Total Views", val: summary.siteViews, icon: Eye },
            { label: "Projects", val: summary.projects, icon: Briefcase },
            { label: "Articles", val: summary.blogs, icon: BookOpen },
            { label: "Unread Inbox", val: summary.unreadMessages, icon: Inbox },
            { label: "Project Likes", val: summary.totalLikes, icon: Heart },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-4"
              >
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{stat.label}</span>
                  <Icon className="h-4 w-4 text-emerald-500" />
                </div>
                <div className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">
                  {stat.val}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        {[
          { id: "profile", label: "Profile & Bio", icon: User },
          { id: "projects", label: `Projects (${projects.length})`, icon: Briefcase },
          { id: "blogs", label: `Blogs (${blogs.length})`, icon: BookOpen },
          { id: "inbox", label: `Inbox (${messages.length})`, icon: Inbox },
          { id: "guestbook", label: `Guestbook (${guestbook.length})`, icon: MessageSquareHeart },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as Tab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-emerald-500 text-zinc-950"
                  : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-emerald-500/40"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* PROFILE TAB */}
      {tab === "profile" && profile && (
        <form
          onSubmit={saveProfile}
          className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-6 space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Big Hero Display Word</label>
              <input
                value={profile.heroWord || ""}
                onChange={(e) => setProfile({ ...profile, heroWord: e.target.value })}
                placeholder="e.g. TARIQ / YOURNAME"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Navbar Title</label>
              <input
                value={profile.brand}
                onChange={(e) => setProfile({ ...profile, brand: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Primary Role</label>
              <input
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Email</label>
              <input
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Phone</label>
              <input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Location</label>
              <input
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">GitHub URL</label>
              <input
                value={profile.githubUrl}
                onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">LinkedIn URL</label>
              <input
                value={profile.linkedinUrl}
                onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Instagram URL</label>
              <input
                value={profile.instagramUrl || ""}
                onChange={(e) => setProfile({ ...profile, instagramUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">LeetCode URL</label>
              <input
                value={profile.leetcodeUrl || ""}
                onChange={(e) => setProfile({ ...profile, leetcodeUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Years Experience</label>
              <input
                value={profile.yearsExp}
                onChange={(e) => setProfile({ ...profile, yearsExp: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Projects Shipped</label>
              <input
                value={profile.projectsCount}
                onChange={(e) => setProfile({ ...profile, projectsCount: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-500">Clients Count</label>
              <input
                value={profile.clientsCount}
                onChange={(e) => setProfile({ ...profile, clientsCount: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Hero Tagline</label>
            <input
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Short Bio</label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-500">Extended About &amp; Resume Summary</label>
            <textarea
              rows={4}
              value={profile.extendedBio}
              onChange={(e) => setProfile({ ...profile, extendedBio: e.target.value })}
              className={inputCls}
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              id="avail-toggle"
              type="checkbox"
              checked={profile.availability}
              onChange={(e) => setProfile({ ...profile, availability: e.target.checked })}
              className="h-4 w-4 accent-emerald-500"
            />
            <label htmlFor="avail-toggle" className="text-sm text-zinc-700 dark:text-zinc-300">
              Show &quot;Available for work&quot; live badge
            </label>
          </div>

          <button
            disabled={saving}
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-zinc-950"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Profile Changes
          </button>
        </form>
      )}

      {/* PROJECTS TAB */}
      {tab === "projects" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateProject}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-6 space-y-4 h-fit"
          >
            <h2 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-emerald-500" />
              Add New Project
            </h2>
            <input
              required
              placeholder="Project title"
              value={projForm.title}
              onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
              className={inputCls}
            />
            <input
              placeholder="Short tagline"
              value={projForm.tagline}
              onChange={(e) => setProjForm({ ...projForm, tagline: e.target.value })}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Category (e.g. Full-Stack)"
                value={projForm.category}
                onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Status (e.g. Production)"
                value={projForm.status}
                onChange={(e) => setProjForm({ ...projForm, status: e.target.value })}
                className={inputCls}
              />
            </div>
            <input
              placeholder="Tech stack (comma-separated)"
              value={projForm.techStack}
              onChange={(e) => setProjForm({ ...projForm, techStack: e.target.value })}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Live Demo URL"
                value={projForm.liveUrl}
                onChange={(e) => setProjForm({ ...projForm, liveUrl: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="GitHub URL"
                value={projForm.githubUrl}
                onChange={(e) => setProjForm({ ...projForm, githubUrl: e.target.value })}
                className={inputCls}
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Summary description"
              value={projForm.description}
              onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
              className={inputCls}
            />
            <textarea
              rows={4}
              placeholder="Full case study (Markdown supported)"
              value={projForm.content}
              onChange={(e) => setProjForm({ ...projForm, content: e.target.value })}
              className={inputCls}
            />
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <input
                type="checkbox"
                checked={projForm.featured}
                onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })}
                className="accent-emerald-500"
              />
              Feature on Home page
            </label>
            <button
              disabled={saving}
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-2.5 text-xs font-semibold text-zinc-950"
            >
              Publish Project
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-4"
              >
                <div>
                  <div className="font-bold text-sm text-zinc-900 dark:text-white">
                    {p.title} {p.featured && <span className="ml-1 text-[10px] text-emerald-500">★ Featured</span>}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {p.category} · {p.views} views · {p.likes} likes
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteProject(p.slug)}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-2 text-zinc-500 hover:border-rose-500/40 hover:text-rose-500 transition"
                  aria-label="Delete project"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BLOGS TAB */}
      {tab === "blogs" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateBlog}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-6 space-y-4 h-fit"
          >
            <h2 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-emerald-500" />
              Write New Article
            </h2>
            <input
              required
              placeholder="Article title"
              value={blogForm.title}
              onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Category"
                value={blogForm.category}
                onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Tags (comma-separated)"
                value={blogForm.tags}
                onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                className={inputCls}
              />
            </div>
            <textarea
              required
              rows={2}
              placeholder="Short excerpt"
              value={blogForm.excerpt}
              onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
              className={inputCls}
            />
            <textarea
              required
              rows={6}
              placeholder="Article content (Markdown supported)"
              value={blogForm.content}
              onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
              className={inputCls}
            />
            <button
              disabled={saving}
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 py-2.5 text-xs font-semibold text-zinc-950"
            >
              Publish Article
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {blogs.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-4"
              >
                <div>
                  <div className="font-bold text-sm text-zinc-900 dark:text-white">{b.title}</div>
                  <div className="text-xs text-zinc-500">
                    {b.category} · {b.readTime} · {b.views} views
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteBlog(b.slug)}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-2 text-zinc-500 hover:border-rose-500/40 hover:text-rose-500 transition"
                  aria-label="Delete blog"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INBOX TAB */}
      {tab === "inbox" && (
        <div className="space-y-3">
          {messages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center text-sm text-zinc-500">
              No contact messages yet. Submissions from the Contact form appear here.
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white">{m.name}</span>{" "}
                    <span className="text-xs text-zinc-500">({m.email})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-500">
                      {m.budget}
                    </span>
                    <select
                      value={m.status}
                      onChange={(e) =>
                        updateMsgStatus(m.id, e.target.value as ContactMessage["status"])
                      }
                      className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-transparent px-2 py-1 text-xs"
                    >
                      <option value="unread">Unread</option>
                      <option value="read">Read</option>
                      <option value="replied">Replied</option>
                    </select>
                    <button
                      onClick={() => deleteMsg(m.id)}
                      className="rounded-lg p-1.5 text-zinc-500 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {m.subject}
                </p>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">{m.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* GUESTBOOK TAB */}
      {tab === "guestbook" && (
        <div className="space-y-3">
          {guestbook.map((g) => (
            <div
              key={g.id}
              className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#0e1017]/90 p-4"
            >
              <div>
                <div className="font-bold text-sm text-zinc-900 dark:text-white">
                  {g.mood} {g.name} <span className="font-normal text-xs text-zinc-500">· {g.role}</span>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{g.message}</p>
              </div>
              <button
                onClick={() => deleteGuestEntry(g.id)}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-2 text-zinc-500 hover:text-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
