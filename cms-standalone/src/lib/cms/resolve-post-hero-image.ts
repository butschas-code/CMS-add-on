import { CMS_SITE_ID } from "@/cms-kit/site-config";

/** Neutral editorial fallback when a post has no absolute hero URL (override via env). */
function fallbackHeroUrl(seed: number): string {
  const custom = process.env.NEXT_PUBLIC_CMS_PLACEHOLDER_IMAGE_URL?.trim();
  if (custom) return custom;
  const pool = [
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  ];
  return pool[seed % pool.length]!;
}

/**
 * Deterministic index for fallback covers when no CMS hero URL exists (stable per id/slug).
 */
function stablePoolIndexForPost(post: { id: string; slug: string }): number {
  const s = `${CMS_SITE_ID}\0${post.id}\0${post.slug}`;
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

/**
 * Resolves a URL suitable for `next/image` and hero surfaces:
 * Uses CMS `heroImageUrl` when it looks like an absolute URL (after minor normalization).
 */
export function resolvePostHeroImageUrl(post: { heroImageUrl: string | null; id: string; slug: string }): string {
  const u = post.heroImageUrl?.trim();
  if (u) {
    if (/^https?:\/\//i.test(u)) {
      if (u.startsWith("http://files.designer.hoststar.ch")) {
        return `https://${u.slice("http://".length)}`;
      }
      return u;
    }
    if (u.startsWith("//") && u.length > 2) {
      return `https:${u}`;
    }
  }
  return fallbackHeroUrl(stablePoolIndexForPost(post));
}
