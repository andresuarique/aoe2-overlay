# Phase 03 — Studio Library & Visual Build Order Editor

## Goal
Build the main Studio window for organizing build orders, editing steps visually with icon token insertion and live calculated timestamps per civilization, and importing `RTS_Overlay` JSON files.

## 50/50 Split
- **Antigravity (~50%):**
  - Implement `src/engine/rtsOverlayImport.ts` (imports `RTS_Overlay` AoE2 JSON format into `BuildOrder`) + unit tests.
  - Build the Studio shell (`src/features/studio/StudioShell.tsx`) with mode switcher (Studio vs. Live Overlay Preview) and `BuildLibrary.tsx` (search, civ/tag filter, duplicate, delete, import JSON, launch overlay).
- **Claude Code (~50%):**
  - Build the visual block editor (`src/features/editor/BuildEditor.tsx`, `StepEditorRow.tsx`, `IconTokenPicker.tsx`) supporting add/reorder/delete steps, resource distribution inputs, automatic vs. manual timing, icon token insertion (`@food`, `@wood`, `@gold`, `@stone`, `@villager`, `@feudal`, etc.), and live calculated timestamps previewed for any selected civilization.
  - Add component tests (`src/features/editor/__tests__/BuildEditor.test.tsx`).

## Done Criteria
- Users can create, edit, reorder, import, and immediately launch any build order into the overlay.
- `pnpm typecheck`, `pnpm test`, and `pnpm build` pass.
