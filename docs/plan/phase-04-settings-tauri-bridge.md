# Phase 04 — Settings Panel & Tauri v2 Native Bridge

## Goal
Add the Settings panel (visible steps, default game speed, opacity, scale, global hotkeys), implement the Tauri v2 native bridge (`src-tauri/` + `src/lib/nativeBridge.ts` with browser keyboard fallback), and finalize MVP QA.

## 50/50 Split
- **Antigravity (~50%):**
  - Create Tauri v2 Rust backend scaffold (`src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json`, `src-tauri/src/main.rs`, `src-tauri/src/lib.rs`, `src-tauri/src/window_manager.rs`, `src-tauri/src/shortcuts.rs`) configured for transparent, always-on-top, click-through overlay window + global shortcuts.
  - Create `src/lib/nativeBridge.ts` abstracting Tauri invoke/events with graceful browser fallback (so web preview & tests work without Rust).
- **Claude Code (~50%):**
  - Build `src/features/settings/SettingsPanel.tsx` (step window sliders `prevStepsCount`/`nextStepsCount`, speed presets + custom speed, opacity, UI scale, layout preset, hotkey bindings editor, reset defaults).
  - Wire keyboard shortcut listener (`src/lib/useHotkeys.ts`) across Studio/Overlay and add tests (`src/features/settings/__tests__/SettingsPanel.test.tsx`).

## Done Criteria
- Full MVP runs smoothly in browser (`pnpm dev`) and is ready for `pnpm tauri dev` once Rust is installed.
- `pnpm typecheck`, `pnpm test`, and `pnpm build` pass with zero errors.
