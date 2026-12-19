import { ICON_TOKENS } from '@/data';
import type { Age, BuildOrder, BuildStep, ResourceDistribution, StepAction, TcEvent } from '@/types';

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
  civilization?: string | string[];
  author?: string;
  source?: string;
  description?: string;
  build_order?: RtsOverlayStep[];
}

const PATH_TO_KEY: Record<string, string> = {
  'resource/aoe2de_food.png': 'food',
  'resource/aoe2de_wood.png': 'wood',
  'resource/aoe2de_gold.png': 'gold',
  'resource/aoe2de_stone.png': 'stone',
  'resource/aoe2de_hammer.png': 'builder',
  'resource/berrybushde.png': 'berries',
  'resource/malevillde.jpg': 'villager',
  'resource/malevillde.png': 'villager',
  'unit_generic/villager.png': 'villager',
  'animal/sheep_aoe2de.png': 'sheep',
  'animal/boar_aoe2de.png': 'boar',
  'animal/deer_aoe2de.png': 'deer',
  'other/house_aoe2de.png': 'house',
  'town_center/towncenter_aoe2de.png': 'tc',
  'town_center/loomde.png': 'loom',
  'town_center/wheelbarrowde.png': 'wheelbarrow',
  'mill/mill_aoe2de.png': 'mill',
  'mill/farmde.png': 'farm',
  'lumber_camp/lumber_camp_aoe2de.png': 'lumber_camp',
  'mining_camp/mining_camp_aoe2de.png': 'mining_camp',
  'barracks/barracks_aoe2de.png': 'barracks',
  'barracks/militiade.png': 'militia',
  'barracks/spearman_aoe2de.png': 'spearman',
  'archery_range/archery_range_aoe2de.png': 'archery_range',
  'archery_range/archer_aoe2de.png': 'archer',
  'stable/stable_aoe2de.png': 'stable',
  'stable/scoutcavalry_aoe2de.png': 'scout',
  'stable/knight_aoe2de.png': 'knight',
  'stable/bloodlinesde.png': 'bloodlines',
  'blacksmith/blacksmith_aoe2de.png': 'blacksmith',
  'blacksmith/fletchingde.png': 'fletching',
  'market/market_aoe2de.png': 'market',
  'castle/castle_aoe2de.png': 'castle_building',
  'defensive_structures/palisade_wall_aoe2de.png': 'palisade',
  'siege_workshop/mangonel_aoe2de.png': 'mangonel',
  'university/university_aoe2_de.png': 'university',
  'university/ballisticsde.png': 'ballistics',
  'age/feudalageiconde_alpha.png': 'feudal',
  'age/castleageiconde_alpha.png': 'castle',
  'age/imperialageiconde_alpha.png': 'imperial',
};

const ALIAS_TO_KEY: Record<string, string> = {
  foodundertc: 'food',
  stragglertree: 'wood',
  towncenter: 'tc',
  lumbercamp: 'lumber_camp',
  miningcamp: 'mining_camp',
  archeryrange: 'archery_range',
  siegeworkshop: 'siege_workshop',
  palisadewall: 'palisade',
  wall: 'palisade',
  doublebitaxe: 'double_bit_axe',
  horsecollar: 'horse_collar',
  scoutcavalry: 'scout',
  battleelephant: 'battle_elephant',
  feudalage: 'feudal',
  castleage: 'castle',
  imperialage: 'imperial',
  castle: 'castle_building',
  barracks: 'barracks',
  stable: 'stable',
  house: 'house',
  mill: 'mill',
  farm: 'farm',
  market: 'market',
  blacksmith: 'blacksmith',
  university: 'university',
  loom: 'loom',
  wheelbarrow: 'wheelbarrow',
  fletching: 'fletching',
  bloodlines: 'bloodlines',
  ballistics: 'ballistics',
  food: 'food',
  wood: 'wood',
  gold: 'gold',
  stone: 'stone',
  sheep: 'sheep',
  boar: 'boar',
  deer: 'deer',
  berries: 'berries',
  archer: 'archer',
  knight: 'knight',
  militia: 'militia',
  spearman: 'spearman',
  skirmisher: 'skirmisher',
  mangonel: 'mangonel',
};

function resolveTargetKey(raw: string): string | undefined {
  const cleaned = raw.trim().replace(/^@/, '').replace(/\.+$/, '');
  const lower = cleaned.toLowerCase();
  if (ICON_TOKENS[lower]) return lower;
  const compact = lower.replace(/[^a-z0-9]/g, '');
  const mapped = ALIAS_TO_KEY[compact];
  if (mapped && ICON_TOKENS[mapped]) return mapped;
  return undefined;
}

function normalizeTokens(text: string): string {
  return text
    .replace(/@([^@]+)@/g, (_, inner: string) => {
      const key = PATH_TO_KEY[inner.toLowerCase()];
      if (key === 'builder') return '@builder';
      return key ? `@${key}` : '';
    })
    .replace(/\bfoodUnderTC\b/gi, '@food')
    .replace(/\bstragglerTree\b/gi, '@wood')
    .replace(/\bdoubleBitAxe\b/gi, '@double_bit_axe')
    .replace(/\bhorseCollar\b/gi, '@horse_collar')
    .replace(/\btownCenter\b/gi, '@tc')
    .replace(/\bscoutCavalry\b/gi, '@scout')
    .replace(/\bbattleElephant\b/gi, '@battle_elephant')
    .replace(/\bpalisadeWall\b/gi, '@palisade')
    .replace(/\bsiegeWorkshop\b/gi, '@siege_workshop')
    .replace(/\bfeudalAge\b/gi, '@feudal')
    .replace(/\bcastleAge\b/gi, '@castle')
    .replace(/\bimperialAge\b/gi, '@imperial')
    .replace(/\s{2,}/g, ' ')
    .trim();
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

function parseNoteToActions(
  normalized: string,
  idPrefix: string,
): { actions: StepAction[]; remainingText?: string; tcEvent?: TcEvent } {
  // Skip pure age section headers like "Before @feudal" or "In @castle"
  if (/^(Before|In)\s+@(feudal|castle|imperial)$/i.test(normalized)) {
    return { actions: [] };
  }

  // "Create N @villager on <target>" -> Send N to <target>
  const createMatch = normalized.match(/^Create\s+(\d+)\s+@villager\s+on\s+(\S+)$/i);
  if (createMatch) {
    const target = resolveTargetKey(createMatch[2]);
    if (target) {
      return {
        actions: [{ id: `${idPrefix}-0`, verb: 'send', count: Number(createMatch[1]), target }],
      };
    }
  }

  // "Move N @villager from <src> to <dst>" -> Move N to <dst>
  const moveMatch = normalized.match(/^Move\s+(\d+)\s+@villager\s+from\s+\S+\s+to\s+(\S+)$/i);
  if (moveMatch) {
    const rawDst = moveMatch[2].toLowerCase();
    if (rawDst === '@builder') {
      return { actions: [], remainingText: normalized.replace('@builder', 'Builders') };
    }
    const target = resolveTargetKey(moveMatch[2]);
    if (target) {
      return {
        actions: [{ id: `${idPrefix}-0`, verb: 'move', count: Number(moveMatch[1]), target }],
      };
    }
  }

  // "@builder 1 @house, 1 @barracks" -> Build actions
  if (/^@builder\s+/i.test(normalized)) {
    const body = normalized.replace(/^@builder\s+/i, '');
    const parts = body.split(',').map((p) => p.trim());
    const built: StepAction[] = [];
    for (let i = 0; i < parts.length; i++) {
      const m = parts[i].match(/^(\d+)\s+(\S+)$/);
      const target = m ? resolveTargetKey(m[2]) : undefined;
      if (m && target) {
        built.push({ id: `${idPrefix}-${i}`, verb: 'build', count: Number(m[1]), target });
      }
    }
    if (built.length === parts.length && built.length > 0) {
      return { actions: built };
    }
  }

  // "Click up to @feudal / @castle / @imperial"
  const ageUpMatch = normalized.match(/^Click\s+up\s+to\s+@(feudal|castle|imperial)$/i);
  if (ageUpMatch) {
    const ageKey = ageUpMatch[1].toLowerCase() as 'feudal' | 'castle' | 'imperial';
    return {
      actions: [{ id: `${idPrefix}-0`, verb: 'advance', target: ageKey }],
    };
  }

  // "Research <tech1>, <tech2>"
  const researchMatch = normalized.match(/^Research\s+(.+)$/i);
  if (researchMatch) {
    const parts = researchMatch[1].split(',').map((p) => p.trim());
    const researched: StepAction[] = [];
    let tcEvent: TcEvent | undefined;
    for (let i = 0; i < parts.length; i++) {
      const target = resolveTargetKey(parts[i]);
      if (target) {
        researched.push({ id: `${idPrefix}-${i}`, verb: 'research', target });
        if (target === 'loom') tcEvent = 'loom';
      }
    }
    if (researched.length === parts.length && researched.length > 0) {
      return { actions: researched, tcEvent };
    }
  }

  // "Train [N|∞] <unit>"
  const trainMatch = normalized.match(/^Train\s+(\d+|∞)\s+(\S+)$/i);
  if (trainMatch) {
    const target = resolveTargetKey(trainMatch[2]);
    if (target) {
      const count = trainMatch[1] === '∞' ? undefined : Number(trainMatch[1]);
      return { actions: [{ id: `${idPrefix}-0`, verb: 'train', count, target }] };
    }
  }

  // "Lure [N|undefined] <animal>" or "Push <animal>"
  const lureMatch = normalized.match(/^(?:Lure|Push)\s+(?:(\d+|undefined)\s+)?(\S+)$/i);
  if (lureMatch) {
    const target = resolveTargetKey(lureMatch[2]);
    if (target) {
      const count = lureMatch[1] && /^\d+$/.test(lureMatch[1]) ? Number(lureMatch[1]) : undefined;
      return { actions: [{ id: `${idPrefix}-0`, verb: 'lure', count, target }] };
    }
  }

  return { actions: [], remainingText: normalized.replace(/@builder/g, 'Build') };
}

const MAX_IMPORT_BYTES = 512 * 1024;
const MAX_STEPS_PER_BUILD = 200;

function splitConcatenatedJson(raw: string): unknown[] {
  if (raw.length > MAX_IMPORT_BYTES) {
    throw new Error('JSON input is too large (maximum 512 KB).');
  }
  const trimmed = raw.trim();
  if (!trimmed) throw new Error('Invalid JSON format.');
  try {
    const single = JSON.parse(trimmed);
    return Array.isArray(single) ? single : [single];
  } catch {
    // Support concatenated JSON objects like `{...}\n{...}`
    const results: unknown[] = [];
    let depth = 0;
    let start = -1;
    let inStr = false;
    let esc = false;
    for (let i = 0; i < trimmed.length; i++) {
      const c = trimmed[i];
      if (inStr) {
        if (esc) esc = false;
        else if (c === '\\') esc = true;
        else if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') {
        inStr = true;
        continue;
      }
      if (c === '{') {
        if (depth === 0) start = i;
        depth++;
      } else if (c === '}') {
        depth--;
        if (depth === 0 && start !== -1) {
          results.push(JSON.parse(trimmed.slice(start, i + 1)));
          start = -1;
        }
      }
    }
    if (results.length === 0) throw new Error('Invalid JSON format.');
    return results;
  }
}

function convertSingleObject(parsed: unknown, seedIndex: number): BuildOrder {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('JSON root must be an object.');
  }

  const obj = parsed as Record<string, unknown>;

  if (typeof obj.name === 'string' && Array.isArray(obj.steps) && obj.steps.length > 0) {
    const rawSteps = obj.steps.slice(0, MAX_STEPS_PER_BUILD);
    const sanitizedSteps: BuildStep[] = rawSteps.map((s, idx) => {
      const rec = (s && typeof s === 'object' ? s : {}) as Record<string, unknown>;
      return {
        id: `imp-step-${Date.now()}-${seedIndex}-${idx}`,
        age: parseAge(typeof rec.age === 'string' || typeof rec.age === 'number' ? rec.age : 'dark'),
        instruction: typeof rec.instruction === 'string' ? rec.instruction.slice(0, 400) : '',
        note: typeof rec.note === 'string' ? rec.note.slice(0, 400) : undefined,
        actions: Array.isArray(rec.actions) ? (rec.actions as StepAction[]) : undefined,
        resources: mapResources(rec.resources as RtsOverlayStep['resources']),
        targetVillagers:
          typeof rec.targetVillagers === 'number' && rec.targetVillagers > 0
            ? Math.min(200, Math.round(rec.targetVillagers))
            : undefined,
        tcEvents: Array.isArray(rec.tcEvents) ? (rec.tcEvents as TcEvent[]) : undefined,
        manualGameSeconds:
          typeof rec.manualGameSeconds === 'number' && rec.manualGameSeconds >= 0
            ? rec.manualGameSeconds
            : undefined,
      };
    });
    return {
      id: `imported-${Date.now()}-${seedIndex}`,
      name: obj.name.trim().slice(0, 120) || 'Imported Build Order',
      description: typeof obj.description === 'string' ? obj.description.slice(0, 300) : undefined,
      author: typeof obj.author === 'string' ? obj.author.slice(0, 80) : undefined,
      recommendedCivId:
        typeof obj.recommendedCivId === 'string' ? obj.recommendedCivId : 'generic',
      tags: Array.isArray(obj.tags)
        ? obj.tags.filter((t): t is string => typeof t === 'string').slice(0, 8)
        : ['Imported'],
      steps: sanitizedSteps,
      updatedAt: new Date().toISOString(),
    };
  }

  const rts = obj as RtsOverlayJson;
  if (!Array.isArray(rts.build_order) || rts.build_order.length === 0) {
    throw new Error('Unsupported JSON: expected "steps" or RTS_Overlay "build_order" array.');
  }

  const slug = (rts.name ?? 'imported')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  let prevAge: Age = 'dark';

  const steps: BuildStep[] = rts.build_order.map((item, idx) => {
    const age = parseAge(item.age);
    const rawNotes = Array.isArray(item.notes) ? item.notes.map(normalizeTokens).filter(Boolean) : [];
    const actions: StepAction[] = [];
    const freeTexts: string[] = [];
    const tcEvents: TcEvent[] = [];

    if (prevAge === 'dark' && age === 'feudal') tcEvents.push('feudal_age');
    else if (prevAge === 'feudal' && age === 'castle') tcEvents.push('castle_age');
    else if (prevAge === 'castle' && age === 'imperial') tcEvents.push('imperial_age');
    prevAge = age;

    rawNotes.forEach((line, nIdx) => {
      const parsedLine = parseNoteToActions(line, `${slug}-${idx}-${nIdx}`);
      actions.push(...parsedLine.actions);
      if (parsedLine.remainingText) freeTexts.push(parsedLine.remainingText);
      if (parsedLine.tcEvent && !tcEvents.includes(parsedLine.tcEvent)) {
        tcEvents.push(parsedLine.tcEvent);
      }
    });

    const instruction = actions.length === 0 ? freeTexts[0] || `Step ${idx + 1}` : '';
    const noteLines = actions.length === 0 ? freeTexts.slice(1) : freeTexts;
    const note = noteLines.length > 0 ? noteLines.join(' • ') : undefined;

    return {
      id: `${slug}-s${idx + 1}`,
      age,
      ...(actions.length > 0 ? { actions } : {}),
      instruction,
      ...(note ? { note } : {}),
      resources: mapResources(item.resources),
      targetVillagers:
        typeof item.villager_count === 'number' && item.villager_count > 0
          ? item.villager_count
          : undefined,
      ...(tcEvents.length > 0 ? { tcEvents } : {}),
      manualGameSeconds: parseTimeToSeconds(item.time),
    };
  });

  const civList = Array.isArray(rts.civilization)
    ? rts.civilization
    : typeof rts.civilization === 'string'
      ? rts.civilization.split(',').map((s) => s.trim())
      : [];
  const civRaw = civList.join(',').toLowerCase();
  const knownCivs = ['generic', 'persians', 'malay', 'mayans', 'chinese', 'goths', 'franks', 'incas'];
  const matchedCiv = knownCivs.find((c) => civRaw.includes(c.replace(/s$/, '')));
  const recommendedCivId = matchedCiv ?? 'generic';

  const tags: string[] = ['Community'];
  if (civList[0] && civList[0] !== 'Any') tags.push(civList[0]);
  if (/arabia/i.test(rts.name ?? '')) tags.push('Arabia');
  if (/scout/i.test(rts.name ?? '')) tags.push('Scouts');
  if (/archer/i.test(rts.name ?? '')) tags.push('Archers');
  if (/castle|boom|elephant/i.test(rts.name ?? '')) tags.push('Castle');
  if (/drush|rush/i.test(rts.name ?? '')) tags.push('Rush');

  return {
    id: `bog-${slug}-${seedIndex}`,
    name: rts.name?.trim() || 'Imported Build Order',
    description: rts.description?.trim() || (rts.source ? `Imported from ${rts.source}` : undefined),
    author: rts.author || 'Community',
    recommendedCivId,
    tags: [...new Set(tags)].slice(0, 4),
    steps,
    updatedAt: new Date().toISOString(),
  };
}

export function importMultipleBuildOrderJson(rawJson: string): BuildOrder[] {
  const objects = splitConcatenatedJson(rawJson);
  return objects.map((obj, idx) => convertSingleObject(obj, idx));
}

export function importBuildOrderJson(rawJson: string): BuildOrder {
  const [first] = importMultipleBuildOrderJson(rawJson);
  if (!first) throw new Error('No build order found in JSON.');
  return first;
}
