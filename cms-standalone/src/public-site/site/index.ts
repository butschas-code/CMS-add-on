/**
 * ## Public deployment context
 *
 * **Resolve deployment:** `await getResolvedPublicDeploymentSite()` → {@link CMS_SITE_ID}.
 *
 * **Query posts / categories:** `visiblePostSitesInClause` uses `site in [CMS_SITE_ID]`.
 */

export type { PublicDeploymentSite } from "./keys";
export type { SiteKey } from "./keys";
export type { CategorySiteKey } from "./keys";

export {
  getDeploymentSiteFromEnv,
  getResolvedPublicDeploymentSite,
  resolveDeploymentSiteFromHost,
} from "./resolve";

export {
  CATEGORY_SITE_FIRESTORE_IN,
  POST_SITE_FIRESTORE_IN,
  LEGACY_CATEGORY_SITE_FIRESTORE_IN,
  LEGACY_POST_SITE_FIRESTORE_IN,
  isCategoryVisibleOnDeployment,
  isPostVisibleOnDeployment,
  visibleCategorySiteKeysForDeployment,
  visibleCategorySitesFirestoreInClause,
  visiblePostSiteKeysForDeployment,
  visiblePostSitesInClause,
  allInsightsPostSitesInClause,
} from "./filters";
