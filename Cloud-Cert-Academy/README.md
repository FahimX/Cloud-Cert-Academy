# Cloud Certification Academy — Application

[**Open the live application**](https://cloud-cert-academy.vercel.app/) · [Repository overview](../README.md) · [GitHub Issues](https://github.com/FahimX/Cloud-Cert-Academy/issues)

This is the Vite application root for AWS CLF-C02 and Microsoft Azure AI-200 preparation. It contains the original questions, learning material, simulated labs, flashcards and progress features.

## Development

Requires Node.js 22 or a compatible current LTS. Run from this directory:

```powershell
npm.cmd ci
npm.cmd run dev
```

On macOS/Linux, use `npm` instead of `npm.cmd`.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Oxlint |
| `npm test` | Vitest, jsdom and React Testing Library regressions |
| `npm run validate` | Question/content integrity suite |
| `npm audit --audit-level=low` | Dependency security check |
| `npm run build` | Type-check and production build |
| `npm run preview` | Preview the production build |

The GitHub Actions workflow runs install, typecheck, lint, unit/content tests, audit and production build. Dependabot checks npm and Actions dependencies weekly. Browser E2E automation is not configured.

## Architecture

- `src/App.tsx`: React Router routes and lazy-loaded route modules.
- `src/pages/`: dashboard, certification tracks, courses, practice, mock exams and study tools.
- `src/data/`: original AWS/Azure question banks, lessons, labs, cards, objectives and reference material.
- `src/hooks/` and `src/services/store.ts`: progress subscription, localStorage validation, migration/recovery and JSON transfer.
- `src/utils/`: exam generation/scoring and shared helpers.
- `tests/`: content validation, store recovery, exam timing/scoring, routing and UI interactions.

The dashboard defers the larger domain/question data until detailed domain coverage is opened. The production build splits page code and the data module; build asset sizes are measured below and do not claim a browser speed improvement.

## Privacy and security

No backend, account, analytics vendor, environment secret, cloud API key or paid API dependency is needed. Progress and the optional display name remain in localStorage for this browser origin. Exported JSON contains personal study data; import only trusted files. Corrupted/unreadable data is retained until an explicit import or reset, and storage write failures are surfaced in the interface. Use `npm audit --audit-level=low` to inspect installed dependency advisories.

No license is included. This project is independent and is not affiliated with AWS or Microsoft.

## Vercel deployment

Set the project root directory to `Cloud-Cert-Academy`, Framework Preset to **Vite**, Install Command to `npm ci`, Build Command to `npm run build`, and Output Directory to `dist`. No environment variables are required. `vercel.json` includes the SPA route fallback.

Live site: [cloud-cert-academy.vercel.app](https://cloud-cert-academy.vercel.app/). This work does not deploy. The Vercel Git connection must be authorized and enabled separately by the repository owner.

## Performance measurements

Measured with Vite's production build output on the same worktree machine. This is asset size, not a browser load-time or Core Web Vitals measurement.

| Build output | Before route splitting | After route splitting |
| --- | ---: | ---: |
| Initial route JavaScript (entry + dashboard) | 817.9 kB (213.0 kB gzip) | 281.1 kB (89.3 kB gzip) |
| Largest content/data JavaScript chunk | Included in entry bundle | 499.1 kB (117.6 kB gzip), deferred |

The baseline had a single 817.9 kB minified JavaScript bundle and Vite's 500 kB chunk warning. The initial route JavaScript is 65.6% smaller by minified size and 58.1% smaller gzip; these are bundle measurements, not a measured browser speed improvement. The largest page module is 25.5 kB and detailed content is split into a deferred data chunk. Current output has no Vite chunk-size warning.

## Known limitations

- Progress is local to the current browser; it is not synchronized to a server or other devices.
- Content is a growing study aid, not exhaustive; use official vendor materials to check changing objectives.
- No production monitoring, automated browser E2E suite, or server-side recovery is configured.
- The live site is not deployed by this change.

## Links

- [AWS Certified Cloud Practitioner](https://aws.amazon.com/certification/certified-cloud-practitioner/)
- [Microsoft Learn AI-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200)
- [GitHub — FahimX](https://github.com/FahimX)
- [GitHub — ShahariarFahimDev](https://github.com/shahariarfahimdev)
- [LinkedIn — Shahariar Fahim](https://www.linkedin.com/in/shahariarfahimdev/)
- [Live application](https://cloud-cert-academy.vercel.app/)
