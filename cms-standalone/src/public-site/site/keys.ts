import type { CategorySiteKey } from "@/cms/types/category-site";
import type { SiteKey } from "@/cms/types/site";

/** Deployment / build scope : mirrors {@link import("@/cms-kit/site-config").CMS_SITE_ID}. */
export type PublicDeploymentSite = SiteKey;

export type { SiteKey, CategorySiteKey };
