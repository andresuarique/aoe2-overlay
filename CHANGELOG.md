# Changelog

All notable changes to `aoe2-overlay` will be documented in this file.

## [Unreleased]
- Phase 04: Settings panel (`SettingsPanel`) for step window, game speed, layout, opacity, scale, and hotkeys; keyboard shortcut hook (`useHotkeys`); Tauri v2 native window/click-through backend (`src-tauri/`) and `nativeBridge.ts` with graceful browser fallback.
- Phase 03: Studio shell (`StudioShell`, `BuildLibrary`), visual block editor (`BuildEditor`, `StepEditorRow`, `IconTokenPicker`) with live civ-adjusted timestamp preview, `RTS_Overlay` JSON importer, and tests.
- Phase 02: Teleprompter Overlay HUD (`OverlayView`, `StepCard`, `OverlayControls`, `ResourceBar`, `TokenText`), persisted Zustand stores, configurable step window, live game-speed/civ selectors, click-through lock state, and RTL tests.
- Phase 01: Project scaffold (Vite + React 19 + TS + Tailwind v4 + Vitest + Zustand), frozen types, 6 civilization timing profiles (including Persians, Malay, Mayans, Chinese, Goths), 3 sample build orders, timing/teleprompter engine, and 18 unit tests.
- Initial repository setup, technical architecture, GitFlow, and MVP phase plans.
