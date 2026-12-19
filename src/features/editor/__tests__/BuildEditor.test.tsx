import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { SAMPLE_BUILDS } from '@/data';
import { useBuildStore } from '@/store';
import { BuildEditor } from '../BuildEditor';

const times = () => screen.getAllByTestId('step-time').map((el) => el.textContent ?? '');
const toSeconds = (t: string) => {
  const [m, s] = t.split(':').map(Number);
  return m * 60 + s;
};
const selected = () => {
  const { builds, selectedBuildId } = useBuildStore.getState();
  return builds.find((b) => b.id === selectedBuildId)!;
};

beforeEach(() => {
  act(() => {
    useBuildStore.setState({
      builds: SAMPLE_BUILDS,
      selectedBuildId: SAMPLE_BUILDS[0].id,
    });
  });
});

describe('BuildEditor', () => {
  it('renders the build name and every step with a timestamp', () => {
    render(<BuildEditor />);
    const build = selected();
    expect((screen.getByLabelText('Build name') as HTMLInputElement).value).toBe(build.name);
    expect(screen.getAllByTestId('step-row')).toHaveLength(build.steps.length);
    for (const t of times()) expect(t).toMatch(/^\d+:\d{2}$/);
  });

  it('adds a step and persists it in the store', () => {
    render(<BuildEditor />);
    const before = selected().steps.length;
    fireEvent.click(screen.getByText('Add Step'));
    expect(screen.getAllByTestId('step-row')).toHaveLength(before + 1);
    expect(selected().steps).toHaveLength(before + 1);
  });

  it('recalculates timestamps earlier when previewing persians', () => {
    render(<BuildEditor />);
    const generic = times().map(toSeconds);
    fireEvent.click(screen.getByRole('combobox', { name: 'Preview civilization' }));
    fireEvent.click(screen.getByText('Persians'));
    const persians = times().map(toSeconds);
    expect(persians[persians.length - 1]).toBeLessThan(generic[generic.length - 1]);
  });

  it('inserts a token from the icon picker into the step instruction', () => {
    render(<BuildEditor />);
    fireEvent.change(screen.getByLabelText('Step 1 instruction'), { target: { value: 'Chop' } });
    fireEvent.click(screen.getByLabelText('Toggle icon picker for step 1'));
    fireEvent.click(screen.getByLabelText('Insert @wood'));
    expect(selected().steps[0].instruction).toContain('@wood');
    expect((screen.getByLabelText('Step 1 instruction') as HTMLInputElement).value).toBe('Chop @wood ');
  });
});
