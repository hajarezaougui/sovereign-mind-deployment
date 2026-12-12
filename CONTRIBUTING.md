# Contributing

Thanks for your interest in Sovereign Mind.

## Setup

```bash
npm install
cp .env.example .env.local   # then add your keys (never commit this file)
npm run dev:full
```

## Before opening a pull request

```bash
npm run typecheck
npx tsc -p tsconfig.api.json
npm run build
```

CI runs the same checks on every push and pull request.

## Guidelines

- Keep the architecture: `domain/` is pure logic, `features/` holds UI by capability, `api/` holds server code.
- Never commit secrets, and never put AI keys in `VITE_*` variables.
- Keep simulated data clearly labelled as simulated. Do not present fictional data or AI output as verified fact.
- Add translations for both English and French when you add user-facing text.
- Use short, descriptive commit messages (for example `feat: add CSV import`, `fix: scenario replay timer`).

## Reporting bugs and ideas

Use the issue templates. For security problems, see [SECURITY.md](SECURITY.md).
