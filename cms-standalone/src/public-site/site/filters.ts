import type { CategorySiteKey } from "@/cms/types/category-site";
import type { SiteKey } from "@/cms/types/site";
import type { PublicDeploymentSite } from "./keys";
import { CMS_SITE_ID, POST_SITE_FIRESTORE_IN } from "@/cms-kit/site-config";

export { POST_SITE_FIRESTORE_IN };

/**
 * Values for `where('site', 'in', …)` on **categories** (public listings).
 */
export const CATEGORY_SITE_FIRESTORE_IN = POST_SITE_FIRESTORE_IN;

/** @deprecated Use {@link POST_SITE_FIRESTORE_IN}. */
export const LEGACY_POST_SITE_FIRESTORE_IN = POST_SITE_FIRESTORE_IN;

/** @deprecated Use {@link CATEGORY_SITE_FIRESTORE_IN}. */
export const LEGACY_CATEGORY_SITE_FIRESTORE_IN = CATEGORY_SITE_FIRESTORE_IN;

export function visiblePostSiteKeysForDeployment(_deployment: PublicDeploymentSite): SiteKey[] {
  return [...POST_SITE_FIRESTORE_IN];
}

/** Stable tuple for `where('site', 'in', …)` on posts (max 10 entries in Firestore). */
export function visiblePostSitesInClause(_deployment: PublicDeploymentSite): typeof POST_SITE_FIRESTORE_IN {
  return POST_SITE_FIRESTORE_IN;
}

export function visibleCategorySiteKeysForDeployment(_deployment: PublicDeploymentSite): CategorySiteKey[] {
  return [...POST_SITE_FIRESTORE_IN];
}

/** Firestore `in` for category reads. */
export function visibleCategorySitesFirestoreInClause(): typeof CATEGORY_SITE_FIRESTORE_IN {
  return CATEGORY_SITE_FIRESTORE_IN;
}

export function allInsightsPostSitesInClause(): typeof POST_SITE_FIRESTORE_IN {
  return POST_SITE_FIRESTORE_IN;
}

export function isPostVisibleOnDeployment(postSite: SiteKey, _deployment: PublicDeploymentSite): boolean {
  return postSite === CMS_SITE_ID;
}

export function isCategoryVisibleOnDeployment(categorySite: CategorySiteKey, _deployment: PublicDeploymentSite): boolean {
  return categorySite === CMS_SITE_ID;
}
