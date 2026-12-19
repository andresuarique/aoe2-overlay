import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { COMMUNITY_BUILDS, SAMPLE_BUILDS } from '@/data';
import type { BuildOrder } from '@/types';

const INITIAL_BUILDS: BuildOrder[] = [...SAMPLE_BUILDS, ...COMMUNITY_BUILDS];

interface BuildState {
  builds: BuildOrder[];
  selectedBuildId: string;
  selectBuild: (id: string) => void;
  addBuild: (build: BuildOrder) => void;
  updateBuild: (build: BuildOrder) => void;
  deleteBuild: (id: string) => void;
  duplicateBuild: (id: string) => BuildOrder | null;
  resetSampleBuilds: () => void;
}

export const useBuildStore = create<BuildState>()(
  persist(
    (set, get) => ({
      builds: INITIAL_BUILDS,
      selectedBuildId: INITIAL_BUILDS[0]?.id ?? '',
      selectBuild: (id) => set({ selectedBuildId: id }),
      addBuild: (build) =>
        set((state) => ({
          builds: [build, ...state.builds],
          selectedBuildId: build.id,
        })),
      updateBuild: (build) =>
        set((state) => ({
          builds: state.builds.map((item) =>
            item.id === build.id ? { ...build, updatedAt: new Date().toISOString() } : item,
          ),
        })),
      deleteBuild: (id) =>
        set((state) => {
          const remaining = state.builds.filter((item) => item.id !== id);
          const nextSelected =
            state.selectedBuildId === id ? (remaining[0]?.id ?? '') : state.selectedBuildId;
          return { builds: remaining, selectedBuildId: nextSelected };
        }),
      duplicateBuild: (id) => {
        const source = get().builds.find((item) => item.id === id);
        if (!source) return null;
        const copy: BuildOrder = {
          ...source,
          id: `${source.id}-copy-${Date.now()}`,
          name: `${source.name} (Copy)`,
          steps: source.steps.map((step, idx) => ({
            ...step,
            id: `${step.id}-c${idx}-${Date.now()}`,
            resources: { ...step.resources },
            tcEvents: step.tcEvents ? [...step.tcEvents] : undefined,
          })),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          builds: [copy, ...state.builds],
          selectedBuildId: copy.id,
        }));
        return copy;
      },
      resetSampleBuilds: () =>
        set({
          builds: INITIAL_BUILDS,
          selectedBuildId: INITIAL_BUILDS[0]?.id ?? '',
        }),
    }),
    {
      name: 'aoe2-overlay-builds-v3',
    },
  ),
);
