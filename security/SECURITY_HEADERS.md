# Security Headers — Guidance and Rationale

This document explains the production HTTP security headers added to the project and recommended tuning steps.

Headers implemented (recommended):

- `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`
  - Ensures browsers access the site only over HTTPS. Enable `preload` only after verification.

- `Content-Security-Policy`:
  - Tight default allowlist:
    - `default-src 'self'`
    - `script-src 'self'`
    - `style-src 'self' https://fonts.googleapis.com 'unsafe-inline'`
    - `font-src https://fonts.gstatic.com data:`
    - `img-src 'self' https://images.unsplash.com data:`
    - `connect-src 'self'`
    - `object-src 'none'`
    - `frame-ancestors 'none'`
    - `base-uri 'self'`
    - `form-action 'self'`
    - `upgrade-insecure-requests`
  - Rationale: protects against XSS and clickjacking. Adjust `style-src` to remove `unsafe-inline` by extracting inline styles.

- `X-Content-Type-Options: nosniff`
  - Prevents MIME-type sniffing vulnerabilities.

- `Referrer-Policy: no-referrer-when-downgrade`
  - Limits referrer leakage while maintaining analytics compatibility. Consider `strict-origin-when-cross-origin` if you want stricter behavior.

- `Permissions-Policy`
  - Explicitly disable sensitive browser features: `geolocation=(), microphone=(), camera=(), payment=(), interest-cohort=()`

Notes:
- Apply headers at the CDN/edge (Cloudflare Worker or platform headers). Meta tags in `index.html` are a fallback during rollout but are not authoritative.
- Test CSP in report-only mode first (via `Content-Security-Policy-Report-Only`) to collect violations before enforcing.
- If you add analytics or other third-party scripts, list their origins explicitly and prefer subresource integrity (SRI) and nonce/hash approaches.
