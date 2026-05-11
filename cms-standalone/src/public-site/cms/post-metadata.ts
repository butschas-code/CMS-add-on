import type { Metadata } from "next";
import { cmsBranding } from "@/cms-kit/branding";
import { resolvePostHeroImageUrl } from "@/lib/cms/resolve-post-hero-image";
import type { PublishedPostWithId } from "@/public-site/cms/published-post";

/**
 * SEO + Open Graph (+ Twitter card) for a CMS blog post.
 * Relies on root `metadataBase` for relative path resolution.
 */
export function buildCmsPostMetadata(post: PublishedPostWithId, path: string): Metadata {
  const title = (post.seoTitle?.trim() || post.title || "Insights").trim() || "Insights";
  const description = (post.seoDescription?.trim() || post.excerpt?.trim() || "").trim() || undefined;
  let hero: string | undefined;
  try {
    hero = resolvePostHeroImageUrl(post);
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
      (cmsBranding.publicSiteHost.startsWith("http")
        ? cmsBranding.publicSiteHost
        : `https://${cmsBranding.publicSiteHost}`);
    new URL(hero, base);
  } catch {
    hero = undefined;
  }

  const md: Metadata = {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };

  if (hero) {
    const heroAlt = (post.heroImageAlt?.trim() || title).trim();
    md.openGraph = {
      ...md.openGraph,
      images: [{ url: hero, alt: heroAlt }],
    };
    md.twitter = {
      ...md.twitter,
      images: [hero],
    };
  }

  return md;
}
