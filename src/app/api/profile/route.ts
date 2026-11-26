import { revalidatePath } from "next/cache";
import { getProfile, updateProfile } from "@/lib/db";
import { jsonError, jsonOk, requireAdmin } from "@/lib/api-utils";
import type { ProfileData } from "@/lib/types";

export async function GET() {
  return jsonOk({ profile: getProfile() });
}

export async function PUT(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  try {
    const body = (await req.json()) as Partial<ProfileData>;
    const updated = updateProfile(body);
    revalidatePath("/", "layout");
    return jsonOk({ profile: updated });
  } catch {
    return jsonError("Invalid profile payload", 400);
  }
}
