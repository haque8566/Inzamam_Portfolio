import { revalidatePath } from "next/cache";
import { createGuestbookEntry, deleteGuestbookEntry, getGuestbookEntries } from "@/lib/db";
import { jsonError, jsonOk, requireAdmin } from "@/lib/api-utils";

export async function GET() {
  return jsonOk({ entries: getGuestbookEntries() });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const role = String(body.role || "Visitor").trim();
    const mood = String(body.mood || "👋").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2 || name.length > 60) {
      return jsonError("Name must be between 2 and 60 characters.");
    }
    if (message.length < 3 || message.length > 400) {
      return jsonError("Message must be between 3 and 400 characters.");
    }

    const entry = createGuestbookEntry({ name, role, mood, message });
    revalidatePath("/guestbook");
    return jsonOk({ entry }, 201);
  } catch {
    return jsonError("Could not sign guestbook.", 400);
  }
}

export async function DELETE(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  const url = new URL(req.url);
  const id = Number(url.searchParams.get("id"));
  if (!id) return jsonError("Entry id is required");

  deleteGuestbookEntry(id);
  revalidatePath("/guestbook");
  return jsonOk({ deleted: true });
}
