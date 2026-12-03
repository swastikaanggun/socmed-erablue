# Erablue Social Dashboard — Vercel starter

A lightweight Next.js dashboard for Erablue's official Instagram, TikTok and Threads accounts (@erablue_id).

## Important scope note

This starter deploys a real dashboard shell and server-side account-profile API checks. It is **not yet a complete social analytics product**: post-level insights, historical snapshots, scheduled sync, exports, user login/authorization and token refresh automation still need to be implemented and tested before production use. API credentials alone do not bypass each platform's developer-app approval, OAuth authorization or required scopes.

## Deploy

1. Extract this ZIP.
2. Put the project in an Erablue-owned GitHub repository.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Framework should be detected as Next.js. Use the default build settings.
5. Add the environment variables below under **Project → Settings → Environment Variables**.
6. Redeploy after saving variables.
7. Add `social.erablue.id` under **Settings → Domains**, then ask IT to configure the DNS records Vercel provides.

Alternatively, deploy from a local terminal with the Vercel CLI: `npm install`, `npm run build`, then `npx vercel`.

## Environment variables

Instagram / Meta:
- `META_GRAPH_VERSION` — supported Graph API version for the approved app, e.g. `vXX.X` replaced with the actual version.
- `INSTAGRAM_USER_ID` — Instagram professional account ID (not the @username).
- `INSTAGRAM_ACCESS_TOKEN` — server-side token with the required account permissions.

Threads:
- `THREADS_GRAPH_VERSION` — normally `v1.0` unless the current API documentation specifies otherwise.
- `THREADS_USER_ID` — Threads user ID; `me` is the default for a token that supports it.
- `THREADS_ACCESS_TOKEN` — token with `threads_basic` and relevant insights permission.

TikTok:
- `TIKTOK_ACCESS_TOKEN` — user access token obtained via the approved TikTok OAuth flow with the necessary scopes.
- `DASHBOARD_USERNAME` — shared Marketing dashboard login username.
- `DASHBOARD_PASSWORD` — strong shared Marketing dashboard password (store only in Vercel).

Never put secrets in source code, GitHub, `NEXT_PUBLIC_*` variables, or browser-side JavaScript. Use Vercel Environment Variables and restrict project access to authorized Erablue administrators.

## API endpoints included

- `GET /api/health` — app health check.
- `GET /api/dashboard` — server-side profile checks for Instagram, Threads and TikTok. It returns connection status and available basic profile counters; it does not fabricate missing metrics.

## Account/API prerequisites

- Instagram must be a professional account and the Meta app must have the approved API product, correct account linkage and permissions. `INSTAGRAM_USER_ID` must be the numeric/platform account ID.
- Threads requires an authorized Threads user token and suitable scopes.
- TikTok requires an approved developer app, OAuth authorization and the relevant Display API scopes. Business Center membership alone does not issue an API token.
- Tokens expire or can be revoked. This starter does not yet automate refresh-token rotation; implement and test this before relying on unattended production reporting.

## Access control included

This starter includes HTTP Basic Authentication middleware. Set `DASHBOARD_USERNAME` and `DASHBOARD_PASSWORD` in Vercel before deployment. Share these credentials only with authorized Marketing users and rotate them periodically. For a company production system, prefer individual corporate SSO accounts and per-user audit trails rather than a shared password.

## Before production use

Implement token refresh and secure OAuth callbacks; add a persistent database for daily snapshots and content metrics; build the remaining insights endpoints; replace the included simple shared Basic Auth gate with corporate SSO / individual Marketing user accounts and role checks; configure scheduled jobs; add export and reconcile metrics with each platform's native analytics. Do not expose `/api/dashboard` publicly as an internal reporting service without adding authentication.
