# Cloud Certification Academy

**One study platform. Two cloud certification tracks. Learn, practice, and measure your progress.**

An independent browser-based preparation platform for AWS Certified Cloud Practitioner (CLF-C02) and Microsoft Azure AI-200.

[**Open the live application →**](https://cloud-cert-academy.vercel.app/) · [Report an issue](https://github.com/FahimX/Cloud-Cert-Academy/issues) · [Application source](Cloud-Cert-Academy/)

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-black?logo=vercel)

## What the app includes

| Area | Features |
| --- | --- |
| Exam preparation | Track objectives, original practice questions, timed mock exams, question flags/navigation, answer review and domain results |
| Learning | Courses, lessons, simulated cloud labs, flashcards, service comparisons, glossary, exam traps and study plans |
| Progress | Accuracy/readiness summaries, mistakes, analytics, bookmarks, theme preferences, progress JSON import/export and per-track reset |

The app preserves the original question bank, lessons, labs, flashcards and exam configurations. Its content coverage is evolving; it is not a substitute for official training. Practice percentages and readiness indicators are internal estimates, not official scaled exam scores.

## Technology and architecture

- React 19, TypeScript, React Router, Vite 8, Tailwind CSS 4 and Oxlint
- Static-first Vite SPA, hosted on Vercel; no application backend, account, analytics service, API key or paid API dependency
- Browser localStorage for progress; route-level dynamic imports defer learning modules and question data until needed
- Vitest, jsdom and React Testing Library for content and interaction regressions

## Run locally

The application is in the `Cloud-Cert-Academy` subdirectory:

```powershell
git clone https://github.com/FahimX/Cloud-Cert-Academy.git
Set-Location Cloud-Cert-Academy\Cloud-Cert-Academy
npm.cmd ci
npm.cmd run dev
```

Use `npm` instead of `npm.cmd` on macOS and Linux. Requires Node.js 22 or a compatible current LTS release.

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | TypeScript project check |
| `npm run lint` | Oxlint |
| `npm test` | Vitest content and UI regressions |
| `npm run validate` | Content validation tests |
| `npm audit --audit-level=low` | Dependency vulnerability audit |
| `npm run build` | Type-check and create production assets in `dist` |
| `npm run preview` | Serve the built assets locally |

## Deploy on Vercel

Use the repository with **Root Directory** `Cloud-Cert-Academy`, Framework Preset **Vite**, Build Command `npm run build`, Output Directory `dist`, and Install Command `npm ci`. No environment variables are required. The included `vercel.json` sends client-side routes to the SPA entry point.

Production site: [cloud-cert-academy.vercel.app](https://cloud-cert-academy.vercel.app/). This repository's Vercel project remains separately linked; repository changes do not deploy automatically unless the owner enables a Git connection. No deployment is performed by CI.

## Privacy, security and storage

Progress, bookmarks, preferences and the optional display name stay in the current browser's localStorage. They are not synced across devices. A JSON export includes study progress and settings; treat that file as personal and import only files you trust. The app has no user account or server-side progress store. If browser storage is blocked or unreadable, the app surfaces a warning; unreadable saved data is not overwritten automatically. Use the in-app export/reset controls to manage data.

Dependencies are checked with `npm audit` locally and in CI. Dependabot is configured for npm and GitHub Actions updates. No license is included or selected.

## Performance and known limitations

The build is static and route-level code splitting defers the question/content data chunk until a data-heavy route is opened. Same-machine Vite build output: initial JavaScript (entry + dashboard) decreased from 817.9 kB (213.0 kB gzip) to 281.1 kB (89.3 kB gzip); the 499.1 kB (117.6 kB gzip) data chunk is deferred. This is a bundle-size measure, not a measured browser speed or Core Web Vitals result; see the application README for details.

- Progress is device/browser-local; users need to export/import to transfer it.
- The content bank is not exhaustive and can become stale as certification objectives change; verify against official vendor resources.
- The app has no automated browser/E2E suite or production monitoring.
- Vercel deployment and repository-level Dependabot alert permissions are controlled by the repository owner.

## Official resources

- [AWS Certified Cloud Practitioner](https://aws.amazon.com/certification/certified-cloud-practitioner/)
- [Microsoft Learn AI-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200)
- [Microsoft Azure AI Cloud Developer Associate](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/)

## Project links

- [GitHub — FahimX](https://github.com/FahimX)
- [GitHub — ShahariarFahimDev](https://github.com/shahariarfahimdev)
- [LinkedIn — Shahariar Fahim](https://www.linkedin.com/in/shahariarfahimdev/)
- [Live application](https://cloud-cert-academy.vercel.app/)

Independent educational software; not affiliated with or endorsed by Amazon Web Services or Microsoft. Practice questions are original and are not actual exam questions or exam dumps. Certification requirements may change.
