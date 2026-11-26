import { cookies } from "next/headers";
import {
  COOKIE_NAME,
  createSessionToken,
  getAdminPassword,
  isAdminAuthenticated,
} from "@/lib/auth";
import { getAdminSummary } from "@/lib/db";
import { jsonError, jsonOk } from "@/lib/api-utils";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return jsonOk({ authenticated: false });
  }
  return jsonOk({ authenticated: true, summary: getAdminSummary() });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { password?: string };
    const password = String(body.password || "");
    if (password !== getAdminPassword()) {
      return jsonError("Invalid admin password", 401);
    }

    const token = createSessionToken();
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return jsonOk({ authenticated: true, summary: getAdminSummary() });
  } catch {
    return jsonError("Invalid login request", 400);
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return jsonOk({ authenticated: false });
}
