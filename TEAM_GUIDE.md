# CMS für neue Websites — Team-Anleitung (Step-by-step)

Diese Anleitung richtet sich an Kolleg:innen, die das **CMS Standalone** beim ersten Mal aufsetzen oder in eine **andere Website** einbinden sollen. Kein Vorwissen über Firebase nötig — nur Geduld und die Liste der Schritte abarbeiten.

---

## 1. Kurz: Was ihr überhaupt aufsetzt

| Teil | Was es ist |
|------|------------|
| **CMS (Admin)** | Eine Web-Oberfläche unter `/admin`: Beiträge, Autoren, Kategorien, Medien, Einstellungen, ggf. Vakanzen & Formular-Eingänge. |
| **Firebase** | Google-Dienst für **Login**, **Datenbank (Firestore)**, **Dateiablage (Storage)**. Ein Projekt = eine „Schublade“ für einen Kunden (oder eine klare Trennung). |
| **Öffentliche Website** | Die normale Marketing-/Kunden-Seite. Sie **liest** Inhalte (z. B. über eine API) oder **schickt** Kontaktformulare an das CMS-Backend. |

Das CMS **ist keine** separate Datenbank-Software auf eurem Server — alles läuft über **ein Firebase-Projekt** mit klaren Regeln (wer darf lesen/schreiben).

---

## 2. Was ihr vorher braucht

- **Node.js** (LTS, z. B. 20+) und **npm**
- Ein **Google-Konto** mit Zugriff auf [Firebase Console](https://console.firebase.google.com)
- Für Produktion: ein Hosting-Ziel (z. B. **Vercel**) und die **Domain(s)** des Kunden (inkl. gewünschte CMS-URL, z. B. `cms.kunde.ch`)

---

## 3. Zwei Wege — einen wählen

### Option A — CMS als **eigene** Next.js-App (empfohlen zum Start)

Der Ordner `cms-standalone/` ist eine fertige App.

1. Repo-Ordner öffnen: `CMS Standalone/cms-standalone`
2. Umgebung kopieren:  
   `cp .env.example .env.local`
3. Alle Variablen in `.env.local` ausfüllen (Abschnitt 5)
4. `npm install` → `npm run dev`
5. Browser: `http://localhost:3000/admin`

Später deployt ihr **dieselbe App** z. B. auf `cms.kunde.ch`. Die **öffentliche Website** kann auf einer **anderen** URL liegen — sie spricht dann die **API** des CMS (Abschnitt 8).

### Option B — CMS **in eine bestehende** Next.js-Site einbauen

Das ist fortgeschrittener: ihr kopiert die relevanten Ordner in das andere Repo und verdrahtet Routes.

**Grober Ablauf:**

1. Aus `cms-standalone/src` u. a. kopieren:  
   `cms/`, `firebase/`, `lib/cms/`, `public-site/`, `admin/`, `cms-kit/`, `components/admin/`, `components/auth/`, `components/cms/`
2. Die App-Routen aus `cms-standalone/src/app/admin/` und `cms-standalone/src/app/api/cms/` in die **App Router**-Struktur der Ziel-App übernehmen (Ordnernamen können leicht abweichen — URLs sollten `/admin` und `/api/cms/v1/...` bleiben, sonst Pfade in `src/admin/paths.ts` anpassen).
3. In der Ziel-App `tsconfig.json`: `"paths": { "@/*": ["./src/*"] }` (oder Imports umbiegen).
4. **Ein** Firebase-Projekt — dieselben Env-Variablen wie in Option A.

Wenn ihr unsicher seid: erst **Option A** zum Laufen bringen, dann entscheiden.

---

## 4. Firebase einrichten (Konsole — Schritt für Schritt)

Macht das **einmal pro Kunden** (oder pro Umgebung: Dev / Staging / Live).

### 4.1 Projekt anlegen

1. [Firebase Console](https://console.firebase.google.com) → **Projekt hinzufügen**
2. Namen wählen → Projekt erstellen (Google Analytics nur wenn gewünscht)

### 4.2 Web-App registrieren (für Login & Admin im Browser)

1. Projekt öffnen → Zahnrad **Projekteinstellungen**
2. Unter „Ihre Apps“ → Symbol **Web** (`</>`)
3. App-Nickname vergeben → Registrieren
4. Es erscheint ein **Konfigurations-Objekt** mit Werten wie `apiKey`, `authDomain`, `projectId`, …  
   → Diese Werte landen bei uns als **`NEXT_PUBLIC_FIREBASE_*`** in `.env.local` (siehe `.env.example`)

### 4.3 Authentication

1. Menü **Authentication** → **Loslegen**
2. Tab **Sign-in method** → **E-Mail/Passwort** aktivieren
3. Unter **Einstellungen** → **Authorized domains**:  
   `localhost`, eure **Produktions-Domain**, **Vercel-Preview-Domains** eintragen — sonst meldet der Browser „Unauthorized domain“.

### 4.4 Firestore

1. Menü **Firestore Database** → Datenbank anlegen (Region bewusst wählen, später schwer änderbar)
2. Startmodus: für echte Kunden später **Production** + Regeln aus diesem Repo deployen (nächster Abschnitt)

### 4.5 Storage

1. Menü **Storage** → **Jetzt starten**
2. Gleiches Projekt / Region wie Firestore ist üblich

### 4.6 Server-Zugang (Admin SDK — für APIs & Uploads)

Damit Routen wie `/api/cms/v1/posts` auf dem Server Firestore lesen können:

- **Vercel:** Dienstkonto als JSON → Inhalt als **`FIREBASE_SERVICE_ACCOUNT_JSON`** (eine Zeile / escaped JSON) **oder** die einzelnen Felder aus `.env.example` nutzen.
- **Lokal:** dieselbe JSON-Datei oder Umgebungsvariablen setzen.

Ohne diese Variablen: Admin-UI kann teils noch gehen (Browser-SDK), API-Endpunkte melden oft **503** („nicht konfiguriert“).

---

## 5. Umgebungsvariablen (`.env.local`) — was ist was?

Öffnet `cms-standalone/.env.example` — dort sind alle Keys kommentiert. Die wichtigsten:

| Variable | Zweck |
|----------|--------|
| **`NEXT_PUBLIC_CMS_SITE_ID`** | Ein fester „Site“-Schlüssel in Firestore für Beiträge/Kategorien dieses Auftritts (z. B. `acme-ch`). Muss zur **öffentlichen** Seite passen, die dieselben Daten liest. |
| **`NEXT_PUBLIC_FIREBASE_*`** | Client-seitig: Login + Firestore/Storage im Browser (Admin-UI). |
| **`FIREBASE_PROJECT_ID`** + **`FIREBASE_SERVICE_ACCOUNT_JSON`** (oder Einzel-Felder) | Server: öffentliche APIs, Imports, Storage-Uploads. |
| **`NEXT_PUBLIC_CMS_PRODUCT_NAME`** etc. | Nur Texte/Labels im Admin — kein Einfluss auf Daten. |
| **`NEXT_PUBLIC_SITE_URL`** | Für Metadaten/Open Graph (kanonische Basis-URL). |

Nach **jedem** Ändern an `NEXT_PUBLIC_*`: Dev-Server **neu starten** (Build bindet die Werte ein).

---

## 6. Firestore- und Storage-Regeln deployen

Im Ordner `cms-standalone/` liegen:

- `firestore.rules`
- `firestore.indexes.json`
- `storage.rules`

**Warum wichtig:** Ohne passende Regeln verweigert Firebase Zugriffe oder ist zu offen.

Typisch:

- Firebase CLI installieren: `npm i -g firebase-tools`
- `firebase login`
- Im Projekt `firebase init` (nur Firestore + Storage auswählen) **oder** bestehendes Firebase-Projekt verknüpfen
- `firebase deploy --only firestore:rules,firestore:indexes,storage`

Indexes brauchen nach dem ersten Deploy manchmal **einige Minuten**, bis Listen-Sortierungen funktionieren.

---

## 7. Erste Anmeldung im Admin

1. In Firebase Console unter **Authentication** einen Benutzer anlegen (E-Mail + Passwort) **oder** über „Benutzer hinzufügen“.
2. App starten → `/admin/login` → mit diesem Account einloggen.
3. Optional: In Firestore Collection **`users`** ein Dokument mit der **UID** des Accounts (`users/{uid}`) und Feld **`role`**:  
   `admin` | `editor` | `viewer`  
   Ohne Dokument wird im aktuellen Stand oft **`editor`** angenommen — für klare Rechte sollt ihr die Rolle trotzdem setzen.

**Rollen kurz:**

- **admin** — volle Rechte inkl. Einstellungen & Submissions  
- **editor** — typische Redaktion (ohne manche Admin-only-Menüs)  
- **viewer** — **kein** Zugang zum Dashboard (absichtlich)

---

## 8. Die **öffentliche Website** mit dem CMS verbinden

Das CMS **speichert** Inhalte in Firebase. Die **Kunden-Website** muss sie **holen** oder **Formulare senden**.

### 8.1 Blog / Artikel-Liste / Detail

- HTTP: **`GET /api/cms/v1/posts?limit=20`**  
  (Basis-URL = dort, wo das CMS deployed ist, z. B. `https://cms.kunde.ch`)
- Antwort: JSON mit `items` (veröffentlichte Beiträge für die konfigurierte Site-ID).

Die öffentliche Seite kann:

- **Server-side** in Next.js diese URL fetchen, oder  
- **Client-side** fetchen (CORS beachten — gleiche Domain oder API auf Subdomain mit erlaubten Origins).

**Wichtig:** `NEXT_PUBLIC_CMS_SITE_ID` im CMS muss zu den Daten passen, die ihr ausliest (`posts.site` in Firestore).

### 8.2 Kontakt- / Bewerbungsformular

- Upload (optional): `POST /api/cms/v1/form-submissions/upload` (multipart)
- Speichern: `POST /api/cms/v1/form-submissions` mit JSON (Felder siehe bestehende Implementierung im Repo)

Oft braucht ihr noch **Cloudflare Turnstile** / Formspark — siehe `.env.example` und bestehende Kundenkonfiguration.

---

## 9. Checkliste vor „Live“ beim Kunden

- [ ] Firebase-Projekt angelegt, Auth / Firestore / Storage aktiv  
- [ ] `.env.local` bzw. Hosting-Env mit **allen** nötigen Variablen (Client **und** Server)  
- [ ] Regeln + Indexes deployed  
- [ ] Authorized Domains für Auth vollständig  
- [ ] Mindestens ein Admin-User getestet (`/admin/login`)  
- [ ] Öffentliche Testseite ruft API auf oder zeigt einen Test-Post  
- [ ] Backups / Zugänge dokumentiert (Firebase-Projekt, Vercel-Team, Domains)

---

## 10. Häufige Probleme

| Symptom | Typische Ursache |
|---------|------------------|
| „CMS nicht konfiguriert“ / fehlende Felder | `NEXT_PUBLIC_FIREBASE_*` unvollständig oder Leerzeichen |
| Login-Fehler „Unauthorized domain“ | Domain nicht unter Firebase Authentication → Authorized domains |
| API **503** | `FIREBASE_SERVICE_ACCOUNT_JSON` / `FIREBASE_PROJECT_ID` fehlt auf dem Server |
| Leere Blog-Liste | Keine Posts mit `status: published` **und** passender `site` — oder falsche `NEXT_PUBLIC_CMS_SITE_ID` |
| Indexes-Fehler in der Konsole | `firestore.indexes.json` deployen und warten |

---

## 11. Wo ihr im Code nachjustiert

| Thema | Ort im Repo `cms-standalone/` |
|-------|-------------------------------|
| Site-ID & Branding | `src/cms-kit/` |
| Admin-Menü & Rechte | `src/components/admin/admin-navigation.ts`, `src/cms/auth/permissions.ts` |
| Admin-URLs | `src/admin/paths.ts` |
| Sammlungsnamen | `src/cms/firestore/collections.ts` |

---

## 12. Support / Tiefgang

- Kurzüberblick Datenmodell: `cms-standalone/src/cms/ARCHITECTURE.md`  
- Firebase-Web-Hinweise stehen auch im Header von `cms-standalone/src/firebase/client.ts`

Bei neuen Kunden: immer **eigenes Firebase-Projekt** oder klare Absprache, wenn mehrere Sites **ein** Projekt teilen (gleiche Pipeline wie Abexis).
