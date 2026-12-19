import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS } from '@/types';
import { useOverlayStore, useSettingsStore } from '@/store';
import { OverlayView } from '../OverlayView';

const count = (role: string) => document.querySelectorAll(`[data-role="${role}"]`).length;
const clock = () => screen.getByLabelText('Game clock').textContent;

beforeEach(() => {
  act(() => {
    useSettingsStore.setState({ ...DEFAULT_SETTINGS });
    useOverlayStore.getState().resetTimer();
    useOverlayStore.setState({ selectedCivId: 'generic', isLocked: false });
  });
});

describe('OverlayView', () => {
  it('renders current + upcoming at t=0, then past/current/upcoming after jumping to step 2', () => {
    render(<OverlayView />);
    expect(count('past')).toBe(0);
    expect(count('current')).toBe(1);
    expect(count('upcoming')).toBe(1);

    fireEvent.click(screen.getByLabelText('Next step'));
    expect(count('past')).toBe(1);
    expect(count('current')).toBe(1);
    expect(count('upcoming')).toBe(1);
  });

  it('changes visible card counts with prev/next settings', () => {
    render(<OverlayView />);
    fireEvent.click(screen.getByLabelText('Next step'));
    fireEvent.click(screen.getByLabelText('Next step'));
    act(() => {
      useSettingsStore.getState().setPrevStepsCount(2);
      useSettingsStore.getState().setNextStepsCount(3);
    });
    expect(count('past')).toBe(2);
    expect(count('upcoming')).toBe(3);
    act(() => {
      useSettingsStore.getState().setPrevStepsCount(0);
      useSettingsStore.getState().setNextStepsCount(0);
    });
    expect(count('past')).toBe(0);
    expect(count('upcoming')).toBe(0);
    expect(count('current')).toBe(1);
  });

  it('recalculates timestamps earlier for persians than generic', () => {
    render(<OverlayView />);
    const countdown = () => {
      const text = document.querySelector('[data-role="upcoming"]')?.textContent ?? '';
      const match = /in (\d+):(\d+)/.exec(text);
      return Number(match?.[1]) * 60 + Number(match?.[2]);
    };
    const generic = countdown();
    fireEvent.click(screen.getByRole('combobox', { name: 'Civilization' }));
    fireEvent.click(screen.getByText('Persians'));
    expect(countdown()).toBeLessThan(generic);
  });

  it('translates structured actions live when the locale changes', () => {
    render(<OverlayView />);
    expect(screen.getAllByText('Send').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Build').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Sheep').length).toBeGreaterThan(0);

    act(() => {
      useSettingsStore.getState().setLocale('es');
    });
    expect(screen.getAllByText('Enviar').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Construir').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Ovejas').length).toBeGreaterThan(0);
    expect(screen.queryByText('Sheep')).toBeNull();
  });

  it('advances the clock with +5s and the active step with Next step', () => {
    render(<OverlayView />);
    expect(clock()).toBe('00:00');
    fireEvent.click(screen.getByText('+5s'));
    expect(clock()).toBe('00:05');

    fireEvent.click(screen.getByLabelText('Next step'));
    expect(clock()).not.toBe('00:05');
    expect(document.querySelector('[data-role="current"]')?.textContent).toContain('2');
  });
});
