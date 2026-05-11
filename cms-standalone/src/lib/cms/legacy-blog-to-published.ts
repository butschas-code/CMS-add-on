import type { PublishedPostWithId } from "@/public-site/cms/published-post";

/**
 * This standalone CMS bundle does not ship scraped legacy JSON (`blog-posts.json`).
 * If you migrate content from Abexis, copy those loaders back into your host project or ingest via Firestore.
 */
export function legacyBlogPostToPublished(_legacyRow: unknown): PublishedPostWithId {
  throw new Error("[cms-standalone] legacyBlogPostToPublished is not available (no bundled legacy dataset).");
}

/** Empty fallback when Admin/Web SDK reads succeed — avoids coupling to marketing-site fixtures. */
export function listLegacyPublishedPostsAsCms(_limit: number): PublishedPostWithId[] {
  return [];
}
