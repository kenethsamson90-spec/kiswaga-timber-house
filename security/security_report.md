# Kiswaga Timber House — Security Report

Generated: 2026-08-18

## A. Architecture
- Frontend SPA built with React and Vite. Source: repository root.
- Build: `vite build`; TypeScript project.
- Hosting: expected static hosting behind a CDN/WAF (no provider configured in repo).
- External resources: Google Fonts, Unsplash images, WhatsApp links, `lucide-react`, `canvas-confetti`.
- No backend code in this repository. Forms are client-side and currently do not POST to a server endpoint (job apply form simulates upload).

## B. Threat Model (summary)
See `security/threat_model.md`. Key assets: user PII from forms, uploaded resumes (client-side), site integrity (scripts/fonts), admin credentials (future), build artifacts.

## C. Vulnerabilities Found (pre-remediation)
- No committed secrets found in repo (secret scan).
- No high/critical npm audit findings in local environment (`npm audit` returned zero vulnerabilities).
- CSP absent prior to changes (risk: XSS via third-party scripts or unsafe inline code).
- External resources (Google Fonts, Unsplash) increase supply-chain exposure.
- File upload UI existed without client-side validation (now mitigated client-side); backend handling not present.
- No CI/CD config found; therefore no automated dependency or secret scanning configured in repo.

Severity: Mostly MEDIUM operational risks (due to missing backend/infrastructure controls) rather than exploitable code-level high/critical vulnerabilities in the repo.

## D. Remediation (what was fixed in repo)
1. Content-Security-Policy meta added to `index.html` (tighten further via HTTP headers in production).
2. `Referrer-Policy` meta added to `index.html`.
3. Client-side file validation added to `src/components/interactive/JobApplyModal.tsx` to enforce allowed MIME types and a 15MB size limit.
4. Performed secret search and `npm audit`.
5. Threat model and security documentation added under `security/` (threat model, README, CI guidance).

Notes: CSP was added as a meta tag for static hosting; for full protection, set CSP as an HTTP response header at the CDN/origin with reporting enabled in staging to tune directives.

## E. Remaining Risks (requires backend/infrastructure changes)
- Authentication, Authorization, Session Management: NOT APPLICABLE in frontend-only repo — must be implemented server-side for any admin features.
- CSRF, secure cookies, server-side rate limiting, and account lockout: require backend.
- File upload handling: the UI simulates upload; real uploads must be validated, scanned, stored in isolated object storage, and served with restrictive permissions.
- Origin exposure: ensure origin IP is restricted to CDN only and origin firewall configured.
- Dependency supply-chain: enable Dependabot/Snyk and pin CI actions. Monitor transitive dependencies.
- Third-party asset integrity: consider SRI for externally loaded scripts, self-hosting fonts where policy requires.
- Logging/Alerting/Monitoring: requires infrastructure (WAF, SIEM) configuration.

## F. Verification (how controls were tested)
- CSP/Referrer: added to `index.html`; verify in browser devtools `Network`/`Headers` after deployment. Meta-level CSP provides initial protection but is less authoritative than header-delivered CSP.
- Secret scan: repository grep for common secret patterns (no matches). Reviewed `package.json` for direct tokens.
- Dependency scan: ran `npm audit --json` locally; result: no vulnerabilities reported.
- File validation: unit behavior tested by adding client-side checks in `JobApplyModal` (size/type checks and user alert).

Recommended verification steps post-deploy:
- Use Security Headers scanner (Mozilla Observatory, securityheaders.com) against production URL.
- Run a dependency SCA (Snyk/OSS Index/Dependabot) in CI.
- Perform safe XSS tests using instrumented payloads in staging.
- Confirm origin firewall and WAF rules block direct origin access.
- Run passive monitoring and WAF rule tuning for false positives/negatives.

## G. Production Checklist (must complete before launch)
- [ ] Host behind reputable CDN/WAF and configure origin firewall to restrict direct access.
- [ ] Serve CSP and other security headers (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) as HTTP headers from CDN/origin.
- [ ] Enable TLS with modern configurations and HSTS.
- [ ] Configure CI with dependency scanning, secret scanning, and SAST; protect branches and secrets.
- [ ] Implement server-side form endpoints with validation, rate limiting, CAPTCHA/bot protection, and secure storage for uploads.
- [ ] Set up logging, alerting, and incident response playbooks.
- [ ] Remove production source maps or store them securely.
- [ ] Enable backups and perform restore tests for any backend storage.

---

## Security Scorecard (High-level)
- HTTPS/TLS: NOT VERIFIED (depends on hosting)
- HSTS: NOT IMPLEMENTED
- CSP: PARTIAL (meta-level added) — Severity: MEDIUM
- Security Headers: PARTIAL (Referrer added; others need server headers)
- XSS Protection: PARTIAL (no obvious unsafe DOM APIs; CSP helps)
- Input Validation: PARTIAL (client-side validation present; server-side required)
- CSRF: NOT APPLICABLE (frontend-only) / NOT IMPLEMENTED for future server
- CORS: NOT APPLICABLE in current repo (will need strict config for APIs)
- Authentication/MFA: NOT APPLICABLE (no backend)
- Authorization: NOT APPLICABLE (no backend)
- Session Security: NOT APPLICABLE
- Rate Limiting: NOT IMPLEMENTED (requires server/WAF)
- Bot Protection: NOT IMPLEMENTED (requires server/WAF)
- WAF/DDoS Protection: NOT IMPLEMENTED (requires CDN/WAF)
- File Upload Security: PARTIAL (client-side checks only)
- Dependency Security: PASS (local `npm audit` clean) — ongoing maintenance required
- Supply Chain/CI: PARTIAL (no CI configured; guidance added)
- Logging/Alerting: NOT IMPLEMENTED
- Backups/Recovery: NOT IMPLEMENTED


## Final Notes
This repository is a frontend-only codebase. The most important remaining work requires infrastructure and server-side implementation (hosting, WAF, TLS, server endpoints for forms, storage, monitoring). The fixes applied in this repo reduce client-side risk, but do not replace server-side controls.

If you want, I can now:
- Produce a step-by-step `production-hardening.md` for your hosting provider (Cloudflare + Netlify/Vercel/Static S3) and example header configs.
- Create GitHub Actions CI workflow that runs `npm audit`, Dependabot, and secret scanning templates.
- Add integration tests for CSP and security headers.

