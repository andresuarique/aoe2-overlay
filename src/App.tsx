import { OverlayView } from '@/features/overlay';

export function App() {
  return (
    <div className="flex h-full items-start justify-center overflow-auto bg-zinc-950 p-3 text-zinc-100">
      <OverlayView />
    </div>
  );
}
