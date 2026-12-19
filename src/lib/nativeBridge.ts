export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

export function getWindowRole(): 'overlay' | 'main' {
  if (typeof window === 'undefined') return 'main';
  const params = new URLSearchParams(window.location.search);
  return params.get('window') === 'overlay' ? 'overlay' : 'main';
}

export async function openNativeOverlay(): Promise<boolean> {
  if (!isTauriRuntime()) return false;
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('open_overlay_window');
    return true;
  } catch {
    return false;
  }
}

export async function closeNativeOverlay(): Promise<void> {
  if (!isTauriRuntime()) return;
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('close_overlay_window');
  } catch {
    // Graceful fallback when running outside Tauri
  }
}

export async function focusNativeStudio(): Promise<void> {
  if (!isTauriRuntime()) return;
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('focus_studio_window');
  } catch {
    // Graceful fallback when running outside Tauri
  }
}

export async function setNativeClickThrough(locked: boolean): Promise<void> {
  if (!isTauriRuntime()) return;
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('set_overlay_click_through', { locked });
  } catch {
    // Graceful fallback when running outside Tauri
  }
}

export async function resizeNativeOverlay(width: number, height: number): Promise<void> {
  if (!isTauriRuntime()) return;
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    await invoke('resize_overlay_window', { width, height });
  } catch {
    // Graceful fallback when running outside Tauri
  }
}
