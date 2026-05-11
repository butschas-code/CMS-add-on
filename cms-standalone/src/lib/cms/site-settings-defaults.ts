import { siteSettingsReplaceInputSchema } from "@/cms/schema/site-settings";
import type { SiteSettingsReplaceInput } from "@/cms/types/dto";
import type {
  SiteContactDetails,
  SiteFooterData,
  SiteSeoBlock,
  SiteSocialLink,
  SiteSwitchBarLink,
} from "@/cms/types/settings";
import { CMS_SITE_ID } from "@/cms-kit/site-config";
import { cmsBranding } from "@/cms-kit/branding";

export function emptyContact(): SiteContactDetails {
  return {
    businessName: null,
    email: null,
    phone: null,
    addressLines: [],
    headline: null,
  };
}

export function emptySeoBlock(): SiteSeoBlock {
  return {
    defaultTitle: null,
    defaultMetaDescription: null,
    titleSuffix: null,
    ogType: "website",
  };
}

export function createDefaultSiteSettings(): SiteSettingsReplaceInput {
  return siteSettingsReplaceInputSchema.parse({
    contactBySite: {},
    footer: { copyrightHtml: null, legalLinks: [], columns: [] },
    seoBySite: {},
    socialLinks: [],
    switchBarLinks: [],
  });
}

/** Merge Firestore row into the flat form model for the primary site id. */
export function mergeSiteSettingsForForm(loaded: SiteSettingsReplaceInput | null): SiteSettingsReplaceInput {
  const base = createDefaultSiteSettings();
  const pk = CMS_SITE_ID;

  const mergedContact = {
    ...emptyContact(),
    ...loaded?.contactBySite?.[pk],
    ...loaded?.contactBySite?.abexis,
    ...loaded?.contactBySite?.search,
  };

  const mergedSeo = {
    ...emptySeoBlock(),
    ...loaded?.seoBySite?.[pk],
    ...loaded?.seoBySite?.abexis,
    ...loaded?.seoBySite?.search,
  };

  if (!loaded) {
    return siteSettingsReplaceInputSchema.parse({
      ...base,
      contactBySite: { [pk]: mergedContact },
      seoBySite: { [pk]: mergedSeo },
    });
  }

  const footer: SiteFooterData = {
    copyrightHtml: loaded.footer?.copyrightHtml ?? null,
    legalLinks: [...(loaded.footer?.legalLinks ?? [])],
    columns: [...(loaded.footer?.columns ?? [])],
  };

  const contactBySite: SiteSettingsReplaceInput["contactBySite"] = {
    [pk]: mergedContact,
  };

  const seoBySite: SiteSettingsReplaceInput["seoBySite"] = {
    [pk]: mergedSeo,
  };

  const socialLinks: SiteSocialLink[] = [...(loaded.socialLinks ?? [])];
  const switchBarLinks: SiteSwitchBarLink[] = (loaded.switchBarLinks ?? []).map((l) => ({
    ...l,
    site: pk,
  }));

  return siteSettingsReplaceInputSchema.parse({
    contactBySite,
    footer,
    defaultSeo: loaded.defaultSeo,
    seoBySite,
    socialLinks,
    switchBarLinks,
  });
}

/** Human label for the configured public site (hostname). */
export function deploymentSiteLabel(): string {
  return cmsBranding.publicSiteHost;
}
