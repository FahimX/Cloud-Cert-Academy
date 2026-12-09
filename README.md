# Cloud Certification Academy

**One study platform. Two cloud certification tracks. Learn, practice, and measure your progress.**

An interactive, independent certification preparation application for AWS Certified Cloud Practitioner (CLF-C02) and Microsoft Azure AI-200.

[**Launch the live application →**](https://cloud-cert-academy.vercel.app/) · [Report an issue](https://github.com/FahimX/Cloud-Cert-Academy/issues) · [Application source](Cloud-Cert-Academy/)

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-black?logo=vercel)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-555)

## About the project

Cloud Certification Academy brings exam preparation, guided learning, practice questions and study analytics into a single browser-based experience. It was created to help learners understand cloud concepts, identify weak areas and develop consistent study habits without switching between fragmented study tools.

The platform is static-first: no backend, account, cloud subscription or API key is required.

## Certification tracks

| Track | Focus | Official study resources |
| --- | --- | --- |
| AWS CLF-C02 | Cloud concepts, security, technology and services, billing and support | [AWS Certified Cloud Practitioner](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| Azure AI-200 | Containerized solutions, AI data services, service integration, security and monitoring | [Microsoft Learn AI-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200) |

Each track has its own objectives, practice bank, learning materials and mock-exam configurations. Check the official vendor guides for current exam requirements. The simulator's internal percentage scores and readiness indicators are not official scaled exam scores.

## Features

| Module | What it offers |
| --- | --- |
| Learning courses | Topic-based lessons generated from question explanations |
| Practice engine | Immediate feedback, per-choice explanations, bookmarks and source references |
| Mock exams | Timed sessions, flags, question navigation, automatic submission, domain breakdowns and answer review |
| Must Know | High-priority concepts and questions |
| Mistake review | Incorrect-only practice and spaced repetition tracking |
| Guided labs | Simulated AWS and Azure scenarios without a cloud account |
| Flashcards | Topic filtering, shuffle, review and mastery tracking |
| Service comparisons | Side-by-side comparisons and scenario-based learning |
| Cloud glossary | Searchable AWS and Azure terminology |
| Exam traps | Practice interpreting requirement keywords and common distractors |
| Study planner | Configurable 7-, 14-, 21- and 30-day plans |
| Readiness and analytics | Progress, accuracy, domain mastery, exam history and pre-exam checklist |
| Personalization | Dark/light themes, responsive layout, JSON progress export/import and per-track reset |

The content bank is an evolving resource, not an exhaustive substitute for official training. Use the in-app content coverage view to inspect the current question and objective counts. The original content roadmap targets 1,000 questions and 300 flashcards per track; these are goals, not claims of current inventory.

## Technology stack

- **Frontend:** React 19, TypeScript, React Router
- **Styling:** Tailwind CSS v4 and CSS
- **Build tooling:** Vite and TypeScript compiler
- **Testing and linting:** Vitest and Oxlint
- **Persistence:** Browser localStorage
- **Deployment:** Vercel

Progress is stored locally in the current browser and origin. It is not automatically synchronized across devices; use the application's JSON export/import feature to transfer it. Offline use is possible with a locally served build; the hosted website requires connectivity to load initially.

## Run locally

### Windows PowerShell

```powershell
git clone https://github.com/FahimX/Cloud-Cert-Academy.git
cd Cloud-Cert-Academy
cd Cloud-Cert-Academy
npm.cmd ci
npm.cmd run dev -- --open
```

The repeated directory name is intentional: the repository contains the application in its own subfolder. Run npm commands from the directory containing `package.json`. Install a compatible Node.js release first.

On macOS or Linux, use `npm` instead of `npm.cmd`.

| Command (PowerShell) | Purpose |
| --- | --- |
| `npm.cmd run dev` | Start the development server |
| `npm.cmd run build` | Type-check and compile a production build into dist |
| `npm.cmd run preview` | Preview the production build locally |
| `npm.cmd test` | Run Vitest tests |
| `npm.cmd run validate` | Run the content validation suite |
| `npm.cmd run lint` | Check code quality with Oxlint |

## Project structure

```text
Cloud-Cert-Academy/             # Repository root
├── README.md
└── Cloud-Cert-Academy/         # Application root
    ├── package.json
    ├── package-lock.json
    ├── index.html
    ├── vite.config.ts
    ├── vercel.json
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── hooks/
    │   ├── services/
    │   ├── data/
    │   │   ├── aws/
    │   │   └── azure/
    │   ├── types/
    │   └── utils/
    └── tests/
        └── validation.test.ts
```

## Deployment

Production: [cloud-cert-academy.vercel.app](https://cloud-cert-academy.vercel.app/).

| Vercel setting | Value |
| --- | --- |
| Framework | Vite |
| Root directory (Git import) | Cloud-Cert-Academy |
| Build command | npm run build |
| Output directory | dist |
| Install command | npm ci |
| Environment variables | None required |

The project was successfully deployed via Vercel CLI. Automatic GitHub deployment requires a separately authorized repository connection; it was not enabled at the initial deployment. From the application directory, verify the local Vercel project is **cloud-cert-academy** before deploying:

```powershell
npm.cmd run build
vercel.cmd --prod
```

The included vercel.json defines the static build and client-side routing fallback.

## Quality and content validation

The repository includes a validation test suite for question IDs, answer indexes, choice explanations, domain distribution and objective coverage. Unverified questions are excluded from scored mocks according to the existing application documentation.

The production build completed successfully on December 9, 2026. A large JavaScript chunk warning was reported; future code splitting is a possible performance improvement. The validation suite has not been rerun as part of this documentation update.

## Feedback and contribution

Use [GitHub Issues](https://github.com/FahimX/Cloud-Cert-Academy/issues) to report bugs, mobile layout issues, missing topics or question corrections. Include the certification track, relevant question ID and an official documentation reference when available. Do not submit confidential exam material or personal information.

## Developer

**Shahariar Fahim — SFahim Dev Studio**

Software development student and aspiring full-stack developer building practical educational tools, cloud learning applications and interactive web experiences. Cloud Certification Academy is a project inspired by a personal cloud-certification study journey.

- [GitHub — FahimX](https://github.com/FahimX)
- [GitHub — ShahariarFahimDev](https://github.com/shahariarfahimdev)
- [LinkedIn — Shahariar Fahim](https://www.linkedin.com/in/shahariarfahimdev/)

## Disclaimer

This is an independent educational project and is not affiliated with, sponsored by or endorsed by Amazon Web Services or Microsoft. Practice content is intended to be original and based on public documentation, not confidential exam questions or exam dumps. Use official study materials to verify current objectives and requirements. Practice results do not guarantee certification success.

---

**Cloud Certification Academy · Learn consistently. Practice deliberately. Build cloud confidence.**
