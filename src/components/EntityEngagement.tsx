"use client";

import { useEffect, useState } from "react";
import { Eye, Heart } from "lucide-react";

export function EntityEngagement({
  endpoint,
  initialViews,
  initialLikes,
}: {
  endpoint: string;
  initialViews: number;
  initialLikes: number;
}) {
  const [views, setViews] = useState(initialViews);
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const key = `viewed_${endpoint}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "view" }),
      })
        .then((r) => r.json())
        .then((d) => {
          const item = d.project || d.blog;
          if (item?.views) setViews(item.views);
        })
        .catch(() => {});
    }
  }, [endpoint]);

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    try {
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      });
      if (res.ok) {
        const d = await res.json();
        const item = d.project || d.blog;
        if (item?.likes) setLikes(item.likes);
      }
    } catch {}
  };

  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-400">
        <Eye className="h-3.5 w-3.5 text-cyan-500" />
        {views} views
      </span>
      <button
        onClick={handleLike}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
          liked
            ? "border-rose-500/40 bg-rose-500/15 text-rose-500"
            : "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-rose-500/40 hover:text-rose-500"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${liked ? "fill-rose-500" : ""}`} />
        {likes} {liked ? "Liked" : "Appreciate"}
      </button>
    </div>
  );
}
