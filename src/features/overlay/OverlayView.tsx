import { useEffect, useMemo, useRef } from 'react';
import { GameIcon } from '@/components/GameIcon';
import { getCivilizationById } from '@/data';
import { computeBuildTimeline, getTeleprompterState, realToGameSeconds } from '@/engine';
import { useTranslation } from '@/i18n';
import {
  closeNativeOverlay,
  focusNativeStudio,
  getWindowRole,
  isTauriRuntime,
  resizeNativeOverlay,
  setNativeClickThrough,
} from '@/lib/nativeBridge';
import { playStepApproachingCue, playStepChangeCue } from '@/lib/soundCue';
import { useOverlayHotkeys } from '@/lib/useHotkeys';
import { useBuildStore, useOverlayStore, useSettingsStore } from '@/store';
import { OverlayControls } from './OverlayControls';
import { ResourceBar } from './ResourceBar';
import { StepCard } from './StepCard';

interface OverlayViewProps {
  onOpenStudio?: () => void;
}

const TICK_MS = 100;

export function OverlayView({ onOpenStudio }: OverlayViewProps) {
  const builds = useBuildStore((s) => s.builds);
  const selectedBuildId = useBuildStore((s) => s.selectedBuildId);
  const overlay = useOverlayStore();
  const settings = useSettingsStore();
  const { t } = useTranslation();
  const { isRunning, tick, isLocked } = overlay;
  const {
    prevStepsCount,
    nextStepsCount,
    gameSpeed,
    layout,
    opacity,
    scale,
    showResourceBar,
    soundEnabled,
    compactMode,
  } = settings;

  const activeBuild = builds.find((b) => b.id === selectedBuildId) ?? builds[0];
  const activeCiv = getCivilizationById(overlay.selectedCivId);
  const gameSpeedRef = useRef(gameSpeed);
  gameSpeedRef.current = gameSpeed;

  useEffect(() => {
    if (!isRunning) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      tick((now - last) / 1000, gameSpeedRef.current);
      last = now;
    }, TICK_MS);
    return () => clearInterval(id);
  }, [isRunning, tick]);

  const computedSteps = useMemo(
    () => computeBuildTimeline(activeBuild?.steps ?? [], activeCiv),
    [activeBuild, activeCiv],
  );
  const gameSeconds = realToGameSeconds(overlay.gameElapsedSeconds, 1, overlay.manualOffsetSeconds);
  const teleprompter = getTeleprompterState(
    computedSteps,
    gameSeconds,
    prevStepsCount,
    nextStepsCount,
    activeCiv,
  );
  const activeStep = computedSteps[teleprompter.activeIndex];

  useOverlayHotkeys(computedSteps);
  useEffect(() => {
    void setNativeClickThrough(isLocked);
  }, [isLocked]);

  useEffect(() => {
    const syncFromStorage = () => {
      void useBuildStore.persist.rehydrate();
      void useSettingsStore.persist.rehydrate();
    };
    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, []);

  const jumpTo = (index: number) => overlay.jumpToStep(index, computedSteps);
  const cycleWindow = () => {
    const next = (nextStepsCount + 1) % 4;
    settings.setNextStepsCount(next);
    settings.setPrevStepsCount(Math.min(1, next));
  };

  const prevActiveIndexRef = useRef<number>(teleprompter.activeIndex);
  const warnedForStepRef = useRef<number>(-1);

  useEffect(() => {
    const prevIdx = prevActiveIndexRef.current;
    prevActiveIndexRef.current = teleprompter.activeIndex;
    if (isRunning && soundEnabled && teleprompter.activeIndex > prevIdx) {
      playStepChangeCue();
    }
  }, [teleprompter.activeIndex, isRunning, soundEnabled]);

  const nextUpcoming = teleprompter.items.find((i) => i.role === 'upcoming');
  useEffect(() => {
    if (!isRunning || !soundEnabled || !nextUpcoming) return;
    const nextIdx = nextUpcoming.computed.index;
    if (
      nextUpcoming.secondsUntilStart > 0 &&
      nextUpcoming.secondsUntilStart <= 3 &&
      warnedForStepRef.current !== nextIdx
    ) {
      warnedForStepRef.current = nextIdx;
      playStepApproachingCue();
    }
  }, [isRunning, soundEnabled, nextUpcoming]);

  const handleHideOverlay = () => {
    if (isTauriRuntime()) {
      void closeNativeOverlay();
    } else {
      overlay.toggleVisible();
    }
  };

  const controls = (
    <OverlayControls
      gameSeconds={gameSeconds}
      isRunning={isRunning}
      isLocked={isLocked}
      soundEnabled={soundEnabled}
      compactMode={compactMode}
      scale={scale}
      civId={overlay.selectedCivId}
      gameSpeed={gameSpeed}
      prevStepsCount={prevStepsCount}
      nextStepsCount={nextStepsCount}
      onToggleRunning={overlay.toggleRunning}
      onReset={overlay.resetTimer}
      onPrevStep={() => jumpTo(teleprompter.activeIndex - 1)}
      onNextStep={() => jumpTo(teleprompter.activeIndex + 1)}
      onNudge={overlay.nudgeGameSeconds}
      onCivChange={overlay.setSelectedCivId}
      onSpeedChange={settings.setGameSpeed}
      onToggleLock={overlay.toggleLocked}
      onToggleSound={() => settings.setSoundEnabled(!soundEnabled)}
      onToggleCompact={() => settings.setCompactMode(!compactMode)}
      onScaleChange={(delta) => settings.setScale(scale + delta)}
      onHideOverlay={handleHideOverlay}
      onCycleWindow={cycleWindow}
      onOpenStudio={
        onOpenStudio ?? (isTauriRuntime() ? () => void focusNativeStudio() : undefined)
      }
    />
  );

  const renderCard = (item: (typeof teleprompter.items)[number]) => (
    <StepCard
      key={item.computed.step.id}
      item={item}
      progress={teleprompter.progress}
      locked={isLocked}
      compactMode={compactMode}
      onSelectStep={jumpTo}
      className={layout === 'compact-bar' ? 'min-w-[14rem] flex-1' : ''}
    />
  );

  const currentItem = teleprompter.items.find((i) => i.role === 'current');
  const resourceBar =
    showResourceBar && activeStep ? (
      <ResourceBar
        resources={activeStep.step.resources}
        estimatedVillagers={teleprompter.estimatedVillagers}
        compact={layout !== 'vertical-teleprompter'}
      />
    ) : null;

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTauriRuntime() || getWindowRole() !== 'overlay') return;
    const el = cardRef.current;
    if (!el) return;

    const syncSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        void resizeNativeOverlay(Math.ceil(rect.width) + 2, Math.ceil(rect.height) + 2);
      }
    };

    syncSize();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [scale, layout, isLocked, compactMode, prevStepsCount, nextStepsCount, showResourceBar, activeBuild?.id]);

  if (!overlay.isVisible) {
    return (
      <span className="inline-block rounded bg-zinc-900/80 px-2 py-0.5 text-[10px] text-zinc-500">
        {t('overlay.hiddenBadge', { hotkey: settings.hotkeys.toggleVisibility })}
      </span>
    );
  }

  return (
    <div
      ref={cardRef}
      className={`flex origin-top-left flex-col gap-1.5 rounded-xl bg-zinc-950/92 p-2 text-zinc-100 ring-1 ring-white/10 backdrop-blur-md ${
        layout === 'compact-bar'
          ? 'w-max max-w-[920px]'
          : compactMode
            ? 'w-[268px]'
            : 'w-[340px]'
      }`}
      style={{ opacity, transform: `scale(${scale})` }}
      data-layout={layout}
      aria-label="Build order overlay"
    >
      {activeBuild && (
        <div
          data-tauri-drag-region
          className="flex cursor-grab select-none items-center gap-2 px-1 active:cursor-grabbing"
        >
          {activeCiv.iconSrc && <GameIcon src={activeCiv.iconSrc} alt={activeCiv.name} size="md" />}
          <span className="truncate text-xs font-medium text-zinc-300">{activeBuild.name}</span>
        </div>
      )}
      {layout === 'minimal-card' ? (
        <>
          {currentItem && renderCard(currentItem)}
          {resourceBar}
          {controls}
        </>
      ) : layout === 'compact-bar' ? (
        <>
          {controls}
          <div className="flex flex-row items-stretch gap-1.5">{teleprompter.items.map(renderCard)}</div>
          {resourceBar}
        </>
      ) : (
        <>
          {controls}
          <div className="flex flex-col gap-2">{teleprompter.items.map(renderCard)}</div>
          {resourceBar}
        </>
      )}
      {isLocked && (
        <span className="self-end rounded bg-zinc-900/80 px-1.5 py-0.5 text-[10px] text-amber-300/80">
          {t('overlay.lockedBadge', { hotkey: settings.hotkeys.toggleLock })}
        </span>
      )}
    </div>
  );
}
