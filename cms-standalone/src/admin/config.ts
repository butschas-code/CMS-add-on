/**
 * Admin UI metadata (no secrets). Brand strings come from {@link import("@/cms-kit/branding").cmsBranding}.
 */
import { cmsBranding } from "@/cms-kit/branding";

export const CMS_ADMIN = {
  name: cmsBranding.productName,
  shortTitle: cmsBranding.shortTitle,
} as const;
