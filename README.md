# billing-core

Invoicing, proration, dunning, and healthcare billing for acme-bank.

## Frameworks

- PCI DSS 4.0.1
- SOX §302 / §404 (ICFR)
- SOC 2
- ISO 27001:2022

## Known demo findings

| Severity | Issue |
|----------|-------|
| Critical | Unencrypted PHI persisted to analytics store |
| High | Outbound request bypasses egress policy (SSRF) |
| High | Patient address returned in debug endpoint |
| Medium | Change deployed without approval record |
