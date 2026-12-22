# FitTrack Pro — Frontend

A feature-oriented fitness web application for planning workouts, tracking training sessions, exploring exercises and nutrition data, and monitoring personal progress.

This repository contains the React client for FitTrack Pro. The NestJS API is maintained separately in [fitness-platform-api](https://github.com/SalomeMumladze/fitness-platform-api).

## Features

| Module               | Capabilities                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------- |
| Authentication       | Registration, login, password validation and Cloudflare Turnstile integration                            |
| Profile & onboarding | Personal information, fitness goals, activity level and workout preferences                              |
| Exercise library     | Search, filters, pagination, favorites, custom exercises, video previews and interactive muscle maps     |
| Workout routines     | Reusable routines, exercise selection, sets, repetitions, weights and rest intervals                     |
| Workout sessions     | Active workout tracking, timers, autosave, session history and exercise progress                         |
| Workout planner      | Week, month, day and agenda views, scheduling, recurring workouts, rest days, copy week and bulk actions |
| Training programs    | Multi-week programs, training phases, deload periods, enrollment and progress tracking                   |
| Analytics            | Training statistics, activity heatmaps, routine performance, muscle load and estimated recovery          |
| Readiness            | Daily check-ins and readiness history                                                                    |
| Nutrition            | Food library, nutrient information, favorites, custom foods and personalized nutrition targets           |
| Planner utilities    | Daily and weekly notes, rule-based insights, in-app reminders, settings and ICS export                   |

The application is under active development. Advanced planner features are prepared for integration testing; this list describes the intended current implementation, not a guarantee that every workflow has passed QA.

## Technology stack

- **React 19, TypeScript, Vite** — application and build tooling
- **Ant Design 6, Tailwind CSS 4, Lucide React** — interface and styling
- **Redux Toolkit, RTK Query** — state management, API caching and mutations
- **React Router** — routing and protected application flows
- **Formik, Zod** — forms and validation
- **dnd-kit** — drag-and-drop interactions
- **Recharts** — analytics visualization
- **Day.js** — date handling
- **ESLint** — static analysis

## Getting started

### Prerequisites

- Node.js 24 LTS recommended
- npm
- A running FitTrack Pro backend and PostgreSQL database

```bash
git clone https://github.com/SalomeMumladze/fitness-platform.git
cd fitness-platform
npm ci
```

Create a `.env.local` file using the project's environment configuration. Example values:

```dotenv
VITE_API_URL=http://localhost:3000
VITE_TURNSTILE_SITE_KEY=your_public_site_key
```

Adjust the API URL to match the backend port and any configured global API prefix. The Turnstile site key must match the environment. Never put private API keys, database credentials or OAuth client secrets in `VITE_` variables: they are exposed to the browser.

```bash
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). Start the backend separately before testing authenticated features.

## Available scripts

| Command           | Description                               |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the development server              |
| `npm run build`   | Type-check and create a production bundle |
| `npm run lint`    | Run ESLint                                |
| `npm run preview` | Preview the production bundle locally     |

## Architecture

```text
src/
├── assets/                 # Images, icons and anatomical SVGs
├── components/             # Shared UI and analytics components
├── features/               # Feature-specific modules
│   ├── exercises/
│   ├── language/
│   ├── notifications/
│   ├── nutrition/
│   ├── planner/
│   └── workouts/
├── layouts/                # Application layouts and navigation
├── router/                 # Route configuration and guards
└── services/               # Shared API infrastructure
```

The feature-oriented design keeps API endpoints, types, hooks, components and pages close to their domain. Pages compose smaller components; hooks encapsulate reusable state and business logic. RTK Query manages server data and cache invalidation. Prefer explicit named imports and shared components over duplicated feature logic.

## Workout planner

The planner connects scheduled tasks to actual workout sessions. It supports recurring schedules, training programs, completion tracking, estimated muscle recovery and calendar export. Reminder records are processed by the backend and exposed through an in-app notification feed. Native push notifications are not currently supported.

Recovery percentages are time-based estimates, not measurements of physiological recovery or medical advice.

## Localization and accessibility

The application is designed for English and Georgian, with responsive layouts, shared theme tokens, keyboard-friendly controls and accessible interaction patterns. Translation coverage and responsive behavior are still being refined.

## Development workflow

1. Create a feature branch from the current integration branch.
2. Keep changes scoped to the relevant feature.
3. Run `npm run lint` and `npm run build`.
4. Verify loading, empty and error states, mobile layouts and authenticated API flows.
5. Open a pull request with a concise description and screenshots for UI changes.

## Roadmap

- Anatomical muscle load and recovery visualization
- Hourly day timeline and improved month drag-and-drop
- Unified application notification center and web/mobile push delivery
- Complete Georgian localization and end-to-end test coverage
- Expanded nutrition tracking and mobile applications
- External calendar synchronization

## Author

Developed by [Salome Mumladze](https://github.com/SalomeMumladze).
