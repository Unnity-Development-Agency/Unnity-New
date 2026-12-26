# Local site manager

Use Node 24 and run npm ci --prefix Backend on a clean checkout.
Configure Backend/.env from .env.example. A full Atlas URI takes precedence over separate credentials. The default database is unnity_media. DNS_SERVERS is optional.

Run npm run dev:api and npm run dev from the repository root. Visit http://localhost:3000/admin. The API binds to loopback on port 5000. Keep it private until authentication and authorization are implemented.

The CMS resource is /api/v1/cms. It accepts local browser requests with the frontend origin on port 3000. The revision prevents overwriting edits from another tab. Use npm run check:db for a read-only ping.

Save & Continue updates one shared MongoDB draft. Publish changes requires confirmation and a six-second wait. Cancel leaves the draft intact. Only publishing updates src/lib/published.json. This file contains only public settings. Include it in the site build and redeploy to publish changes. Start the backend before building from a fresh checkout to restore any newer database revision.

Routes retain their original internal paths. A service rename affects every location. Prior slugs remain reserved and redirect to the current public URL. Test permanent redirects in a private window because browsers can remember old redirects.

