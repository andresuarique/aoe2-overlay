import { AppSelect } from '@/components/AppSelect';
import { LOCALE_OPTIONS, useTranslation, type TranslationKey } from '@/i18n';
import { useSettingsStore } from '@/store';
import { formatGameSpeed, GAME_SPEED_PRESETS, type HotkeyBindings, type OverlayLayout } from '@/types';

const LAYOUTS: { id: OverlayLayout; labelKey: TranslationKey }[] = [
  { id: 'vertical-teleprompter', labelKey: 'settings.layoutVertical' },
  { id: 'compact-bar', labelKey: 'settings.layoutCompact' },
  { id: 'minimal-card', labelKey: 'settings.layoutMinimal' },
];

const HOTKEY_LABELS: Record<keyof HotkeyBindings, TranslationKey> = {
  toggleTimer: 'settings.hotkey.toggleTimer',
  nextStep: 'settings.hotkey.nextStep',
  prevStep: 'settings.hotkey.prevStep',
  nudgeForward: 'settings.hotkey.nudgeForward',
  nudgeBackward: 'settings.hotkey.nudgeBackward',
  toggleLock: 'settings.hotkey.toggleLock',
  toggleVisibility: 'settings.hotkey.toggleVisibility',
  toggleCivPanel: 'settings.hotkey.toggleCivPanel',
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
  const { t, locale, setLocale } = useTranslation();
  const total = 1 + s.prevStepsCount + s.nextStepsCount;

  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mx-auto flex max-w-xl flex-col gap-4">
        <h1 className="text-sm font-semibold text-zinc-100">{t('settings.title')}</h1>

        <Section title={t('settings.languageTitle')}>
          <p className="text-xs text-zinc-400">{t('settings.languageDesc')}</p>
          <div className="flex flex-wrap gap-2">
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                aria-pressed={locale === opt.code}
                onClick={() => setLocale(opt.code)}
                className={`rounded border px-3 py-1 text-xs ${
                  locale === opt.code
                    ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </Section>

        <Section title={t('settings.windowTitle')}>
          <Row label={t('settings.prevSteps')}>
            <span className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                aria-label={t('settings.prevSteps')}
                value={s.prevStepsCount}
                onChange={(e) => s.setPrevStepsCount(Number(e.target.value))}
              />
              <span className="w-4 text-right tabular-nums">{s.prevStepsCount}</span>
            </span>
          </Row>
          <Row label={t('settings.nextSteps')}>
            <span className="flex items-center gap-2">
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                aria-label={t('settings.nextSteps')}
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
            {t('settings.windowSummary', {
              total,
              prev: s.prevStepsCount,
              next: s.nextStepsCount,
            })}
          </p>
        </Section>

        <Section title={t('settings.speedTitle')}>
          <div className="flex flex-wrap gap-2">
            {GAME_SPEED_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                title={preset.label}
                aria-pressed={s.gameSpeed === preset.value}
                onClick={() => s.setGameSpeed(preset.value)}
                className={`rounded border px-2 py-1 text-xs tabular-nums ${
                  s.gameSpeed === preset.value
                    ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                {formatGameSpeed(preset.value)}
              </button>
            ))}
          </div>
          <Row label={`${t('settings.customSpeed')} (0.5–4.0)`}>
            <input
              type="number"
              min={0.5}
              max={4}
              step={0.01}
              aria-label={t('settings.customSpeed')}
              className={`${inputCls} w-20`}
              value={s.gameSpeed}
              onChange={(e) => s.setGameSpeed(Number(e.target.value))}
            />
          </Row>
        </Section>

        <Section title={t('settings.appearanceTitle')}>
          <Row label={t('settings.layout')}>
            <AppSelect
              size="xs"
              className="w-44"
              ariaLabel={t('settings.layout')}
              value={s.layout}
              onChange={(v) => s.setLayout(v as OverlayLayout)}
              options={LAYOUTS.map((l) => ({
                value: l.id,
                label: t(l.labelKey),
              }))}
            />
          </Row>
          <Row label={`${t('settings.opacity')} (${Math.round(s.opacity * 100)}%)`}>
            <input
              type="range"
              min={25}
              max={100}
              step={5}
              aria-label={t('settings.opacity')}
              value={Math.round(s.opacity * 100)}
              onChange={(e) => s.setOpacity(Number(e.target.value) / 100)}
            />
          </Row>
          <Row label={`${t('settings.scale')} (${Math.round(s.scale * 100)}%)`}>
            <input
              type="range"
              min={75}
              max={150}
              step={5}
              aria-label={t('settings.scale')}
              value={Math.round(s.scale * 100)}
              onChange={(e) => s.setScale(Number(e.target.value) / 100)}
            />
          </Row>
          <Row label={t('settings.showResourceBar')}>
            <input
              type="checkbox"
              aria-label={t('settings.showResourceBar')}
              checked={s.showResourceBar}
              onChange={(e) => s.setShowResourceBar(e.target.checked)}
            />
          </Row>
          <Row label={t('settings.soundEnabled')}>
            <input
              type="checkbox"
              aria-label={t('settings.soundEnabled')}
              checked={s.soundEnabled}
              onChange={(e) => s.setSoundEnabled(e.target.checked)}
            />
          </Row>
          <Row label={t('settings.compactMode')}>
            <input
              type="checkbox"
              aria-label={t('settings.compactMode')}
              checked={s.compactMode}
              onChange={(e) => s.setCompactMode(e.target.checked)}
            />
          </Row>
        </Section>

        <Section title={t('settings.hotkeysTitle')}>
          {(Object.keys(HOTKEY_LABELS) as (keyof HotkeyBindings)[]).map((key) => (
            <Row key={key} label={t(HOTKEY_LABELS[key])}>
              <input
                type="text"
                aria-label={t(HOTKEY_LABELS[key])}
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
          {t('settings.resetDefaults')}
        </button>
      </div>
    </div>
  );
}
