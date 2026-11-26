import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { createBlog, getBlogs, slugify } from "@/lib/db";
import { jsonError, jsonOk, parseCsvList, requireAdmin } from "@/lib/api-utils";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeDrafts = url.searchParams.get("all") === "1" && (await isAdminAuthenticated());
  return jsonOk({ blogs: getBlogs(includeDrafts) });
}

export async function POST(req: Request) {
  const unauth = await requireAdmin();
  if (unauth) return unauth;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const title = String(body.title || "").trim();
    const excerpt = String(body.excerpt || "").trim();
    const content = String(body.content || "").trim();

    if (!title || !excerpt || !content) {
      return jsonError("Title, excerpt, and content are required");
    }

    const rawSlug = String(body.slug || "").trim();
    const slug = slugify(rawSlug || title) || `post-${Date.now()}`;
    const wordCount = content.split(/\s+/).filter(Boolean).length;
    const readTime = String(body.readTime || `${Math.max(1, Math.ceil(wordCount / 200))} min read`);

    const blog = createBlog({
      slug,
      title,
      excerpt,
      content,
      category: String(body.category || "Engineering").trim(),
      tags: parseCsvList(body.tags),
      readTime,
      published: body.published !== false,
    });

    revalidatePath("/");
    revalidatePath("/blogs");
    return jsonOk({ blog }, 201);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create blog post";
    return jsonError(message, 400);
  }
}
