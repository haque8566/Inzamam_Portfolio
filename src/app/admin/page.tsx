import { Suspense } from "react";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getAdminSummary,
  getBlogs,
  getContactMessages,
  getGuestbookEntries,
  getProfile,
  getProjects,
} from "@/lib/db";
import { AdminDashboard } from "@/components/AdminDashboard";

async function AdminContent() {
  await connection();
  const authed = await isAdminAuthenticated();
  const initialData = authed
    ? {
        summary: getAdminSummary(),
        profile: getProfile(),
        projects: getProjects(false),
        blogs: getBlogs(true),
        messages: getContactMessages(),
        guestbook: getGuestbookEntries(),
      }
    : null;

  return <AdminDashboard initialAuthed={authed} initialData={initialData} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-zinc-500">Loading admin console...</div>}>
      <AdminContent />
    </Suspense>
  );
}
