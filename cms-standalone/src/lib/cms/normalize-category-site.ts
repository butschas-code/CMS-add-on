import type { CategorySiteKey } from "@/cms/types/category-site";
import { CMS_SITE_ID } from "@/cms-kit/site-config";
import { cmsBranding } from "@/cms-kit/branding";

/** Maps Firestore / legacy values to the canonical primary site id. */
export function normalizeCategorySite(_raw: string | undefined | null): CategorySiteKey {
  return CMS_SITE_ID;
}

export function categorySiteLabel(_key: CategorySiteKey): string {
  return cmsBranding.publicSiteHost;
}
