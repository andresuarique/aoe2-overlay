# AoE2 Overlay

A lightweight (~2.2 MB), non-intrusive Windows desktop build-order teleprompter overlay and visual editor for **Age of Empires II: Definitive Edition**, built with **Tauri v2**, **React**, **TypeScript**, and **Tailwind CSS**.

> **Fair-Play & Safety Guarantee:** AoE2 Overlay is 100% passive and offline. It **never** reads game memory, injects into game processes, captures/scrapes your screen (no OCR), or sends telemetry. All timings are driven purely by a local synchronized clock, game speed multiplier, and civilization production modifiers.

---

## Features

- **Teleprompter Overlay HUD:** Smoothly advances through steps by game time with a configurable sliding window (default: `1 past • 1 current • 1 upcoming`, adjustable `0–5` each), live progress bar, estimated integer villager counter, and pinned resource distribution (`Food / Wood / Gold / Stone / Builders`).
- **Ultra-Compact Mode & Quick Scale:** Toggle **Ultra-Compact Mode** (`268px` width, single-row controls, icons + counts only without redundant labels or notes) and adjust scale live (`70%–140%`) with automatic pixel-tight window resizing and zero scrollbars.
- **Dynamic Timing Engine:** Supports AoE2 game speeds (`1.0x`, `1.5x`, `1.7x` Ranked, `2.0x`, or custom) and civilization modifiers (e.g., **Persians** `+5%/+10%/+15%/+20%` Town Center speed by age, **Malay** `1.66x` age-up speed, **Mayans** / **Chinese** starting villagers, **Goths** instant Loom).
- **Subtle Audio Cues:** Optional Web Audio API cues (soft ping ~3 seconds before the next step + pleasant two-note chime on step transition), muteable from the overlay or Settings.
- **Visual Build Order Editor & Library:** Dedicated Studio window with a structured **Action Builder** (`Send`, `Build`, `Queue`, `Lure`, `Research`, `Advance`, `Train`, `Move`, `Seed` + count + AoE2 game icons) alongside optional free text, live civ-adjusted timestamp preview, and **12 preloaded build orders**.
- **Multi-Language UI & Build Steps:** Full support for **English (`EN`)**, **Spanish (`ES`)**, **French (`FR`)**, and **German (`DE`)** — structured actions and AoE2 icon labels translate automatically when switching language.
- **`RTS_Overlay` / `buildorderguide.com` Importer:** Paste single or concatenated JSON exports from `buildorderguide.com` (*Export for RTS*) or `RTS_Overlay` to import and auto-convert them into multi-language structured actions.
- **OS-Wide Global Hotkeys (Windows):** Works while playing AoE2 or when Click-Through lock is active; gameplay shortcuts automatically unregister when the overlay is hidden so they never interfere with browsers or other apps.

---

## Global Hotkeys (Windows Native App)

| Shortcut | Action |
| :--- | :--- |
| `Alt + Space` | Play / Pause match timer |
| `Alt + L` | Toggle Click-Through lock (clicks pass straight to AoE2) |
| `Alt + H` | Show / Hide floating overlay window |
| `Alt + Right` / `Alt + Left` | Jump to next / previous step |
| `Alt + Up` / `Alt + Down` | Nudge timer `+5s` / `-5s` to resync |

> **Tip:** Run *Age of Empires II: Definitive Edition* in **Borderless Fullscreen** mode so Windows renders the transparent overlay above the game.

---

## Security Architecture

- Strict Tauri Content Security Policy (`default-src 'self'`, `withGlobalTauri: false`).
- Principle of least privilege: `main` (Studio) and `overlay` windows use separate capability manifests (`capabilities/default.json` and `capabilities/overlay.json`).
- Strict JSON import validation (512 KB max payload, 200 max steps, fresh unique IDs).
- Zero external network calls at runtime; all 51 AoE2:DE `.webp` icons are bundled locally.

---

## Development & Building Installers

### Prerequisites (Windows)
- [Node.js](https://nodejs.org/) (v18+ LTS) and [pnpm](https://pnpm.io/)
- [Rust & Cargo](https://rustup.rs/)
- Visual Studio 2022 C++ Build Tools (`Microsoft.VisualStudio.Workload.VCTools`)

### Commands
```powershell
pnpm install          # Install dependencies
pnpm dev              # Web preview at http://localhost:1420
pnpm tauri dev        # Run native Windows desktop + floating overlay app
pnpm typecheck        # TypeScript check
pnpm test             # Run Vitest unit & component test suite
pnpm tauri build      # Build Windows NSIS (.exe) & MSI (.msi) installers
```

Compiled installers are output to:
- `src-tauri/target/release/bundle/nsis/AoE2 Overlay_0.1.0_x64-setup.exe`
- `src-tauri/target/release/bundle/msi/AoE2 Overlay_0.1.0_x64_en-US.msi`

---

## Credits & Acknowledgments

- **Inspired by [RTS_Overlay](https://github.com/CraftySalamander/RTS_Overlay)** by **CraftySalamander** — original inspiration for single-monitor AoE2 build-order overlays, JSON format compatibility, and source of the bundled AoE2:DE `.webp` icon assets.
- **Community Build Orders** sourced via [buildorderguide.com](https://www.buildorderguide.com) — credit to their respective authors (Jamie, Alzoom, Hera, Druzhina, Dobby, NiicKeD, rumdiidumdii, Morley Games).
- *Age of Empires II: Definitive Edition* assets and trademarks belong to Microsoft Corporation / Forgotten Empires. This is an unofficial, non-commercial fan companion tool.

See [docs/architecture.md](docs/architecture.md) for the full technical architecture and roadmap.
