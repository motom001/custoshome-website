# Security policy

**English** · [Deutsch](SECURITY.de.md)

## Report a vulnerability

Please **do not open a public issue** for a security problem. Report it privately through GitHub: **Security → Report a vulnerability** in this repository ([private vulnerability reporting](https://github.com/motom001/custoshome-website/security/advisories/new)). Reports in English or German are welcome.

Helpful: the affected version, steps to reproduce, and what someone could achieve with it. We confirm a report within **3 days**, fix it and say so once the fix is out.

**No rewards.** This project is maintained by one person in their spare time and has no bug bounty programme. We do not pay money or give rewards in kind for reports. If you like, we credit you in the release notes or the advisory. We do not answer requests that make a payment a condition.

If you committed a secret or personal data by accident, say so right away: rotate the secret first, removing it from the history comes second.

## Supported versions

The website always shows the state of `main`; fixes go there.

## What is checked automatically

| What                        | With                                 | When       |
| --------------------------- | ------------------------------------ | ---------- |
| Secrets (tokens, passwords) | secret scanning with push protection | every push |

Findings appear under **Security** in this repository (visible to people with write access).
