export interface IconTokenMeta {
  token: string;
  label: string;
  emoji: string;
  colorClass: string;
}

export const ICON_TOKENS: Record<string, IconTokenMeta> = {
  food: { token: '@food', label: 'Food', emoji: '🥩', colorClass: 'text-rose-400' },
  wood: { token: '@wood', label: 'Wood', emoji: '🪵', colorClass: 'text-emerald-400' },
  gold: { token: '@gold', label: 'Gold', emoji: '🪙', colorClass: 'text-amber-400' },
  stone: { token: '@stone', label: 'Stone', emoji: '🪨', colorClass: 'text-zinc-300' },
  villager: { token: '@villager', label: 'Villager', emoji: '👷', colorClass: 'text-sky-300' },
  house: { token: '@house', label: 'House', emoji: '🏠', colorClass: 'text-orange-300' },
  lumber_camp: { token: '@lumber_camp', label: 'Lumber Camp', emoji: '🪓', colorClass: 'text-emerald-300' },
  mill: { token: '@mill', label: 'Mill', emoji: '🌾', colorClass: 'text-yellow-300' },
  mining_camp: { token: '@mining_camp', label: 'Mining Camp', emoji: '⛏️', colorClass: 'text-amber-300' },
  barracks: { token: '@barracks', label: 'Barracks', emoji: '⚔️', colorClass: 'text-red-300' },
  stable: { token: '@stable', label: 'Stable', emoji: '🐎', colorClass: 'text-amber-300' },
  archery_range: { token: '@archery_range', label: 'Archery Range', emoji: '🏹', colorClass: 'text-lime-300' },
  boar: { token: '@boar', label: 'Boar', emoji: '🐗', colorClass: 'text-rose-300' },
  sheep: { token: '@sheep', label: 'Sheep', emoji: '🐑', colorClass: 'text-zinc-200' },
  berries: { token: '@berries', label: 'Berries', emoji: '🫐', colorClass: 'text-indigo-300' },
  farm: { token: '@farm', label: 'Farm', emoji: '🌱', colorClass: 'text-green-400' },
  loom: { token: '@loom', label: 'Loom', emoji: '🧵', colorClass: 'text-purple-300' },
  feudal: { token: '@feudal', label: 'Feudal Age', emoji: '🛡️', colorClass: 'text-sky-400' },
  castle: { token: '@castle', label: 'Castle Age', emoji: '🏰', colorClass: 'text-violet-400' },
  imperial: { token: '@imperial', label: 'Imperial Age', emoji: '👑', colorClass: 'text-amber-400' },
  scout: { token: '@scout', label: 'Scout', emoji: '🐴', colorClass: 'text-amber-200' },
  archer: { token: '@archer', label: 'Archer', emoji: '🎯', colorClass: 'text-lime-300' },
  knight: { token: '@knight', label: 'Knight', emoji: '🏇', colorClass: 'text-amber-300' },
  tc: { token: '@tc', label: 'Town Center', emoji: '🏛️', colorClass: 'text-zinc-100' },
};

export const ICON_TOKEN_LIST: IconTokenMeta[] = Object.values(ICON_TOKENS);
