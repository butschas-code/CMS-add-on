import type { PublicDeploymentSite } from "./keys";
import { headers } from "next/headers";
import { CMS_SITE_ID } from "@/cms-kit/site-config";

/**
 * Deployment key from env (`NEXT_PUBLIC_CMS_SITE_ID`, default `default`).
 */
export function getDeploymentSiteFromEnv(): PublicDeploymentSite {
  return CMS_SITE_ID;
}

/**
 * Request-aware resolution : aligns with {@link getDeploymentSiteFromEnv}.
 */
export async function getResolvedPublicDeploymentSite(): Promise<PublicDeploymentSite> {
  try {
    await headers();
  } catch {
    /* `headers()` unavailable outside a request */
  }
  return CMS_SITE_ID;
}

/** @deprecated Host sniffing removed : single deployment per build. */
export function resolveDeploymentSiteFromHost(_host: string | null | undefined): PublicDeploymentSite | null {
  return null;
}
