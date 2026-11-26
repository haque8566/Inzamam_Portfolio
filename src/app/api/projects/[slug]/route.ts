import { revalidatePath } from "next/cache";
import {
  bumpProjectMetric,
  deleteProject,
  getProjectBySlug,
  slugify,
  updateProject,
} from "@/lib/db";
import { jsonError, jsonOk, parseCsvList, requireAdmin } from "@/lib/api-utils";

export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const project = getProjectBySlug(slug);
  if (!project) return jsonError("Project not found", 404);
  return jsonOk({ project });
}

export async function PATCH(req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  try {
    const body = (await req.json()) as Record<string, unknown>;
    if (body.action === "like" || body.action === "view") {
      const updated = bumpProjectMetric(slug, body.action === "like" ? "likes" : "views");
      if (!updated) return jsonError("Project not found", 404);
      revalidatePath("/");
      revalidatePath("/projects");
      revalidatePath(`/projects/${slug}`);
      return jsonOk({ project: updated });
    }

    const unauth = await requireAdmin();
    if (unauth) return unauth;

    const existing = getProjectBySlug(slug);
    if (!existing) return jsonError("Project not found", 404);

    const updated = updateProject(existing.id, {
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      slug: body.slug ? slugify(String(body.slug)) : existing.slug,
      tagline: body.tagline !== undefined ? String(body.tagline).trim() : existing.tagline,
      description:
        body.description !== undefined ? String(body.description).trim() : existing.description,
      content: body.content !== undefined ? String(body.content).trim() : existing.content,
      category: body.category !== undefined ? String(body.category).trim() : existing.category,
      techStack: body.techStack !== undefined ? parseCsvList(body.techStack) : existing.techStack,
      liveUrl: body.liveUrl !== undefined ? String(body.liveUrl).trim() : existing.liveUrl,
      githubUrl: body.githubUrl !== undefined ? String(body.githubUrl).trim() : existing.githubUrl,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
      status: body.status !== undefined ? String(body.status).trim() : existing.status,
    });

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    return jsonOk({ project: updated });
  } catch {
    return jsonError("Invalid request", 400);
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  const { slug } = await context.params;
  const existing = getProjectBySlug(slug);
  if (!existing) return jsonError("Project not found", 404);

  deleteProject(existing.id);
  revalidatePath("/");
  revalidatePath("/projects");
  return jsonOk({ deleted: true });
}
