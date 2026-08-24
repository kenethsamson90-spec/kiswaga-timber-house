# Security Checklist — Kiswaga Timber House (Frontend)

This checklist covers items that can be implemented from the repository or require operational changes.

## Implemented (or applied in repo)
- CSP meta tag added to `index.html` (static-level). Tighten server headers in production.
- Referrer-Policy meta added.
- Client-side file validation added to `JobApplyModal` (type & 15MB size limit).
- Local secret scan performed (no secrets found in repo).
- `npm audit` run — no reported vulnerabilities in the current environment.

## Pre-deployment (must be completed before production)
- Host the site behind a CDN/WAF (Cloudflare, Fastly, etc.).
- Ensure all traffic is HTTPS. Configure TLS to modern cipher suites and TLS 1.2+.
- Configure HSTS `Strict-Transport-Security` via server headers (not only meta).
- Serve CSP as an HTTP header from the origin or CDN — meta-level CSP is weaker.
- Remove any source maps from public deployment or host them in restricted storage.
- Configure origin firewall to accept traffic only from the CDN.
- Implement SRI for third-party scripts if used.
- Set up dependency scanning in CI (Snyk, Dependabot, or similar).
- Configure secret scanning for commits and PRs.
- Add rate-limiting and bot protection for any server-side endpoints handling forms.
- Implement server-side validation, file scanning, and secure storage for uploads.
- Ensure cookie/session controls and CSRF protections if server-side sessions are used.

## Monitoring & Ops
- Centralized logging and alerting for security events.
- WAF alert rules for suspicious requests and rate-limit thresholds.
- Periodic vulnerability scanning and dependency updates.
- Backup strategy and restore testing for any backend/datastore.

## Platform header configurations added
- `vercel.json` — Vercel HTTP header configuration for production.
- `_headers` — Netlify header configuration for production.
- `security/cloudflare/worker.js` — Cloudflare Worker to inject headers at the edge.

Use the platform-specific file appropriate to your deployment target; do not enable multiple conflicting configs simultaneously.

## Cloudflare Pages deployment (recommended)

This project is prepared for deployment to **Cloudflare Pages** with an edge Worker that injects production security headers.

Prerequisites:
- A Cloudflare account with access to the domain for the site.
- A Cloudflare API token with permissions: `Pages:Edit`, `Account:Workers Scripts`, `Zone:Read` (adjust least-privilege as needed).
- GitHub repository secrets configured: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_PAGES_PROJECT_NAME`.

Files added for Cloudflare:
- `security/cloudflare/wrangler.toml` — Wrangler template (replace placeholders).
- `security/cloudflare/worker.js` — Worker that injects the security headers.
- `.github/workflows/deploy-cloudflare.yml` — GitHub Action to build, deploy Pages and publish the Worker.
- `security/verify_headers.sh` — script to verify headers for a given URL.

Deployment steps (manual):
1. Create a Cloudflare Pages project named as in `CLOUDFLARE_PAGES_PROJECT_NAME` and connect your repo, or use the Pages GitHub Action.
2. Add the following repository secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_PAGES_PROJECT_NAME`, and `CLOUDFLARE_ZONE_ID` (optional).
3. Update `security/cloudflare/wrangler.toml` with `account_id`, `zone_id`, and `route` for your domain.
4. Push to `main` to trigger `.github/workflows/deploy-cloudflare.yml` which builds `dist`, deploys Pages, and publishes the Worker.
5. After deployment, verify headers with:

```bash
./security/verify_headers.sh https://your-production-domain
```

Cloudflare dashboard recommendations:
- Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites** in SSL/TLS settings.
- Enable **HSTS** in SSL/TLS > Edge Certificates if you are ready (test with `max-age` lower first; only enable `preload` after careful verification).
- Enable WAF Managed Rules and tune for false positives.
- Configure Rate Limiting rules for sensitive endpoints (e.g., `/api/`, contact/quote endpoints) and for login endpoints if added later.
- Restrict origin access: use Cloudflare Origin CA certificate and ensure origin only accepts requests from Cloudflare IPs.

Important: I cannot deploy to Cloudflare or verify live headers without your Cloudflare account/API token and repository secrets. The workflow and Worker are provided; when you set the secrets and push, CI will deploy and the Worker will publish the headers.

## Notes
This repository appears to be frontend-only. Many important controls (authentication, server rate limiting, session management, CSRF, file scanning) require a server or managed services. Documented above as requirements.
