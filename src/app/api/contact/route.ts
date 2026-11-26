import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages,
  updateContactStatus,
} from "@/lib/db";
import { jsonError, jsonOk, requireAdmin } from "@/lib/api-utils";
import type { ContactMessage } from "@/lib/types";

export async function GET() {
  const unauth = await requireAdmin();
  if (unauth) return unauth;
  return jsonOk({ messages: getContactMessages() });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "Project Inquiry").trim();
    const budget = String(body.budget || "Flexible").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2) return jsonError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonError("Please enter a valid email address.");
    }
    if (message.length < 10) {
      return jsonError("Please write a short message (at least 10 characters).");
    }

    const saved = createContactMessage({ name, email, subject, budget, message });
    return jsonOk({ message: saved, ok: true }, 201);
  } catch {
    return jsonError("Failed to submit message.", 400);
  }
}

export async function PATCH(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  const body = (await req.json()) as { id?: number; status?: ContactMessage["status"] };
  if (!body.id || !body.status) return jsonError("id and status are required");

  updateContactStatus(Number(body.id), body.status);
  return jsonOk({ ok: true });
}

export async function DELETE(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  const url = new URL(req.url);
  const id = Number(url.searchParams.get("id"));
  if (!id) return jsonError("Message id is required");

  deleteContactMessage(id);
  return jsonOk({ deleted: true });
}
