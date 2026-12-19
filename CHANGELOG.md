# Changelog

All notable changes to `aoe2-overlay` will be documented in this file.

## [Unreleased]
- Ultra-Compact Mode & Quick Scale Controls: Added an icons-only Ultra-Compact mode (`268px` width, single-row controls, hides redundant icon labels & notes) plus live `-` / `+` scale buttons (`70%–140%`) directly in the overlay with automatic window resizing.
- No-Scrollbar Overlay & OS-Wide Global Shortcuts: Removed scrollbars inside the floating overlay window (`overlay-mode`) and registered native Windows global shortcuts in `src-tauri/src/shortcuts.rs` (`Alt+Space`, `Alt+Left/Right`, `Alt+Up/Down`, `Alt+L`, `Alt+H`) so controls work even while AoE2 has focus or click-through lock is enabled.
- Compact Overlay, Hide Button & Sound Cues: Shrunk overlay window (`350x370`), timer, buttons, and step cards; added a direct Hide Overlay button (`EyeOff`) and subtle Web Audio API sound cues (~3s before step change + chime on step change) with mute toggle and Settings control.
- Community Builds & Enhanced Importer: Preloaded all 9 builds from `builds.json` into `communityBuilds.ts` with 117/118 steps auto-converted to multi-language structured actions (EN/ES/FR/DE), added 10 additional AoE2 icons + Franks/Incas profiles, and upgraded `rtsOverlayImport.ts` to support concatenated multi-JSON imports and structured action parsing.
- Structured Actions & Custom Dropdowns: Added selectable, auto-translated step actions (`Send`, `Build`, `Queue`, `Lure`, `Research`, `Advance`, `Train`, `Move`, `Seed`) + localized AoE2 icon labels across EN/ES/FR/DE while keeping optional free text, and replaced all native `<select>` elements with custom dark `AppSelect` dropdowns featuring AoE2 icons.
- Multi-language support (i18n): Added English, Spanish (`es`), French (`fr`), and German (`de`) dictionaries with 100% key parity, persisted `locale` setting, and quick language switchers in Studio header and Settings.
- UI/UX Polish & AoE2 Icons: Added 41 AoE2:DE `.webp` game icons (resources, buildings, ages, units, techs, animals, civ emblems), smooth teleprompter step transitions, simplified Studio & Visual Editor cards with collapsible advanced options, Tauri CLI + generated Windows/app icons, and verified `cargo check`.
- Phase 04: Settings panel (`SettingsPanel`) for step window, game speed, layout, opacity, scale, and hotkeys; keyboard shortcut hook (`useHotkeys`); Tauri v2 native window/click-through backend (`src-tauri/`) and `nativeBridge.ts` with graceful browser fallback.
- Phase 03: Studio shell (`StudioShell`, `BuildLibrary`), visual block editor (`BuildEditor`, `StepEditorRow`, `IconTokenPicker`) with live civ-adjusted timestamp preview, `RTS_Overlay` JSON importer, and tests.
- Phase 02: Teleprompter Overlay HUD (`OverlayView`, `StepCard`, `OverlayControls`, `ResourceBar`, `TokenText`), persisted Zustand stores, configurable step window, live game-speed/civ selectors, click-through lock state, and RTL tests.
- Phase 01: Project scaffold (Vite + React 19 + TS + Tailwind v4 + Vitest + Zustand), frozen types, 6 civilization timing profiles (including Persians, Malay, Mayans, Chinese, Goths), 3 sample build orders, timing/teleprompter engine, and 18 unit tests.
- Initial repository setup, technical architecture, GitFlow, and MVP phase plans.
