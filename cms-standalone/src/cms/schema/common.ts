import { z } from "zod";
import { CMS_SITE_ID } from "@/cms-kit/site-config";

const siteKeyString = z.string().trim().min(1).max(80);

/** `posts.site` / vacancies */
export const siteKeySchema = siteKeyString.default(CMS_SITE_ID);
/** `categories.site` */
export const categorySiteKeySchema = siteKeyString.default(CMS_SITE_ID);
/** Submissions + deployment hints */
export const deploymentSiteKeySchema = siteKeyString.default(CMS_SITE_ID);

export const postStatusSchema = z.enum(["draft", "published", "archived"]);
export const submissionStatusSchema = z.enum(["new", "reviewed", "archived", "spam"]);
export const submissionTypeSchema = z.enum([
  "contact",
  "executive_search",
  "application",
  "newsletter",
  "generic",
]);
export const appUserRoleSchema = z.enum(["admin", "editor", "viewer"]);

export const idString = z.string().trim().min(1).max(128);
export const slugSegment = z
  .string()
  .trim()
  .min(1)
  .max(200)
  .regex(/^[\p{L}\p{N}]+(?:[-_/][\p{L}\p{N}]+)*$/u, "Slug: Buchstaben/Zahlen, optional mit Bindestrich");

/** ISO-like timestamps from our mappers (avoid overly strict RFC3339 parsing). */
export const isoDateString = z.string().min(10).max(40);
