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
  'inline-flex h-7 items-center justify-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-1.5 text-xs text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800';
const SELECT =
  'h-7 rounded border border-zinc-700 bg-zinc-900 px-1 text-xs text-zinc-200 focus:border-amber-500 focus:outline-none';

export function OverlayControls(props: OverlayControlsProps) {
  const { isRunning, isLocked } = props;
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded border border-zinc-800 bg-zinc-950/90 p-1.5">
      <span className="num min-w-[3.5rem] text-center text-lg font-bold text-amber-400" aria-label="Game clock">
        {formatGameTime(props.gameSeconds)}
      </span>
      <button
        type="button"
        className={BTN}
        aria-label={isRunning ? 'Pause timer' : 'Play timer'}
        onClick={props.onToggleRunning}
      >
        {isRunning ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <button type="button" className={BTN} aria-label="Reset timer" onClick={props.onReset}>
        <RotateCcw size={14} />
      </button>
      {!isLocked && (
        <>
          <button type="button" className={BTN} aria-label="Prev step" onClick={props.onPrevStep}>
            <ChevronLeft size={14} />
          </button>
          <button type="button" className={BTN} aria-label="Next step" onClick={props.onNextStep}>
            <ChevronRight size={14} />
          </button>
          <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(-5)}>
            -5s
          </button>
          <button type="button" className={`${BTN} num`} onClick={() => props.onNudge(5)}>
            +5s
          </button>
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
              className={`${BTN} num`}
              aria-label="Cycle visible steps window"
              title="Visible steps (past/next)"
              onClick={props.onCycleWindow}
            >
              {props.prevStepsCount ?? 0}/{props.nextStepsCount ?? 0}
            </button>
          )}
          {props.onOpenStudio && (
            <button type="button" className={BTN} aria-label="Open studio" onClick={props.onOpenStudio}>
              <SlidersHorizontal size={14} />
            </button>
          )}
        </>
      )}
      <button
        type="button"
        className={`${BTN} ml-auto ${isLocked ? 'border-amber-500/70 text-amber-400' : ''}`}
        aria-label="Toggle click-through lock"
        onClick={props.onToggleLock}
      >
        {isLocked ? <Lock size={14} /> : <Unlock size={14} />}
        <span>{isLocked ? 'Locked' : 'Unlocked'}</span>
      </button>
    </div>
  );
}
