import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Unlock,
} from 'lucide-react';
import { CIVILIZATIONS } from '@/data';
import { formatGameTime } from '@/engine';
import { useTranslation } from '@/i18n';
import { GAME_SPEED_PRESETS } from '@/types';

interface OverlayControlsProps {
  gameSeconds: number;
  isRunning: boolean;
  isLocked: boolean;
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
  onCycleWindow?: () => void;
  onOpenStudio?: () => void;
}

const BTN =
  'inline-flex h-7 items-center justify-center gap-1 rounded-md px-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-zinc-50';
const SELECT =
  'h-6 rounded-md bg-white/5 px-1.5 text-[11px] text-zinc-300 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400/60';

export function OverlayControls(props: OverlayControlsProps) {
  const { isRunning, isLocked } = props;
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-zinc-950/90 px-2 py-1.5 ring-1 ring-white/10 backdrop-blur-md">
      <div className="flex flex-wrap items-center gap-1">
        <span
          className="num min-w-[3.5rem] px-1 text-center text-lg font-semibold text-amber-300"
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
          {isRunning ? <Pause size={15} /> : <Play size={15} />}
        </button>
        <button type="button" className={BTN} aria-label="Reset timer" onClick={props.onReset}>
          <RotateCcw size={14} />
        </button>
        {!isLocked && (
          <>
            <span className="mx-0.5 h-4 w-px bg-white/10" aria-hidden="true" />
            <button type="button" className={BTN} aria-label="Prev step" onClick={props.onPrevStep}>
              <ChevronLeft size={15} />
            </button>
            <button type="button" className={BTN} aria-label="Next step" onClick={props.onNextStep}>
              <ChevronRight size={15} />
            </button>
            <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(-5)}>
              -5s
            </button>
            <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(5)}>
              +5s
            </button>
          </>
        )}
        <button
          type="button"
          className={`${BTN} ml-auto ${isLocked ? 'text-amber-300' : ''}`}
          aria-label="Toggle click-through lock"
          onClick={props.onToggleLock}
        >
          {isLocked ? <Lock size={14} /> : <Unlock size={14} />}
          <span>{isLocked ? 'Locked' : 'Unlocked'}</span>
        </button>
      </div>
      {!isLocked && (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-white/5 pt-1.5">
          <select
            className={SELECT}
            aria-label="Civilization"
            value={props.civId}
            onChange={(e) => props.onCivChange(e.target.value)}
          >
            {CIVILIZATIONS.map((civ) => (
              <option key={civ.id} value={civ.id}>
                {civ.name}
              </option>
            ))}
          </select>
          <select
            className={SELECT}
            aria-label="Game speed"
            value={props.gameSpeed}
            onChange={(e) => props.onSpeedChange(Number(e.target.value))}
          >
            {GAME_SPEED_PRESETS.map((preset) => (
              <option key={preset.value} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>
          {props.onCycleWindow && (
            <button
              type="button"
              className={`${BTN} num h-6 bg-white/5 text-[11px] ring-1 ring-white/10`}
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
              className={`${BTN} ml-auto h-6`}
              aria-label="Open studio"
              onClick={props.onOpenStudio}
            >
              <SlidersHorizontal size={13} />
              <span>{t('overlay.studio')}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
