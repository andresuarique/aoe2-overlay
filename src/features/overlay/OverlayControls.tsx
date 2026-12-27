import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Lock,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppSelect } from '@/components/AppSelect';
import { CIVILIZATIONS } from '@/data';
import { formatGameTime } from '@/engine';
import { useTranslation } from '@/i18n';
import { formatGameSpeed, GAME_SPEED_PRESETS } from '@/types';

interface OverlayControlsProps {
  gameSeconds: number;
  isRunning: boolean;
  isLocked: boolean;
  soundEnabled: boolean;
  compactMode: boolean;
  scale: number;
  civId: string;
  gameSpeed: number;
  prevStepsCount?: number;
  nextStepsCount?: number;
  onToggleRunning: () => void;
  onReset: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onNudge: (deltaSeconds: number) => void;
  onCivChange: (civId: string) => void;
  onSpeedChange: (speed: number) => void;
  onToggleLock: () => void;
  onToggleSound: () => void;
  onToggleCompact: () => void;
  onScaleChange: (delta: number) => void;
  onHideOverlay: () => void;
  onCycleWindow?: () => void;
  onOpenStudio?: () => void;
}

const BTN =
  'inline-flex h-6 items-center justify-center gap-0.5 rounded px-1 text-[11px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-zinc-50';

export function OverlayControls(props: OverlayControlsProps) {
  const { isRunning, isLocked, soundEnabled, compactMode, scale } = props;
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-1 rounded-lg bg-zinc-950/85 px-1.5 py-1 ring-1 ring-white/10">
      <div className="flex flex-wrap items-center gap-0.5">
        <span
          className="num min-w-[2.9rem] px-0.5 text-center text-sm font-semibold text-amber-300"
          aria-label="Game clock"
        >
          {formatGameTime(props.gameSeconds)}
        </span>
        <button
          type="button"
          className={BTN}
          aria-label={isRunning ? 'Pause timer' : 'Play timer'}
          onClick={props.onToggleRunning}
        >
          {isRunning ? <Pause size={12} /> : <Play size={12} />}
        </button>
        <button type="button" className={BTN} aria-label="Reset timer" onClick={props.onReset}>
          <RotateCcw size={11} />
        </button>
        {!isLocked && (
          <>
            <span className="mx-0.5 h-3.5 w-px bg-white/10" aria-hidden="true" />
            <button type="button" className={BTN} aria-label="Prev step" onClick={props.onPrevStep}>
              <ChevronLeft size={13} />
            </button>
            <button type="button" className={BTN} aria-label="Next step" onClick={props.onNextStep}>
              <ChevronRight size={13} />
            </button>
            <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(-5)}>
              -5s
            </button>
            <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(5)}>
              +5s
            </button>
          </>
        )}
        <div className="ml-auto flex items-center gap-0.5">
          {!isLocked && (
            <>
              <button
                type="button"
                className={`${BTN} ${compactMode ? 'text-amber-300' : 'text-zinc-400'}`}
                aria-label="Toggle compact mode"
                title={t('overlay.compactMode')}
                onClick={props.onToggleCompact}
              >
                {compactMode ? <Maximize2 size={11} /> : <Minimize2 size={11} />}
              </button>
              <button
                type="button"
                className={`${BTN} ${soundEnabled ? 'text-zinc-300' : 'text-zinc-500'}`}
                aria-label="Toggle step sound"
                title={t('overlay.toggleSound')}
                onClick={props.onToggleSound}
              >
                {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
              </button>
            </>
          )}
          <button
            type="button"
            className={`${BTN} ${isLocked ? 'text-amber-300' : ''}`}
            aria-label="Toggle click-through lock"
            title={isLocked ? 'Locked (Alt+L)' : 'Unlocked (Alt+L)'}
            onClick={props.onToggleLock}
          >
            {isLocked ? <Lock size={12} /> : <Unlock size={12} />}
          </button>
          {!isLocked && (
            <button
              type="button"
              className={`${BTN} hover:text-rose-300`}
              aria-label="Hide overlay"
              title={t('overlay.hideOverlay')}
              onClick={props.onHideOverlay}
            >
              <EyeOff size={12} />
            </button>
          )}
        </div>
      </div>

      {!isLocked && !compactMode && (
        <div className="flex flex-wrap items-center gap-1 border-t border-white/5 pt-1">
          <AppSelect
            size="xs"
            className="w-28"
            ariaLabel="Civilization"
            value={props.civId}
            onChange={props.onCivChange}
            options={CIVILIZATIONS.map((civ) => ({
              value: civ.id,
              label: civ.name,
              iconSrc: civ.iconSrc,
            }))}
          />
          <AppSelect
            size="xs"
            className="w-[4.5rem]"
            ariaLabel="Game speed"
            value={String(props.gameSpeed)}
            onChange={(v) => props.onSpeedChange(Number(v))}
            options={[
              ...GAME_SPEED_PRESETS.map((preset) => ({
                value: String(preset.value),
                label: formatGameSpeed(preset.value),
              })),
              ...(GAME_SPEED_PRESETS.some((p) => p.value === props.gameSpeed)
                ? []
                : [{ value: String(props.gameSpeed), label: formatGameSpeed(props.gameSpeed) }]),
            ]}
          />
          <div className="inline-flex items-center rounded bg-white/5 ring-1 ring-white/10">
            <button
              type="button"
              className="inline-flex h-5 items-center px-1 text-zinc-300 hover:bg-white/10 hover:text-white"
              aria-label="Decrease overlay size"
              title={`${t('overlay.scaleDown')} (${Math.round(scale * 100)}%)`}
              onClick={() => props.onScaleChange(-0.1)}
            >
              <Minus size={10} />
            </button>
            <span className="num px-1 text-[10px] text-zinc-400">{Math.round(scale * 100)}%</span>
            <button
              type="button"
              className="inline-flex h-5 items-center px-1 text-zinc-300 hover:bg-white/10 hover:text-white"
              aria-label="Increase overlay size"
              title={`${t('overlay.scaleUp')} (${Math.round(scale * 100)}%)`}
              onClick={() => props.onScaleChange(0.1)}
            >
              <Plus size={10} />
            </button>
          </div>
          {props.onCycleWindow && (
            <button
              type="button"
              className={`${BTN} num h-5 bg-white/5 px-1.5 text-[10px] ring-1 ring-white/10`}
              aria-label="Cycle visible steps window"
              title="Visible steps (past-current-next)"
              onClick={props.onCycleWindow}
            >
              {props.prevStepsCount ?? 0}-1-{props.nextStepsCount ?? 0}
            </button>
          )}
          {props.onOpenStudio && (
            <button
              type="button"
              className={`${BTN} ml-auto h-5 text-[10px]`}
              aria-label="Open studio"
              onClick={props.onOpenStudio}
            >
              <SlidersHorizontal size={11} />
              <span>{t('overlay.studio')}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
