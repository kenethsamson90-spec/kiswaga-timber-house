# Incident Response Plan (Concise)

1. Detection
  - Monitor WAF alerts, repeated auth failures, unexplained deploys, and integrity changes.
2. Containment
  - Take compromised instances out of rotation, block suspicious IPs at the edge.
3. Preservation
  - Preserve logs, WAF events, and a copy of the suspected deploy artifact.
4. Eradication
  - Revoke compromised keys, rotate creds, remove malicious code, restore from known-good backups.
5. Recovery
  - Re-deploy known-good artifacts, verify integrity, and monitor closely.
6. Post-incident
  - Root cause analysis, update playbooks, rotate secrets, and notify affected parties if required.
