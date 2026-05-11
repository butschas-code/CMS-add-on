/**
 * **SiteKey** : editorial routing (`posts.site`, `categories.site`, vacancies, switch-bar metadata).
 * Configure the concrete value with `NEXT_PUBLIC_CMS_SITE_ID` (see `@/cms-kit/site-config`).
 */
export type SiteKey = string;

export type DeploymentSiteKey = string;

/** @deprecated Prefer `SiteKey`. */
export type CmsSiteId = SiteKey;

/** @deprecated Prefer `DeploymentSiteKey`. */
export type CmsDeploymentSite = DeploymentSiteKey;
