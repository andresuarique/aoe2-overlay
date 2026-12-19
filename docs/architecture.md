# Technical Architecture & Plan — AoE2 Overlay

Technical design for a lightweight Windows desktop application for *Age of Empires II: Definitive Edition*, built with **Tauri v2 + React + TypeScript + Tailwind CSS**.

---

## 1. High-Level Architecture (Multi-Window Tauri v2)

The application separates **editing and management** from the **in-game HUD** using two independent windows coordinated by Tauri:

```mermaid
flowchart LR
    subgraph Frontend ["Frontend (React + TypeScript + Tailwind)"]
        MainWin["Main Window\n(Library, Editor, Settings)"]
        OverlayWin["Overlay Window\n(Teleprompter HUD, Click-Through)"]
        Engine["Timing Engine\n(Game Speed + Civ Modifiers)"]
    end

    subgraph Backend ["Native Backend (Rust / Tauri v2)"]
        WinMgr["Window Manager\n(Always-on-top, Click-through)"]
        Hotkeys["Global Shortcuts\n(Works while AoE2 is focused)"]
        Storage["Local Persistence\n(JSON in AppData)"]
    end

    MainWin <-->|"Tauri Events"| OverlayWin
    MainWin --> Engine
    OverlayWin --> Engine
    Hotkeys -->|"play/pause, +5s/-5s, lock, civs"| OverlayWin
    WinMgr --> OverlayWin
    MainWin <--> Storage
```

### Window Behavior
1. **Main Window (Studio Mode):**
   * Standard desktop window for browsing the build order library, editing steps visually, and configuring preferences.
   * Clicking **Launch Overlay** opens or updates the floating HUD window.
2. **Overlay Window (In-Game Mode):**
   * `decorations: false`, `transparent: true`, `alwaysOnTop: true`, `skipTaskbar: true`.
   * **Locked Mode (default in-game):** `setIgnoreCursorEvents(true)` lets all mouse clicks pass directly through to the game.
   * **Quick Edit Mode (hotkey, e.g., `Alt+L`):** temporarily unlocks cursor interaction so the user can drag, resize, or adjust opacity.

> **Note:** On Windows, *Age of Empires II: DE* must run in **Borderless Fullscreen** mode for any transparent desktop overlay to render on top of the game.

---

## 2. Project Structure

```text
aoe2-overlay/
├── src/                          # Frontend (React + TypeScript + Vite)
│   ├── engine/                   # Pure logic (unit-tested with Vitest)
│   │   ├── timerEngine.ts        # Match clock (real time -> game time)
│   │   ├── stepCalculator.ts     # Step timestamps from pop/actions + civ profile
│   │   ├── teleprompter.ts       # Sliding window (prevCount, current, nextCount)
│   │   └── rtsOverlayImport.ts   # RTS_Overlay JSON importer
│   ├── data/
│   │   ├── civilizations.ts      # Civ timing profiles + Phase 3 reference data
│   │   ├── sampleBuilds.ts       # Built-in sample build orders
│   │   └── icons.ts              # Token-to-icon mapping (@wood, @villager, @feudal...)
│   ├── store/                    # Global state (Zustand)
│   │   ├── useBuildStore.ts      # Build orders & CRUD
│   │   ├── useOverlayStore.ts    # Live timer state, active step, selected civ
│   │   └── useSettingsStore.ts   # Persisted user settings
│   ├── features/
│   │   ├── overlay/              # Floating HUD (teleprompter, resource bar, controls)
│   │   ├── editor/               # Block-based visual editor + live timing preview
│   │   ├── library/              # Filterable build order library
│   │   ├── settings/             # Step window, speed, hotkeys, opacity, scale
│   │   └── civs/                 # (Phase 3) Quick civ bonuses & counters panel
│   └── main.tsx                  # Routes based on Tauri window label
└── src-tauri/                    # Native backend (Rust)
    ├── src/
    │   ├── main.rs
    │   ├── lib.rs                # Plugin registration and Tauri commands
    │   ├── window_manager.rs     # Overlay control (click-through, position, bounds)
    │   ├── shortcuts.rs          # Global shortcuts (tauri-plugin-global-shortcut)
    │   └── storage.rs            # Atomic JSON read/write in AppData
    └── tauri.conf.json           # Window definitions and capabilities
```

---

## 3. Data Models

### Build Order & Steps
Steps can be defined either by **economic milestones (target villagers / TC actions)**—so the engine recalculates timestamps per civilization—or by **explicit manual game time**:

```ts
export type Age = 'dark' | 'feudal' | 'castle' | 'imperial';

export interface ResourceDistribution {
  food?: number;
  wood?: number;
  gold?: number;
  stone?: number;
  builders?: number;
}

export interface BuildStep {
  id: string;
  age: Age;
  /** Short instruction supporting icon tokens, e.g. "Send 2 to @wood and build @lumber_camp" */
  instruction: string;
  /** Optional secondary reminder, e.g. "Lure boar with villager #10" */
  note?: string;
  /** Target villager distribution when this step completes */
  resources: ResourceDistribution;

  // Timing definition (automatic or manual):
  /** Target total villagers (engine derives exact game timestamp) */
  targetVillagers?: number;
  /** Extra Town Center actions before this step */
  tcEvents?: ('loom' | 'feudal_age' | 'castle_age' | 'imperial_age')[];
  /** Manual override in game seconds */
  manualGameSeconds?: number;
}

export interface BuildOrder {
  id: string;
  name: string;
  description?: string;
  author?: string;
  recommendedCivId: string;
  tags: string[];
  steps: BuildStep[];
  updatedAt: string;
}
```

### Civilization Profile (Phase 1 Timing + Phase 3 Reference)
```ts
export interface CivilizationProfile {
  id: string; // e.g. "persians", "malay", "mayans", "generic"
  name: string;

  // --- Phase 1: Timing Engine Modifiers ---
  startingVillagers: number; // Standard: 3 (Mayans: 4, Chinese: 6)
  /** Town Center work rate multiplier per age */
  tcWorkRate: Record<Age, number>; // Standard: 1.0 | Persians: { dark: 1.05, feudal: 1.10, castle: 1.15, imperial: 1.20 }
  /** Age-up research speed multiplier (Malay: 1.66) */
  ageUpSpeedMultiplier: number;
  /** Instant Loom (Goths: true) */
  instantLoom?: boolean;

  // --- Phase 3: Quick Reference Panel ---
  specialty?: string;
  bonuses?: string[];
  uniqueUnits?: { name: string; role: string }[];
  strongAgainst?: string[];
  counters?: string[];
}
```

### Overlay Settings
```ts
export interface OverlaySettings {
  /** Number of completed steps shown above the active step (default: 1) */
  prevStepsCount: number;
  /** Number of upcoming steps shown below the active step (default: 1) */
  nextStepsCount: number;
  /** Game speed multiplier: 1.0 (Slow), 1.5 (Casual), 1.7 (Normal/Ranked), 2.0 (Fast), or custom */
  gameSpeed: number;
  /** Overlay layout preset */
  layout: 'vertical-teleprompter' | 'compact-bar' | 'minimal-card';
  /** Background opacity (0.2 - 1.0) */
  opacity: number;
  /** UI scale factor (0.8 - 1.5) */
  scale: number;
  /** Show pinned villager resource distribution bar */
  showResourceBar: boolean;
  /** Configurable global hotkeys */
  hotkeys: {
    toggleTimer: string;      // e.g. "Alt+Space"
    nextStep: string;         // e.g. "Alt+Right"
    prevStep: string;         // e.g. "Alt+Left"
    nudgeForward: string;     // e.g. "Alt+Up" (+5s)
    nudgeBackward: string;    // e.g. "Alt+Down" (-5s)
    toggleLock: string;       // e.g. "Alt+L" (click-through toggle)
    toggleVisibility: string; // e.g. "Alt+H"
    toggleCivPanel: string;   // e.g. "Alt+C" (Phase 3)
  };
}
```

---

## 4. Timing Engine & Teleprompter

### Real Time vs. Game Time
1. **Base clock:**
   `gameSeconds = (realElapsedSeconds * gameSpeed) + manualOffsetSeconds`
2. **Production durations by age:**
   * Standard villager: `25s` game time -> with civ modifier: `25 / tcWorkRate[age]` (e.g., Persians in Dark Age: `25 / 1.05 ≈ 23.81s`).
   * Loom: `25 / tcWorkRate[age]` (or `0s` if `instantLoom`).
   * Feudal Age research: `130 / (tcWorkRate['dark'] * ageUpSpeedMultiplier)` (e.g., Malay: `130 / 1.66 ≈ 78.3s`).
3. **Sliding Window (Teleprompter):**
   * Given `activeStepIndex` (derived from `gameSeconds`, or manually jumped via `nextStep`/`prevStep` which re-anchors `manualOffsetSeconds`):
   * Renders steps from `max(0, active - prevStepsCount)` to `min(len - 1, active + nextStepsCount)`.
   * Visual hierarchy by role:
     * **`past`**: compact, dimmed (~50% opacity), completed indicator.
     * **`current`**: larger typography, accent border, live progress bar to next step, and resource distribution summary.
     * **`upcoming`**: medium emphasis with live game-time countdown (e.g., `in 0:14`).

---

## 5. Phased Roadmap

| Phase | Scope | Deliverable |
| :--- | :--- | :--- |
| **Phase 1 — Core MVP** | Tauri v2 scaffold + Timing engine (game speeds & civ profiles: Standard, Persians, Malay, Mayans, Chinese, Goths) + Configurable teleprompter overlay + Global hotkeys + 3 sample builds. | Lightweight Windows app usable in live matches. |
| **Phase 2 — Visual Editor & Library** | Main studio window with build order CRUD, drag-and-drop block editor, icon token autocomplete (`@wood`, `@gold`, etc.), live timing preview per civ, and `RTS_Overlay` JSON importer. | Clean visual editing with zero manual JSON editing. |
| **Phase 3 — Civilizations & Counters** | AoE2 DE civilization database + toggleable in-overlay matchup view (`Alt+C`) showing *My Civ vs. Opponent Civ*: bonuses, unique units, and counters. | Fast tactical reference during loading screen or match. |
| **Phase 4 — Polish & Extras** | Optional audio/TTS alerts, Feudal/Castle branching paths, custom layout presets, and optional post-match `.aoe2record` replay analyzer. | Full-featured companion overlay. |
