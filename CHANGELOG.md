# Changelog

All notable changes to `aoe2-overlay` will be documented in this file.

> **Inspiration & Credits:** This project is inspired by [CraftySalamander/RTS_Overlay](https://github.com/CraftySalamander/RTS_Overlay) (single-monitor AoE2 overlay concept, JSON import compatibility, and AoE2:DE `.webp` icon assets), with preloaded community build orders adapted from [buildorderguide.com](https://www.buildorderguide.com).

## [Unreleased]

## [0.1.1] - 2026-12-26
- **Calibrated AoE2:DE Real Game Speed (`1.66x`):** Adjusted default Normal speed from nominal `1.7x` to `1.66x` to better match real-world AoE2:DE match pacing (with automatic settings migration from `1.7` to `1.66`, while keeping `1.7x` available as a preset).
- **Fine-Grained Speed Tuning & Custom Speed Display:** Changed Settings custom speed input to `0.01` increments and updated the overlay speed selector to display custom speed values accurately.
- **Smooth Mid-Match Speed Changes:** Updated the timer engine store to accumulate game elapsed time incrementally per tick so changing game speed mid-match adjusts the pace smoothly without jumping the clock.

## [0.1.0] - 2026-12-19
- **Security Hardening, Polish & Credits:** Enabled strict Tauri CSP (`default-src 'self'`), disabled `withGlobalTauri`, split Studio/Overlay capabilities, added JSON import size/schema validation, scoped gameplay global shortcuts to only stay active while the overlay is visible, added `focus_studio_window`, replaced the final native `<select>` in Settings with `AppSelect`, and updated `README.md` / `CHANGELOG.md` with full credits.
- **Ultra-Compact Mode & Quick Scale Controls:** Added an icons-only Ultra-Compact mode (`268px` width, single-row controls, hides redundant icon labels & notes) plus live `-` / `+` scale buttons (`70%–140%`) directly in the overlay with automatic window resizing.
- **No-Scrollbar Overlay & OS-Wide Global Shortcuts:** Removed scrollbars inside the floating overlay window (`overlay-mode`) and registered native Windows global shortcuts in `src-tauri/src/shortcuts.rs` (`Alt+Space`, `Alt+Left/Right`, `Alt+Up/Down`, `Alt+L`, `Alt+H`).
- **Compact Overlay, Hide Button & Sound Cues:** Shrunk overlay window, timer, buttons, and step cards; added a direct Hide Overlay button (`EyeOff`) and subtle Web Audio API sound cues (~3s before step change + chime on step change) with mute toggle and Settings control.
- **Community Builds & Enhanced Importer:** Preloaded 9 community builds from `buildorderguide.com` into `communityBuilds.ts` with 117/118 steps auto-converted to multi-language structured actions (EN/ES/FR/DE), added 10 additional AoE2 icons + Franks/Incas profiles, and upgraded `rtsOverlayImport.ts` to support concatenated multi-JSON imports.
- **Structured Actions & Custom Dropdowns:** Added selectable, auto-translated step actions (`Send`, `Build`, `Queue`, `Lure`, `Research`, `Advance`, `Train`, `Move`, `Seed`) + localized AoE2 icon labels across EN/ES/FR/DE while keeping optional free text, and replaced native `<select>` elements with portal-rendered dark `AppSelect` dropdowns.
- **Multi-Language Support (i18n):** Added English, Spanish (`es`), French (`fr`), and German (`de`) dictionaries with 100% key parity, persisted `locale` setting, and quick language switchers.
- **UI/UX Polish & AoE2 Icons:** Added 41 AoE2:DE `.webp` game icons, smooth teleprompter step transitions, simplified Studio & Visual Editor cards with collapsible advanced options, and Tauri v2 Windows NSIS/MSI installer bundling.
- **Core MVP (Phases 01–04):** Vite + React 19 + TypeScript + Tailwind CSS v4 + Zustand + Vitest + Tauri v2 scaffold; timing engine with game speed & civilization modifiers (Persians, Malay, Mayans, Chinese, Goths); configurable sliding-window teleprompter HUD; visual build editor; settings panel; and native bridge.
