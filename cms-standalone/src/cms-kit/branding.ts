/**
 * Product copy + public hostname hints for the admin shell (no secrets).
 * Override via `NEXT_PUBLIC_*` when embedding this CMS in another website / brand.
 */
export const cmsBranding = {
  productName: process.env.NEXT_PUBLIC_CMS_PRODUCT_NAME ?? "Editorial CMS",
  shortTitle: process.env.NEXT_PUBLIC_CMS_SHORT_TITLE ?? "CMS",
  /** Shown next to the sidebar footer (e.g. `client.com`). */
  publicSiteHost: process.env.NEXT_PUBLIC_CMS_PUBLIC_HOST ?? "your-site.com",
  /** Optional dashboard intro line under the title. */
  dashboardBlurb:
    process.env.NEXT_PUBLIC_CMS_DASHBOARD_BLURB ??
    "Überblick über Beiträge, Themen und Formular-Eingänge.",
} as const;
