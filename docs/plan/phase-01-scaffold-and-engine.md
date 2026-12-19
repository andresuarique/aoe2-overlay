# Phase 01 — Project Scaffold & Timing Engine

## Goal
Set up the React + TypeScript + Vite + Tailwind CSS v4 + Vitest + Zustand workspace, freeze core data contracts, add civilization timing profiles, and build a unit-tested timing & teleprompter engine.

## 50/50 Split
- **Antigravity (~50%):**
  - Initialize `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `index.html`, `src/index.css`.
  - Freeze core TypeScript types (`src/types/buildOrder.ts`, `src/types/civilization.ts`, `src/types/settings.ts`).
  - Create civilization timing profiles (`src/data/civilizations.ts`: Generic, Persians, Malay, Mayans, Chinese, Goths) and 3 sample build orders (`src/data/sampleBuilds.ts`).
  - Create icon token registry (`src/data/icons.ts`).
- **Claude Code (~50%):**
  - Implement pure timing engine (`src/engine/timerEngine.ts`), step timestamp calculator (`src/engine/stepCalculator.ts`), and sliding-window teleprompter selector (`src/engine/teleprompter.ts`).
  - Implement unit tests (`src/engine/__tests__/timingEngine.test.ts`) verifying standard 1.7x speed, Persian TC bonus (+5%/+10%/+15%/+20%), Malay faster age-up, Goths instant Loom, nudge/jump resync, and configurable `prevStepsCount`/`nextStepsCount` windows.

## Done Criteria
- `pnpm typecheck`, `pnpm test`, and `pnpm build` pass cleanly.
- All files stay under 350 lines.
