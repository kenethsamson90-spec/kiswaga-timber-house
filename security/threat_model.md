# Kiswaga Timber House - Threat Model (Concise)

## Scope
Frontend single-page application (React + Vite) deployed to static hosting behind CDN/WAF (expected). Public website with contact forms, quote forms, careers form (client-side file upload simulation), WhatsApp integration, and no server-authored backend in this repository.

## Layers & Assets
- Visitor browser: user data, cookies, localStorage (
  - `kiswaga_theme`, `kiswaga_cookie_consent`, `kiswaga_cookie_analytics`, `kiswaga_cookie_marketing`
- CDN/WAF: DNS, TLS, edge caching
- Web application (static assets): HTML/CSS/JS, images, fonts
- APIs/External services: WhatsApp links, Google Fonts, Unsplash images (external image CDN)
- Admin: (not present in repo) future admin panel
- Third parties: Google Fonts, Unsplash, Lucide icons, canvas-confetti

## Threat Actors
- Opportunistic web attackers (scanners, XSS probes)
- Malicious users submitting crafted form data
- Automated bots spamming contact/career/quote forms
- Supply-chain attacker compromising an npm package or CDN resource
- Insider with access to hosting or repository

## Attack Surfaces
- Client-side forms (Contact, Quote, Careers)
- File input in `JobApplyModal` (client-side only)
- Hash-based navigation and URL fragment handling
- Third-party resource loading (fonts, images)
- localStorage usage for theme and cookie consent
- External links that open WhatsApp or external sites

## Trust Boundaries
- Browser ↔ CDN (public traffic)
- CDN ↔ Origin (protected; should be firewall-restricted)
- Browser ↔ External services (Google Fonts, Unsplash)

## Sensitive Operations
- Submitting contact/quote/career data (possible PII)
- Uploading resume (client-side simulated) — future backend will need validation

## Likely Attack Paths
- Reflected/DOM XSS via unsafe DOM APIs or unsanitized insertion
- CSRF is N/A for purely static client, but future server endpoints require CSRF
- Abuse of forms via bots (spam) and excessive submissions
- Supply-chain compromise via malicious npm dependency or compromised CDN resource
- Data exposure via overly permissive CSP or CORS when backend is added

## Mitigations (High-level)
- CSP enforced via meta tag (tighten further in server headers)
- Avoid unsafe DOM APIs; use framework-safe rendering
- Client-side validation for inputs and file uploads; server-side mandatory later
- Implement rate limiting and CAPTCHA on server-side form endpoints
- Use SRI for external scripts (where applicable) and prefer bundling/trusted CDNs
- Host or self-host critical assets (fonts) where compliance requires
- Ensure origin is only accessible via CDN/WAF; configure firewall rules
- Monitor for new package vulnerabilities and enable dependency scanning in CI

## Open Issues / Backend Dependencies
- No server-side authentication/authorization implemented (frontend-only)
- CSRF, session management, secure cookies, rate-limiting, logging/alerting require backend/infrastructure
- File upload storage and virus scanning must be implemented on backend before accepting real resumes

