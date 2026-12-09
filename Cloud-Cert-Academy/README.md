# Cloud Certification Academy

Interactive certification preparation platform for **AWS Certified Cloud Practitioner (CLF-C02)** and **Microsoft Azure AI-200 (Developing AI Cloud Solutions on Azure)**.

---

## 👨‍💻 About

**Built by Shahariar Fahim — SFahim Dev Studio**

I'm a software developer and cloud certification student building tools to help myself and others prepare for cloud certifications. This platform was born from my own study journey — I wanted a single, comprehensive place to practice both AWS and Azure without jumping between courses, videos, and fragmented practice sites.

**Why I built this:**
- Verified exam facts and objectives from official sources (checked 2026-12-07)
- Original practice questions based on documentation — no dumps or leaked content
- Instant feedback with explanations to understand *why*, not just *what*
- Mock exams that simulate real test conditions
- Labs, flashcards, and comparisons to reinforce concepts through different modalities

**My goal:** Pass both exams, and share a useful resource with the community.

---

## What this platform is (and isn't)

✅ **It is:**
- An independent educational platform
- Built from publicly available documentation (AWS exam guide, Microsoft Learn)
- A tool to supplement official study materials
- Free to use and static-first

❌ **It is not:**
- Affiliated with, endorsed by, or sponsored by AWS or Microsoft
- A braindump or collection of leaked exam questions
- A guarantee of certification success
- A replacement for official study guides or vendor training

---

## Live Demo

The new Vercel deployment URL will be available after importing this repository.

---

# Cloud Certification Academy

Interactive certification preparation platform for **AWS Certified Cloud Practitioner (CLF-C02)** and **Microsoft Azure AI-200 (Developing AI Cloud Solutions on Azure)**.

Developed by **Shahariar Fahim — SFahim Dev Studio**.

> **Disclaimer:** This is an independent educational platform. It is not affiliated with, endorsed by, or sponsored by Amazon Web Services or Microsoft. All practice questions are original, generated from publicly available documentation — they are not real exam questions. Practice percentages are internal indicators only; official exams report scaled scores (pass mark 700/1000 for both).

---

## Features

- **Two independent tracks** — AWS CLF-C02 and Azure AI-200 with verified exam metadata
- **Practice engine** — instant feedback, per-choice explanations, sources, bookmarks, reporting
- **Mock exam engine** — timed exams, question navigation, flagging, auto-submit, domain score breakdown, answer review
- **30+ mock configurations** — fundamentals through randomized readiness exams per cert
- **Mistake review & weakness training** — incorrect-only practice, spaced repetition tracking
- **Must Know section** — high-priority questions from the official blueprints
- **Learning courses** — lessons generated from verified question explanations covering all objectives
- **Guided labs** — 20 AWS + 25 Azure simulated labs (no cloud account needed)
- **Service Comparison Academy** — interactive comparisons with scenarios and traps
- **Flashcards** — flip/shuffle/know-it spaced repetition with topic filters
- **Cloud Glossary** — searchable terminology for both certs
- **Examination Trap Academy** — requirement-keyword patterns (MOST/LEAST/etc.)
- **Study plans** — configurable 7/14/21/30-day plans with daily session suggestions
- **Readiness assessment** — internal readiness levels + pre-exam checklist
- **Analytics** — accuracy, domain mastery, mock history, mode breakdowns
- **Progress persistence** — localStorage, JSON export/import, per-cert reset
- **Dark/light theme**, responsive layout, offline-capable PWA-style static build

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Vitest

Static-first: no backend, no API keys, no accounts. Progress lives in `localStorage`.

## Verified exam facts (checked 2026-12-07)

| | AWS CLF-C02 | Azure AI-200 |
|---|---|---|
| Exam | AWS Certified Cloud Practitioner | Developing AI Cloud Solutions on Azure |
| Credential | Cloud Practitioner | Azure AI Cloud Developer Associate |
| Duration | 90 min | 120 min |
| Questions | 65 (50 scored + 15 unscored) | ~40–60 (count unpublished) |
| Scoring | Scaled 100–1000, pass 700 | Scaled 700/1000 pass |
| Domains | 24 / 30 / 34 / 12% | ~25% each across 4 domains |

AI-200 replaced the retired AZ-204. Sources: AWS exam guide PDF, Microsoft Learn AI-200 study guide.

## Content coverage — honest report

| Content | AWS | Azure | Target |
|---|---|---|---|
| Practice questions | ~213 | ~160 | 1,000 each |
| Lessons | generated per topic cluster | generated | full objective coverage |
| Labs | 20 | 25 | 20 / 25 |
| Flashcards | ~130 | ~110 | 300 each |
| Mock configs | 20 | 20 | ≥15 each |
| Glossary terms | — | — | ~70 shared |

Questions are distributed across all official domains/objectives. Quantity is below the 2,000-question aspirational target — accuracy prioritized over padding. See **Settings → Content coverage** in-app.

## Development

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview production build
npm test         # vitest unit tests
```

## Deployment

### GitHub Pages

```bash
npm run build
# add to vite.config.ts: base: '/<repo-name>/'
npm i -D gh-pages && npx gh-pages -d dist
```

Or use GitHub Actions: build on push, deploy `dist/` with `actions/deploy-pages`.

### Vercel

Import the repo — Vercel auto-detects Vite. Build command `npm run build`, output `dist`. No config needed. For GitHub Pages-style subpaths set `base` in `vite.config.ts`.

## Project structure

```
src/
  components/   Layout, sidebar, theme
  pages/        Dashboard, Track, Courses, Practice, Exams, Tools
  hooks/        useProgress (store subscription)
  services/     store.ts (localStorage persistence)
  data/         questions/, lessons (generated), labs, flashcards,
                mockConfigs, comparisons, traps, glossary, objectives
  types/        content.ts (schema)
  utils/        helpers
tests/          vitest unit tests
```

## Content validation

`npm run validate` runs `vitest run tests/validation.test.ts` — checks unique IDs, answer validity, choice/explanation completeness, domain distribution, and objective coverage. Unverified questions (`verified: false`) are excluded from scored mocks.

## Ethical safeguards

No leaked exam content, no dumps, no fabricated official requirements. All sources cited per question with verification dates. See in-app disclaimer.
