import { useSettingsStore } from '@/store';
import { GAME_SPEED_PRESETS, type HotkeyBindings, type OverlayLayout } from '@/types';

const LAYOUTS: { id: OverlayLayout; label: string }[] = [
  { id: 'vertical-teleprompter', label: 'Vertical teleprompter' },
  { id: 'compact-bar', label: 'Compact bar' },
  { id: 'minimal-card', label: 'Minimal card' },
];

const HOTKEY_LABELS: Record<keyof HotkeyBindings, string> = {
  toggleTimer: 'Start / pause timer',
  nextStep: 'Next step',
  prevStep: 'Previous step',
  nudgeForward: 'Nudge +5s',
  nudgeBackward: 'Nudge -5s',
  toggleLock: 'Lock / unlock overlay',
  toggleVisibility: 'Show / hide overlay',
  toggleCivPanel: 'Toggle civ panel',
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded border border-zinc-800 bg-zinc-900/60 p-4">
      <h2 className="text-xs font-bold uppercase tracking-wider text-amber-400">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex items-center justify-between gap-4 text-xs text-zinc-300">
      <span>{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  'rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs tabular-nums text-zinc-100';

export function SettingsPanel() {
  const s = useSettingsStore();
  const total = 1 + s.prevStepsCount + s.nextStepsCount;

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mx-auto flex max-w-xl flex-col gap-4">
        <Section title="Teleprompter Window">
          <Row label="Previous steps shown">
            <span className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                aria-label="Previous steps shown"
                value={s.prevStepsCount}
                onChange={(e) => s.setPrevStepsCount(Number(e.target.value))}
              />
              <span className="w-4 text-right tabular-nums">{s.prevStepsCount}</span>
            </span>
          </Row>
          <Row label="Upcoming steps shown">
            <span className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                aria-label="Upcoming steps shown"
                value={s.nextStepsCount}
                onChange={(e) => s.setNextStepsCount(Number(e.target.value))}
              />
              <span className="w-4 text-right tabular-nums">{s.nextStepsCount}</span>
            </span>
          </Row>
          <p
            data-testid="window-summary"
            className="self-start rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] tabular-nums text-zinc-300"
          >
            {`Showing ${total} steps (${s.prevStepsCount} past • 1 current • ${s.nextStepsCount} upcoming)`}
          </p>
        </Section>

        <Section title="Game Speed">
          <div className="flex flex-wrap gap-2">
            {GAME_SPEED_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                aria-pressed={s.gameSpeed === preset.value}
                onClick={() => s.setGameSpeed(preset.value)}
                className={`rounded border px-2 py-1 text-xs tabular-nums ${
                  s.gameSpeed === preset.value
                    ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                {preset.value.toFixed(1)}x
              </button>
            ))}
          </div>
          <Row label="Custom speed (0.5–4.0)">
            <input
              type="number"
              min={0.5}
              max={4}
              step={0.1}
              aria-label="Custom game speed"
              className={`${inputCls} w-20`}
              value={s.gameSpeed}
              onChange={(e) => s.setGameSpeed(Number(e.target.value))}
            />
          </Row>
        </Section>

        <Section title="Appearance & Layout">
          <Row label="Layout">
            <select
              aria-label="Layout"
              className={inputCls}
              value={s.layout}
              onChange={(e) => s.setLayout(e.target.value as OverlayLayout)}
            >
              {LAYOUTS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </Row>
          <Row label={`Opacity (${Math.round(s.opacity * 100)}%)`}>
            <input
              type="range"
              min={25}
              max={100}
              step={5}
              aria-label="Opacity"
              value={Math.round(s.opacity * 100)}
              onChange={(e) => s.setOpacity(Number(e.target.value) / 100)}
            />
          </Row>
          <Row label={`UI scale (${Math.round(s.scale * 100)}%)`}>
            <input
              type="range"
              min={75}
              max={150}
              step={5}
              aria-label="UI scale"
              value={Math.round(s.scale * 100)}
              onChange={(e) => s.setScale(Number(e.target.value) / 100)}
            />
          </Row>
          <Row label="Show pinned resource bar">
            <input
              type="checkbox"
              aria-label="Show pinned resource bar"
              checked={s.showResourceBar}
              onChange={(e) => s.setShowResourceBar(e.target.checked)}
            />
          </Row>
        </Section>

        <Section title="Global Hotkeys">
          {(Object.keys(HOTKEY_LABELS) as (keyof HotkeyBindings)[]).map((key) => (
            <Row key={key} label={HOTKEY_LABELS[key]}>
              <input
                type="text"
                aria-label={HOTKEY_LABELS[key]}
                className={`${inputCls} w-36`}
                value={s.hotkeys[key]}
                onChange={(e) => s.setHotkey(key, e.target.value)}
              />
            </Row>
          ))}
        </Section>

        <button
          type="button"
          onClick={s.resetSettings}
          className="self-start rounded border border-zinc-700 px-3 py-1.5 text-xs text-zinc-200 hover:border-amber-400"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
