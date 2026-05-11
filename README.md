# CMS Standalone

Standalone Firebase-backed editorial CMS extracted from the **Abexis** codebase. Deploy as its own Next.js app (`cms-standalone/`) or merge pieces into an existing site.

**Team onboarding (step-by-step, Firebase, env vars, public site wiring):** see **[TEAM_GUIDE.md](./TEAM_GUIDE.md)**.

## What ships

- **Admin UI** at `/admin` (posts, authors, categories, media, vacancies, submissions, settings).
- **Public HTTP APIs** under `/api/cms/v1/*` for published posts and form intakes (same contracts as before).
- **Configurable branding / site id** via [`cms-kit`](cms-standalone/src/cms-kit) (`NEXT_PUBLIC_CMS_*`).

## Quick start

From the **repository root** (after `git clone`), you can use either:

```bash
cd cms-standalone && npm install && cp .env.example .env.local
```

Then edit `.env.local` (Firebase keys + `NEXT_PUBLIC_CMS_SITE_ID`), and run:

```bash
npm run dev
```

Or step by step:

```bash
cd cms-standalone
cp .env.example .env.local
# Fill Firebase keys + NEXT_PUBLIC_CMS_SITE_ID
npm install
npm run dev
```

Open `/admin/login`. Deploy Firestore / Storage rules from this folder (`firestore.rules`, `storage.rules`) against your Firebase project.

## Customizing for another client

| Goal | Where |
|------|--------|
| Primary Firestore `site` column | `NEXT_PUBLIC_CMS_SITE_ID` (`src/cms-kit/site-config.ts`) |
| Product name, dashboard copy, hostname hints | `NEXT_PUBLIC_CMS_PRODUCT_NAME`, `NEXT_PUBLIC_CMS_PUBLIC_HOST`, `NEXT_PUBLIC_CMS_DASHBOARD_BLURB` (`src/cms-kit/branding.ts`) |
| Sidebar destinations / permissions | `src/components/admin/admin-navigation.ts` |
| Route prefixes | `src/admin/paths.ts` |

### Embedding in an existing Next.js repo

1. Copy `cms-standalone/src` subsets into your app (`cms`, `components/admin`, `components/auth`, `components/cms`, `firebase`, `lib/cms`, `public-site`, `admin`, `cms-kit`).
2. Mount routes under `app/admin/…` and `app/api/cms/…` (same layout as this template).
3. Ensure `tsconfig` paths map `@/*` to your source root (or rewrite imports).
4. Align **one** Firebase project and reuse Auth/Firestore/Storage env vars.

## Legacy JSON blog scrape

This standalone bundle **does not** ship marketing fixtures (`blog-posts.json`). The legacy importer expects `data/legacy-abexis-posts.json` if you enable that admin screen — add your own file + authenticated route pattern.

## License / attribution

Derived from the Abexis internal CMS module; adapt notices per your engagement with clients.
