import { revalidatePath } from "next/cache";
import { bumpBlogMetric, deleteBlog, getBlogBySlug, slugify, updateBlog } from "@/lib/db";
import { jsonError, jsonOk, parseCsvList, requireAdmin } from "@/lib/api-utils";

export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const blog = getBlogBySlug(slug);
  if (!blog) return jsonError("Article not found", 404);
  return jsonOk({ blog });
}

export async function PATCH(req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  try {
    const body = (await req.json()) as Record<string, unknown>;
    if (body.action === "like" || body.action === "view") {
      const updated = bumpBlogMetric(slug, body.action === "like" ? "likes" : "views");
      if (!updated) return jsonError("Article not found", 404);
      revalidatePath("/blogs");
      revalidatePath(`/blogs/${slug}`);
      return jsonOk({ blog: updated });
    }

    const unauth = await requireAdmin();
    if (unauth) return unauth;

    const existing = getBlogBySlug(slug);
    if (!existing) return jsonError("Article not found", 404);

    const updated = updateBlog(existing.id, {
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      slug: body.slug ? slugify(String(body.slug)) : existing.slug,
      excerpt: body.excerpt !== undefined ? String(body.excerpt).trim() : existing.excerpt,
      content: body.content !== undefined ? String(body.content).trim() : existing.content,
      category: body.category !== undefined ? String(body.category).trim() : existing.category,
      tags: body.tags !== undefined ? parseCsvList(body.tags) : existing.tags,
      readTime: body.readTime !== undefined ? String(body.readTime).trim() : existing.readTime,
      published: body.published !== undefined ? Boolean(body.published) : existing.published,
    });

    revalidatePath("/");
    revalidatePath("/blogs");
    revalidatePath(`/blogs/${slug}`);
    return jsonOk({ blog: updated });
  } catch {
    return jsonError("Invalid request", 400);
  }
}

export async function DELETE(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  const { slug } = await context.params;
  const existing = getBlogBySlug(slug);
  if (!existing) return jsonError("Article not found", 404);

  deleteBlog(existing.id);
  revalidatePath("/");
  revalidatePath("/blogs");
  return jsonOk({ deleted: true });
}
