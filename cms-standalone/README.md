# CMS Standalone (Next.js app)

From **repository root**: `cd cms-standalone && npm install && cp .env.example .env.local` — then edit `.env.local` and:

```bash
npm run dev
```

If you are **already inside** `cms-standalone/`:

```bash
cp .env.example .env.local   # fill in Firebase + NEXT_PUBLIC_CMS_*
npm install
npm run dev
```

Open **`/admin`**.

**Full team setup guide** (Firebase console, env vars, embedding in other sites, APIs):  
→ [../TEAM_GUIDE.md](../TEAM_GUIDE.md)
