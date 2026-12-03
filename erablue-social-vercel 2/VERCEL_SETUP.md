# Vercel setup quick guide

1. Create/import the repository under Erablue's company GitHub organization.
2. Import repository in Vercel.
3. Set these variables in Vercel Project Settings → Environment Variables:

| Variable | Required | Value source |
|---|---|---|
| META_GRAPH_VERSION | Yes for Instagram | Meta app/API supported version |
| INSTAGRAM_USER_ID | Yes | Instagram professional account ID |
| INSTAGRAM_ACCESS_TOKEN | Yes | Authorized Meta token |
| THREADS_GRAPH_VERSION | Optional | Default v1.0 |
| THREADS_USER_ID | Optional | Threads user ID; default me |
| THREADS_ACCESS_TOKEN | Yes | Authorized Threads token |
| TIKTOK_ACCESS_TOKEN | Yes | Authorized TikTok user access token |
| DASHBOARD_USERNAME | Yes | Marketing dashboard login username |
| DASHBOARD_PASSWORD | Yes | Strong shared Marketing password |

4. Redeploy.
5. Open `/api/health` to check deployment health.
6. Open `/api/dashboard` to inspect platform connection results.
7. Connect the custom domain `social.erablue.id` and configure DNS as instructed by Vercel.

Keep all credentials server-side. Do not paste tokens into the dashboard UI or commit them to the repository.
