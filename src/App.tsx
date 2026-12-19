import { useEffect } from 'react';
import { OverlayView } from '@/features/overlay';
import { StudioShell } from '@/features/studio';
import { getWindowRole } from '@/lib/nativeBridge';

export function App() {
  const isOverlay = getWindowRole() === 'overlay';

  useEffect(() => {
    if (!isOverlay) return;
    document.documentElement.classList.add('overlay-mode');
    document.body.classList.add('overlay-mode');
    return () => {
      document.documentElement.classList.remove('overlay-mode');
      document.body.classList.remove('overlay-mode');
    };
  }, [isOverlay]);

  if (isOverlay) {
    return (
      <div className="h-full w-full overflow-hidden p-1">
        <OverlayView />
      </div>
    );
  }

  return <StudioShell />;
}
