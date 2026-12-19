import type { Age, BuildOrder, BuildStep, ResourceDistribution } from '@/types';

interface RtsOverlayStep {
  villager_count?: number;
  age?: number | string;
  time?: string;
  resources?: {
    wood?: number;
    food?: number;
    gold?: number;
    stone?: number;
    builder?: number;
    builders?: number;
  };
  notes?: string[];
}

interface RtsOverlayJson {
  name?: string;
  civilization?: string;
  author?: string;
  source?: string;
  build_order?: RtsOverlayStep[];
}

function parseAge(raw: number | string | undefined): Age {
  if (raw === 2 || raw === 'feudal' || raw === 'Feudal Age') return 'feudal';
  if (raw === 3 || raw === 'castle' || raw === 'Castle Age') return 'castle';
  if (raw === 4 || raw === 'imperial' || raw === 'Imperial Age') return 'imperial';
  return 'dark';
}

function parseTimeToSeconds(time?: string): number | undefined {
  if (!time) return undefined;
  const match = time.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return undefined;
  return Number(match[1]) * 60 + Number(match[2]);
}

function normalizeText(text: string): string {
  return text
    .replace(/@resource\/food\.png@/gi, '@food')
    .replace(/@resource\/wood\.png@/gi, '@wood')
    .replace(/@resource\/gold\.png@/gi, '@gold')
    .replace(/@resource\/stone\.png@/gi, '@stone')
    .replace(/@unit_generic\/villager\.png@/gi, '@villager')
    .replace(/@[a-z0-9_/-]+\.png@/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function mapResources(res?: RtsOverlayStep['resources']): ResourceDistribution {
  if (!res) return {};
  const out: ResourceDistribution = {};
  if (typeof res.food === 'number' && res.food > 0) out.food = res.food;
  if (typeof res.wood === 'number' && res.wood > 0) out.wood = res.wood;
  if (typeof res.gold === 'number' && res.gold > 0) out.gold = res.gold;
  if (typeof res.stone === 'number' && res.stone > 0) out.stone = res.stone;
  const builders = res.builders ?? res.builder;
  if (typeof builders === 'number' && builders > 0) out.builders = builders;
  return out;
}

export function importBuildOrderJson(rawJson: string): BuildOrder {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('Invalid JSON format.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('JSON root must be an object.');
  }

  const obj = parsed as Record<string, unknown>;

  // Native BuildOrder format
  if (typeof obj.name === 'string' && Array.isArray(obj.steps) && obj.steps.length > 0) {
    const native = obj as unknown as BuildOrder;
    return {
      ...native,
      id: `imported-${Date.now()}`,
      recommendedCivId: native.recommendedCivId || 'generic',
      tags: Array.isArray(native.tags) ? native.tags : ['Imported'],
      updatedAt: new Date().toISOString(),
    };
  }

  // RTS_Overlay JSON format
  const rts = obj as RtsOverlayJson;
  if (!Array.isArray(rts.build_order) || rts.build_order.length === 0) {
    throw new Error('Unsupported JSON: expected "steps" or RTS_Overlay "build_order" array.');
  }

  const now = Date.now();
  const steps: BuildStep[] = rts.build_order.map((item, idx) => {
    const notes = Array.isArray(item.notes) ? item.notes.map(normalizeText).filter(Boolean) : [];
    const instruction = notes[0] || `Step ${idx + 1}`;
    const note = notes.length > 1 ? notes.slice(1).join(' • ') : undefined;
    const manualGameSeconds = parseTimeToSeconds(item.time);

    return {
      id: `imp-${now}-${idx}`,
      age: parseAge(item.age),
      instruction,
      note,
      resources: mapResources(item.resources),
      targetVillagers:
        typeof item.villager_count === 'number' && item.villager_count > 0
          ? item.villager_count
          : undefined,
      manualGameSeconds,
    };
  });

  const civRaw = (rts.civilization || 'generic').toLowerCase();
  const knownCivs = ['generic', 'persians', 'malay', 'mayans', 'chinese', 'goths'];
  const recommendedCivId = knownCivs.includes(civRaw) ? civRaw : 'generic';

  return {
    id: `rts-import-${now}`,
    name: rts.name?.trim() || 'Imported RTS_Overlay Build',
    description: rts.source ? `Imported from ${rts.source}` : 'Imported from RTS_Overlay JSON',
    author: rts.author || 'RTS_Overlay',
    recommendedCivId,
    tags: ['Imported', 'RTS_Overlay'],
    steps,
    updatedAt: new Date().toISOString(),
  };
}
