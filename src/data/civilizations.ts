import type { CivilizationProfile } from '@/types';

const STANDARD_WORK_RATE = {
  dark: 1.0,
  feudal: 1.0,
  castle: 1.0,
  imperial: 1.0,
};

export const CIVILIZATIONS: CivilizationProfile[] = [
  {
    id: 'generic',
    name: 'Generic (Standard)',
    startingVillagers: 3,
    tcWorkRate: STANDARD_WORK_RATE,
    ageUpSpeedMultiplier: 1.0,
    specialty: 'Standard AoE2 timing baseline',
    bonuses: ['Standard 25s villager creation and standard age-up durations.'],
  },
  {
    id: 'persians',
    name: 'Persians',
    iconSrc: '/icons/aoe2/civ_persians.webp',
    startingVillagers: 3,
    tcWorkRate: {
      dark: 1.05,
      feudal: 1.1,
      castle: 1.15,
      imperial: 1.2,
    },
    ageUpSpeedMultiplier: 1.0,
    specialty: 'Cavalry & faster Town Center production',
    bonuses: [
      'Start with +50 Food and +50 Wood',
      'Town Centers and Docks work 5%/10%/15%/20% faster in Dark/Feudal/Castle/Imperial',
      'Town Centers and Docks have 2x HP',
    ],
    uniqueUnits: [
      { name: 'War Elephant', role: 'Heavy tank cavalry' },
      { name: 'Savar', role: 'Anti-archer heavy cavalry (Paladin replacement)' },
    ],
    strongAgainst: ['Archers (Savar)', 'Booming civs'],
    counters: ['Halberdiers', 'Camels', 'Monks'],
  },
  {
    id: 'malay',
    name: 'Malay',
    iconSrc: '/icons/aoe2/civ_malay.webp',
    startingVillagers: 3,
    tcWorkRate: STANDARD_WORK_RATE,
    ageUpSpeedMultiplier: 1.66,
    specialty: 'Naval & ultra-fast Age advancement',
    bonuses: [
      'Advancing to the next Age is 66% faster',
      'Fish Traps cost 33% less and provide unlimited food',
      'Battle Elephants cost 30%/40% less in Castle/Imperial',
    ],
    uniqueUnits: [{ name: 'Karambit Warrior', role: '0.5-pop swarm infantry' }],
    strongAgainst: ['Slow-starting civs', 'Water maps'],
    counters: ['Heavy Archers', 'Champions', 'Scorpions'],
  },
  {
    id: 'mayans',
    name: 'Mayans',
    iconSrc: '/icons/aoe2/civ_mayans.webp',
    startingVillagers: 4,
    tcWorkRate: STANDARD_WORK_RATE,
    ageUpSpeedMultiplier: 1.0,
    specialty: 'Archers & longer-lasting resources',
    bonuses: [
      'Start with +1 Villager, -50 Food',
      'Resources last 15% longer',
      'Foot Archers cost 10%/20%/30% less in Feudal/Castle/Imperial',
    ],
    uniqueUnits: [{ name: 'Plumed Archer', role: 'Fast, tanky foot archer' }],
    strongAgainst: ['Infantry', 'Slow cavalry'],
    counters: ['Huskarls', 'Eagle Warriors', 'Skirmishers', 'Siege Onagers'],
  },
  {
    id: 'chinese',
    name: 'Chinese',
    iconSrc: '/icons/aoe2/civ_chinese.webp',
    startingVillagers: 6,
    tcWorkRate: STANDARD_WORK_RATE,
    ageUpSpeedMultiplier: 1.0,
    specialty: 'Flexible tech tree & strong eco start',
    bonuses: [
      'Start with +3 Villagers, -200 Food, -50 Wood',
      'Technologies cost 5%/10%/15% less in Feudal/Castle/Imperial',
      'Town Centers support 15 population and +7 LOS',
    ],
    uniqueUnits: [{ name: 'Chu Ko Nu', role: 'Multi-arrow archer' }],
    strongAgainst: ['Cavalry', 'Infantry'],
    counters: ['Siege Onagers', 'Skirmishers', 'Longbowmen'],
  },
  {
    id: 'goths',
    name: 'Goths',
    iconSrc: '/icons/aoe2/civ_goths.webp',
    startingVillagers: 3,
    tcWorkRate: STANDARD_WORK_RATE,
    ageUpSpeedMultiplier: 1.0,
    instantLoom: true,
    specialty: 'Infantry spam & instant Loom',
    bonuses: [
      'Loom is researched instantly',
      'Infantry cost 20%/25%/30%/35% less per Age',
      'Villagers deal +5 attack vs wild boar and carry +15 hunt',
    ],
    uniqueUnits: [{ name: 'Huskarl', role: 'High pierce-armor anti-archer infantry' }],
    strongAgainst: ['Archer civs'],
    counters: ['Hand Cannoneers', 'Champions', 'Cataphracts', 'Jaguar Warriors'],
  },
];

export function getCivilizationById(id: string): CivilizationProfile {
  return CIVILIZATIONS.find((civ) => civ.id === id) ?? CIVILIZATIONS[0];
}
