# AoE2 Overlay

A lightweight, non-intrusive desktop overlay and visual build-order editor for **Age of Empires II: Definitive Edition**, built with **Tauri v2**, **React**, **TypeScript**, and **Tailwind CSS**.

> **Fair-play first:** This app never reads game memory, injects into the game process, or scrapes live screens. All timing is driven by a synchronized local timer, configurable game speed, and civilization-specific modifiers.

## Planned Features

- **Configurable Teleprompter Overlay:** Displays a sliding window of steps (e.g., 1 past + current + 1 upcoming by default, fully configurable) with clear visual hierarchy, progress bar, and target villager distribution (`Food / Wood / Gold / Stone`).
- **Dynamic Timing Engine:** Supports AoE2 game speeds (`1.0x`, `1.5x`, `1.7x`, `2.0x`, or custom) and civilization production modifiers (such as Persians' faster Town Center work rate per age, Malay faster age-up, Mayans/Chinese starting villagers, and Goths' instant Loom).
- **Live Resync & Global Hotkeys:** Start/pause, nudge timer (`+5s` / `-5s`), step forward/backward, and toggle click-through lock without leaving the game.
- **Visual Build Order Editor:** Separate desktop workspace for creating, organizing, and previewing build orders with icon tokens and `RTS_Overlay` JSON import support.
- **Civilizations Quick Reference (Phase 3):** Toggleable in-overlay matchup card showing civilization bonuses, unique units, and recommended counters.

## Architecture & Roadmap

See [docs/architecture.md](docs/architecture.md) for the full technical architecture, data models, timing engine formulas, and phased roadmap.

## Prerequisites (Windows)

- [Node.js](https://nodejs.org/) (v18+ LTS)
- [Rust & Cargo](https://rustup.rs/) (required for Tauri v2)
- Visual Studio C++ Build Tools (required by Rust on Windows)
- Run *Age of Empires II: Definitive Edition* in **Borderless Fullscreen** mode for the transparent overlay to appear above the game.
