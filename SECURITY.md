# Security Policy

## Reporting a vulnerability

Please **do not open a public issue** for security problems.
Use GitHub's private reporting: **Security → Report a vulnerability** on this repository.
Include steps to reproduce and the potential impact. You can expect an acknowledgement within a few days.

## Scope and notes

- This is a prototype. Do not use it with confidential or regulated data.
- AI provider keys must only be set as **server-side** environment variables (never `VITE_*`).
- `DEV_AUTH_BYPASS` is for local development only and must never be set in a deployed environment.
- Documents uploaded to the AI features are sent to the application server and then to the configured AI provider.
