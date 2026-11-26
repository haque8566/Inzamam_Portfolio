import { revalidatePath } from "next/cache";
import { createProject, getProjects, slugify } from "@/lib/db";
import { jsonError, jsonOk, parseCsvList, requireAdmin } from "@/lib/api-utils";

export async function GET() {
  return jsonOk({ projects: getProjects() });
}

export async function POST(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    if (!title || !description) {
      return jsonError("Title and description are required");
    }

    const rawSlug = String(body.slug || "").trim();
    const slug = slugify(rawSlug || title) || `project-${Date.now()}`;

    const project = createProject({
      slug,
      title,
      tagline: String(body.tagline || "").trim(),
      description,
      content: String(body.content || description).trim(),
      category: String(body.category || "Full-Stack").trim(),
      techStack: parseCsvList(body.techStack),
      liveUrl: String(body.liveUrl || "").trim(),
      githubUrl: String(body.githubUrl || "").trim(),
      gradient: String(
        body.gradient || "from-emerald-500/20 via-cyan-500/15 to-blue-600/20"
      ),
      featured: Boolean(body.featured),
      status: String(body.status || "Production").trim(),
    });

    revalidatePath("/");
    revalidatePath("/projects");
    return jsonOk({ project }, 201);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create project";
    return jsonError(message, 400);
  }
}
