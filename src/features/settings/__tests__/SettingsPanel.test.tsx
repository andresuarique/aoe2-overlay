import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useSettingsStore } from '@/store';
import { DEFAULT_SETTINGS } from '@/types';
import { SettingsPanel } from '../SettingsPanel';

describe('SettingsPanel', () => {
  beforeEach(() => {
    useSettingsStore.setState({ ...DEFAULT_SETTINGS });
  });

  it('updates step counts, summary and store', () => {
    render(<SettingsPanel />);
    fireEvent.change(screen.getByLabelText('Previous steps shown'), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText('Upcoming steps shown'), { target: { value: '2' } });
    expect(useSettingsStore.getState().prevStepsCount).toBe(3);
    expect(useSettingsStore.getState().nextStepsCount).toBe(2);
    expect(screen.getByTestId('window-summary').textContent).toBe(
      'Showing 6 steps (3 past • 1 current • 2 upcoming)',
    );
  });

  it('applies a game speed preset', () => {
    render(<SettingsPanel />);
    fireEvent.click(screen.getByRole('button', { name: '2.0x' }));
    expect(useSettingsStore.getState().gameSpeed).toBe(2.0);
  });

  it.each([
    ['Español', 'es', 'Ajustes del Overlay'],
    ['Français', 'fr', "Paramètres de l'Overlay"],
    ['Deutsch', 'de', 'Overlay-Einstellungen'],
  ] as const)('switches language to %s', (label, code, heading) => {
    render(<SettingsPanel />);
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(useSettingsStore.getState().locale).toBe(code);
    expect(screen.getByRole('heading', { name: heading })).toBeTruthy();
  });

  it('resets to defaults', () => {
    render(<SettingsPanel />);
    fireEvent.change(screen.getByLabelText('Previous steps shown'), { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: '2.0x' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset to Defaults' }));
    const state = useSettingsStore.getState();
    expect(state.prevStepsCount).toBe(1);
    expect(state.nextStepsCount).toBe(1);
    expect(state.gameSpeed).toBe(1.66);
  });
});
