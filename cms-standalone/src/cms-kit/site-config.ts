/**
 * Primary editorial / deployment site id stored on posts, categories, submissions, etc.
 *
 * Set `NEXT_PUBLIC_CMS_SITE_ID` per Firebase project / brand. Must stay in sync with Firestore
 * documents you query from public pages (`where("site","in",[…])`).
 */
export const CMS_SITE_ID = (process.env.NEXT_PUBLIC_CMS_SITE_ID ?? "default").trim();

/** Values for `where("site", "in", …)` on posts / vacancies (Firestore allows up to 10). */
export const POST_SITE_FIRESTORE_IN = [CMS_SITE_ID] as const;
