import { OverlayView } from '@/features/overlay';
import { StudioShell } from '@/features/studio';
import { getWindowRole } from '@/lib/nativeBridge';

export function App() {
  return getWindowRole() === 'overlay' ? <OverlayView /> : <StudioShell />;
}
