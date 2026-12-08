# MolarPing

Marketing site, live AI demo and admin area for an AI patient-enquiry service for dental clinics.

- `index.html`: the site (plain HTML, CSS, JavaScript, no build step)
- `api/chat.js`: demo chat, calls Gemini on the server
- `api/lead.js`: saves pilot requests to Neon
- `api/admin.js`: password-protected data for the admin page
- `admin/index.html`: leads, demo chats and a pilot report generator
- `schema.sql`: the three database tables
- `privacy.html`, `terms.html`: templates with `[BRACKETED]` blanks to fill in

## Local static preview

Run `npm install` then `node preview-server.mjs` and open the site on port 3001. The server serves the public pages and API routes. It needs the environment variables below and a database initialized with `schema.sql`; without them the chat uses a scripted preview and pilot submissions cannot be saved. The demo does not create a real appointment.

## Setup (about 20 minutes)

### 1. Neon database
1. Create a free project at neon.tech.
2. Open the SQL Editor, paste the contents of `schema.sql`, and run it.
3. On the project dashboard, copy the connection string (it starts with `postgresql://`). That is `DATABASE_URL`.

### 2. Gemini key
1. Go to Google AI Studio and create an API key. That is `GEMINI_API_KEY`.
2. Check the current model name in AI Studio. The code defaults to `gemini-2.5-flash`. If that name is retired, set `GEMINI_MODEL` to a current Flash model.

### 3. GitHub and Vercel
1. Upload this whole folder to a new GitHub repository (keep the `api`, `admin` and `lib` folders as they are).
2. In Vercel choose Add New, Project, and import the repository. Framework Preset: Other. Leave build settings empty.
3. Before deploying, open Environment Variables and add:

| Name | Value |
| --- | --- |
| `DATABASE_URL` | the Neon connection string |
| `GEMINI_API_KEY` | your Gemini key |
| `ADMIN_PASSWORD` | a long password, at least 12 characters |
| `GEMINI_MODEL` | optional, only if you need to override the default |

4. Click Deploy. Environment variables are scoped by environment: add `GEMINI_API_KEY` and `ADMIN_PASSWORD` to Preview too if you want branch preview deployments to use them. Redeploy after changing variables. Never commit or share the values.
5. Open `/admin` on a deployment containing the `admin` and `api` folders, then sign in with the `ADMIN_PASSWORD` you configured. The database must have the tables from `schema.sql`. A Vercel-protected preview may first require signing in to Vercel.

## First live test (5 minutes)
1. Open your site. In the demo, type "I'd like Invisalign" and complete a booking. The right-hand panel should fill in. If it says "Scripted preview" under the chat, the API is not connected: check the environment variables and redeploy.
2. Send a test pilot request through the form at the bottom.
3. Go to `/admin`, sign in with `ADMIN_PASSWORD`, and check the lead and the demo chat appear.

## Before you go public
- Fill in the `[BRACKETED]` blanks in `privacy.html` and `terms.html` and have a lawyer review them.
- Confirm the MolarPing name and domain are available and obtain appropriate trademark clearance; check every claim on the page is true for your business.
- Never put keys in `index.html` or commit a `.env` file.
- Demo messages are stored in your database. The privacy page says so. Keep the notice that visitors must not enter real personal or medical information.
- Add a custom domain in Vercel under Settings, Domains.
