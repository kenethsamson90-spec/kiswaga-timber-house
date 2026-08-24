# CI/CD Security Recommendations

If you add CI/CD (GitHub Actions, GitLab CI, Vercel, Netlify), follow these recommendations:

- Protect branches (require PR reviews, status checks).
- Store secrets in the platform's secret manager (GitHub Secrets, Vercel env vars) — never in repo.
- Use least-privilege tokens for deploys and service accounts.
- Enable Dependabot or similar automated dependency updates and scanning.
- Run `npm audit` and SAST tools in CI; fail builds for critical/high vulnerabilities.
- Enable secret scanning in PRs and commits.
- Avoid leaking secrets in build logs; redact environment variables output.
- Pin third-party actions/steps by commit SHA where possible.
- Restrict workflows that can run on forks from accessing secrets.
- Use signed commits and enable MFA for repository owners.
- Consider reproducible builds and artifact signing for supply-chain protection.
