# Phase 02 — Teleprompter Overlay HUD

## Goal
Build the live in-game Overlay HUD with configurable sliding step window (`prevStepsCount` + active + `nextStepsCount`), progress bar, pinned resource bar, game speed & civ selectors, live resync controls, and layout presets.

## 50/50 Split
- **Antigravity (~50%):**
  - Create Zustand stores (`src/store/useBuildStore.ts`, `src/store/useOverlayStore.ts`, `src/store/useSettingsStore.ts`) with `localStorage` persistence and `requestAnimationFrame`/interval clock driver.
  - Create icon token renderer helper (`src/features/overlay/TokenText.tsx`) and pinned resource distribution bar (`src/features/overlay/ResourceBar.tsx`).
- **Claude Code (~50%):**
  - Implement the Teleprompter Overlay components: `OverlayView.tsx`, `StepCard.tsx` (distinct `past`, `current`, `upcoming` hierarchy + countdown + progress bar), `OverlayControls.tsx` (play/pause, `+5s`/`-5s`, step jump, game speed, civ selector, lock/click-through toggle), and layout presets (`vertical-teleprompter`, `compact-bar`, `minimal-card`).
  - Add React Testing Library tests (`src/features/overlay/__tests__/OverlayView.test.tsx`).

## Done Criteria
- Configurable `prevStepsCount` / `nextStepsCount` works live (default `1-1-1`).
- `pnpm typecheck`, `pnpm test`, and `pnpm build` pass.
