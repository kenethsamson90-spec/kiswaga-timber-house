# Production Security Checklist

1. Enable Cloudflare Pages deployment and publish Worker for headers.
2. Configure DNS in Cloudflare and enable `Always Use HTTPS`.
3. Configure HSTS carefully after verifying HTTPS.
4. Restrict origin to Cloudflare IPs and use Origin CA cert.
5. Enable WAF Managed Rules and tune thresholds.
6. Configure Rate Limiting for form endpoints.
7. Enable Dependabot and CI security checks.
8. Verify no source maps/public debug artifacts.
9. Ensure backups and restore testing for backend systems.
10. Implement server-side validation and logging for forms.
