export type IconCategory = 'resources' | 'eco' | 'buildings' | 'units' | 'techs' | 'ages';

export interface IconTokenMeta {
  token: string;
  label: string;
  src: string;
  category: IconCategory;
  colorClass: string;
}

export const ICON_TOKENS: Record<string, IconTokenMeta> = {
  food: { token: '@food', label: 'Food', src: '/icons/aoe2/food.webp', category: 'resources', colorClass: 'text-rose-300' },
  wood: { token: '@wood', label: 'Wood', src: '/icons/aoe2/wood.webp', category: 'resources', colorClass: 'text-emerald-300' },
  gold: { token: '@gold', label: 'Gold', src: '/icons/aoe2/gold.webp', category: 'resources', colorClass: 'text-amber-300' },
  stone: { token: '@stone', label: 'Stone', src: '/icons/aoe2/stone.webp', category: 'resources', colorClass: 'text-zinc-200' },
  villager: { token: '@villager', label: 'Villager', src: '/icons/aoe2/villager.webp', category: 'eco', colorClass: 'text-sky-200' },
  sheep: { token: '@sheep', label: 'Sheep', src: '/icons/aoe2/sheep.webp', category: 'eco', colorClass: 'text-zinc-200' },
  boar: { token: '@boar', label: 'Boar', src: '/icons/aoe2/boar.webp', category: 'eco', colorClass: 'text-rose-200' },
  deer: { token: '@deer', label: 'Deer', src: '/icons/aoe2/deer.webp', category: 'eco', colorClass: 'text-amber-200' },
  berries: { token: '@berries', label: 'Berries', src: '/icons/aoe2/berries.webp', category: 'eco', colorClass: 'text-indigo-200' },
  farm: { token: '@farm', label: 'Farm', src: '/icons/aoe2/farm.webp', category: 'eco', colorClass: 'text-emerald-200' },
  house: { token: '@house', label: 'House', src: '/icons/aoe2/house.webp', category: 'buildings', colorClass: 'text-orange-200' },
  tc: { token: '@tc', label: 'Town Center', src: '/icons/aoe2/tc.webp', category: 'buildings', colorClass: 'text-zinc-100' },
  lumber_camp: { token: '@lumber_camp', label: 'Lumber Camp', src: '/icons/aoe2/lumber_camp.webp', category: 'buildings', colorClass: 'text-emerald-200' },
  mill: { token: '@mill', label: 'Mill', src: '/icons/aoe2/mill.webp', category: 'buildings', colorClass: 'text-yellow-200' },
  mining_camp: { token: '@mining_camp', label: 'Mining Camp', src: '/icons/aoe2/mining_camp.webp', category: 'buildings', colorClass: 'text-amber-200' },
  barracks: { token: '@barracks', label: 'Barracks', src: '/icons/aoe2/barracks.webp', category: 'buildings', colorClass: 'text-red-200' },
  archery_range: { token: '@archery_range', label: 'Archery Range', src: '/icons/aoe2/archery_range.webp', category: 'buildings', colorClass: 'text-lime-200' },
  stable: { token: '@stable', label: 'Stable', src: '/icons/aoe2/stable.webp', category: 'buildings', colorClass: 'text-amber-200' },
  blacksmith: { token: '@blacksmith', label: 'Blacksmith', src: '/icons/aoe2/blacksmith.webp', category: 'buildings', colorClass: 'text-zinc-200' },
  market: { token: '@market', label: 'Market', src: '/icons/aoe2/market.webp', category: 'buildings', colorClass: 'text-amber-200' },
  castle_building: { token: '@castle_building', label: 'Castle', src: '/icons/aoe2/castle_building.webp', category: 'buildings', colorClass: 'text-stone-200' },
  palisade: { token: '@palisade', label: 'Palisade Wall', src: '/icons/aoe2/palisade.webp', category: 'buildings', colorClass: 'text-amber-200' },
  siege_workshop: { token: '@siege_workshop', label: 'Siege Workshop', src: '/icons/aoe2/siege_workshop.webp', category: 'buildings', colorClass: 'text-orange-200' },
  university: { token: '@university', label: 'University', src: '/icons/aoe2/university.webp', category: 'buildings', colorClass: 'text-sky-200' },
  militia: { token: '@militia', label: 'Militia', src: '/icons/aoe2/militia.webp', category: 'units', colorClass: 'text-red-200' },
  scout: { token: '@scout', label: 'Scout', src: '/icons/aoe2/scout.webp', category: 'units', colorClass: 'text-amber-200' },
  archer: { token: '@archer', label: 'Archer', src: '/icons/aoe2/archer.webp', category: 'units', colorClass: 'text-lime-200' },
  skirmisher: { token: '@skirmisher', label: 'Skirmisher', src: '/icons/aoe2/skirmisher.webp', category: 'units', colorClass: 'text-sky-200' },
  spearman: { token: '@spearman', label: 'Spearman', src: '/icons/aoe2/spearman.webp', category: 'units', colorClass: 'text-zinc-200' },
  knight: { token: '@knight', label: 'Knight', src: '/icons/aoe2/knight.webp', category: 'units', colorClass: 'text-amber-200' },
  battle_elephant: { token: '@battle_elephant', label: 'Battle Elephant', src: '/icons/aoe2/battle_elephant.webp', category: 'units', colorClass: 'text-rose-200' },
  mangonel: { token: '@mangonel', label: 'Mangonel', src: '/icons/aoe2/mangonel.webp', category: 'units', colorClass: 'text-orange-200' },
  loom: { token: '@loom', label: 'Loom', src: '/icons/aoe2/loom.webp', category: 'techs', colorClass: 'text-purple-200' },
  wheelbarrow: { token: '@wheelbarrow', label: 'Wheelbarrow', src: '/icons/aoe2/wheelbarrow.webp', category: 'techs', colorClass: 'text-amber-200' },
  double_bit_axe: { token: '@double_bit_axe', label: 'Double-Bit Axe', src: '/icons/aoe2/double_bit_axe.webp', category: 'techs', colorClass: 'text-emerald-200' },
  horse_collar: { token: '@horse_collar', label: 'Horse Collar', src: '/icons/aoe2/horse_collar.webp', category: 'techs', colorClass: 'text-emerald-200' },
  fletching: { token: '@fletching', label: 'Fletching', src: '/icons/aoe2/fletching.webp', category: 'techs', colorClass: 'text-lime-200' },
  bloodlines: { token: '@bloodlines', label: 'Bloodlines', src: '/icons/aoe2/bloodlines.webp', category: 'techs', colorClass: 'text-rose-200' },
  ballistics: { token: '@ballistics', label: 'Ballistics', src: '/icons/aoe2/ballistics.webp', category: 'techs', colorClass: 'text-sky-200' },
  dark: { token: '@dark', label: 'Dark Age', src: '/icons/aoe2/dark.webp', category: 'ages', colorClass: 'text-zinc-300' },
  feudal: { token: '@feudal', label: 'Feudal Age', src: '/icons/aoe2/feudal.webp', category: 'ages', colorClass: 'text-sky-300' },
  castle: { token: '@castle', label: 'Castle Age', src: '/icons/aoe2/castle.webp', category: 'ages', colorClass: 'text-violet-300' },
  imperial: { token: '@imperial', label: 'Imperial Age', src: '/icons/aoe2/imperial.webp', category: 'ages', colorClass: 'text-amber-300' },
};

export const AGE_ICON_SRC = {
  dark: '/icons/aoe2/dark.webp',
  feudal: '/icons/aoe2/feudal.webp',
  castle: '/icons/aoe2/castle.webp',
  imperial: '/icons/aoe2/imperial.webp',
} as const;

export const ICON_TOKEN_LIST: IconTokenMeta[] = Object.values(ICON_TOKENS);
