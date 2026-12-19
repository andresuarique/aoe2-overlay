import type { BuildOrder } from '@/types';

export const COMMUNITY_BUILDS: BuildOrder[] = [
  {
    "id": "bog-4-tc-boom-0",
    "name": "4 TC Boom",
    "description": "4 TC Boom",
    "author": "Jamie",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Castle"
    ],
    "steps": [
      {
        "id": "4-tc-boom-s1",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "4-tc-boom-s2",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-1-0-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 4
        },
        "targetVillagers": 10
      },
      {
        "id": "4-tc-boom-s3",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 4
        },
        "targetVillagers": 11
      },
      {
        "id": "4-tc-boom-s4",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-3-0-0",
            "verb": "send",
            "count": 3,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 10,
          "wood": 4
        },
        "targetVillagers": 14
      },
      {
        "id": "4-tc-boom-s5",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 11,
          "wood": 4
        },
        "targetVillagers": 15
      },
      {
        "id": "4-tc-boom-s6",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-5-0-0",
            "verb": "send",
            "count": 1,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 4
        },
        "targetVillagers": 16
      },
      {
        "id": "4-tc-boom-s7",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-6-0-0",
            "verb": "send",
            "count": 3,
            "target": "food"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 15,
          "wood": 4
        },
        "targetVillagers": 19
      },
      {
        "id": "4-tc-boom-s8",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-7-0-0",
            "verb": "send",
            "count": 6,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 15,
          "wood": 10
        },
        "targetVillagers": 25
      },
      {
        "id": "4-tc-boom-s9",
        "age": "dark",
        "actions": [
          {
            "id": "4-tc-boom-8-0-0",
            "verb": "send",
            "count": 2,
            "target": "gold"
          },
          {
            "id": "4-tc-boom-8-1-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 15,
          "wood": 10,
          "gold": 2
        },
        "targetVillagers": 27
      },
      {
        "id": "4-tc-boom-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "4-tc-boom-9-1-0",
            "verb": "move",
            "count": 3,
            "target": "wood"
          },
          {
            "id": "4-tc-boom-9-2-0",
            "verb": "move",
            "count": 1,
            "target": "berries"
          },
          {
            "id": "4-tc-boom-9-3-0",
            "verb": "move",
            "count": 7,
            "target": "deer"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 13,
          "gold": 2
        },
        "targetVillagers": 27,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "4-tc-boom-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "4-tc-boom-10-1-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "4-tc-boom-10-4-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "note": "2 Straggler Tree → @market • 1 Straggler Tree → @blacksmith",
        "resources": {
          "food": 12,
          "wood": 15,
          "gold": 2
        },
        "targetVillagers": 29
      },
      {
        "id": "4-tc-boom-s12",
        "age": "castle",
        "actions": [
          {
            "id": "4-tc-boom-11-1-0",
            "verb": "move",
            "count": 3,
            "target": "stone"
          },
          {
            "id": "4-tc-boom-11-2-0",
            "verb": "research",
            "target": "double_bit_axe"
          },
          {
            "id": "4-tc-boom-11-3-0",
            "verb": "research",
            "target": "horse_collar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 2,
          "stone": 3
        },
        "targetVillagers": 29,
        "tcEvents": [
          "castle_age"
        ]
      },
      {
        "id": "4-tc-boom-s13",
        "age": "castle",
        "actions": [
          {
            "id": "4-tc-boom-12-1-0",
            "verb": "build",
            "count": 3,
            "target": "tc"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 2,
          "stone": 3
        },
        "targetVillagers": 29
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.895Z"
  },
  {
    "id": "bog-22-pop-scouts-fast-castle-knights-arabia-1",
    "name": "22 Pop Scouts → Fast Castle Knights (Arabia)",
    "description": "Safe generic Arabia opening: four Scouts into a fast Castle Age and two-Stable Knights.",
    "author": "Alzoom",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Arabia",
      "Scouts",
      "Castle"
    ],
    "steps": [
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s1",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-0-0-0",
            "verb": "build",
            "count": 2,
            "target": "house"
          }
        ],
        "instruction": "",
        "resources": {}
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s2",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-1-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s3",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-2-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 3
        },
        "targetVillagers": 9
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s4",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 3
        },
        "targetVillagers": 10
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s5",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "food"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-4-1-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 3
        },
        "targetVillagers": 11
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s6",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-5-0-0",
            "verb": "send",
            "count": 4,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 3
        },
        "targetVillagers": 15
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s7",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-6-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-6-1-0",
            "verb": "lure",
            "target": "deer"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 13,
          "wood": 3
        },
        "targetVillagers": 16
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s8",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-7-0-0",
            "verb": "send",
            "count": 3,
            "target": "food"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-7-1-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 3
        },
        "targetVillagers": 19
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s9",
        "age": "dark",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-8-0-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-8-1-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-8-2-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 5
        },
        "targetVillagers": 21,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-9-1-0",
            "verb": "move",
            "count": 3,
            "target": "wood"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-9-3-0",
            "verb": "build",
            "count": 1,
            "target": "barracks"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-9-4-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "2 @food @villager Build and Return to Food:",
        "resources": {
          "food": 13,
          "wood": 8
        },
        "targetVillagers": 21,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-10-1-0",
            "verb": "build",
            "count": 1,
            "target": "stable"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-10-2-0",
            "verb": "research",
            "target": "double_bit_axe"
          }
        ],
        "instruction": "",
        "note": "First New Villager:",
        "resources": {
          "food": 13,
          "wood": 8
        },
        "targetVillagers": 21
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s12",
        "age": "feudal",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-11-0-0",
            "verb": "send",
            "count": 4,
            "target": "gold"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-11-1-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-11-3-0",
            "verb": "train",
            "count": 3,
            "target": "scout"
          }
        ],
        "instruction": "",
        "note": "@palisade Exposed Sides with @house and Short Palisades; Leave Paths Toward the TC. • Add @farm After @sheep",
        "resources": {
          "food": 13,
          "wood": 8,
          "gold": 4
        },
        "targetVillagers": 25
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s13",
        "age": "feudal",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-12-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-12-1-0",
            "verb": "build",
            "count": 1,
            "target": "blacksmith"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-12-2-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 13,
          "wood": 11,
          "gold": 4
        },
        "targetVillagers": 28
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s14",
        "age": "castle",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-13-1-0",
            "verb": "research",
            "target": "horse_collar"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-13-2-0",
            "verb": "build",
            "count": 1,
            "target": "stable"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-13-4-0",
            "verb": "move",
            "count": 4,
            "target": "gold"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-13-5-0",
            "verb": "build",
            "count": 2,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "When @berries Expire: • Finish Defensive @palisade",
        "resources": {
          "food": 9,
          "wood": 11,
          "gold": 8
        },
        "targetVillagers": 28,
        "tcEvents": [
          "castle_age"
        ]
      },
      {
        "id": "22-pop-scouts-fast-castle-knights-arabia-s15",
        "age": "castle",
        "actions": [
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-14-1-0",
            "verb": "research",
            "target": "bloodlines"
          },
          {
            "id": "22-pop-scouts-fast-castle-knights-arabia-14-2-0",
            "verb": "train",
            "target": "knight"
          }
        ],
        "instruction": "",
        "note": "Research scaleBardingArmor • Add @tc #2 After Producing 6–8 @knight • Add @tc #3 Only When Both @stable and Existing @tc Stay Active • Work Toward 18 Farmers, 13 @gold Miners, and 8–10 Lumberjacks",
        "resources": {
          "food": 9,
          "wood": 11,
          "gold": 8
        },
        "targetVillagers": 28
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-champi-rush-2",
    "name": "Champi Rush",
    "description": "Champi runner into archers to take advantage of South American civs wood-saving bonuses. Incas save wood by building only one house. Tupi start with extra res. Muisca cheap settlements. Mapuche can build skirms from settlements, so no range needed. Place one settlement when possible. This build is flexible, can add second barracks or range and apply more Feudal pressure, or can wall up and go Castle. If going skirms, keep 2 on gold. If going archers, need 5 on gold.",
    "author": "Hera Patreon",
    "recommendedCivId": "incas",
    "tags": [
      "Community",
      "Mapuche",
      "Rush"
    ],
    "steps": [
      {
        "id": "champi-rush-s1",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "champi-rush-s2",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-1-0-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 4
        },
        "targetVillagers": 10
      },
      {
        "id": "champi-rush-s3",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 4
        },
        "targetVillagers": 11
      },
      {
        "id": "champi-rush-s4",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "food"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 4
        },
        "targetVillagers": 12
      },
      {
        "id": "champi-rush-s5",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 9,
          "wood": 4
        },
        "targetVillagers": 13
      },
      {
        "id": "champi-rush-s6",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-5-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "note": "Build @barracks with @wood Vil When You Have 175 @wood",
        "resources": {
          "food": 10,
          "wood": 4
        },
        "targetVillagers": 14
      },
      {
        "id": "champi-rush-s7",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-6-0-0",
            "verb": "send",
            "count": 4,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 4
        },
        "targetVillagers": 18
      },
      {
        "id": "champi-rush-s8",
        "age": "dark",
        "actions": [
          {
            "id": "champi-rush-7-0-0",
            "verb": "send",
            "count": 1,
            "target": "gold"
          },
          {
            "id": "champi-rush-7-1-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "champi-rush-7-3-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "note": "Ideal Feudal Research Timing 9:15",
        "resources": {
          "food": 14,
          "wood": 4,
          "gold": 1
        },
        "targetVillagers": 19,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "champi-rush-s9",
        "age": "feudal",
        "actions": [
          {
            "id": "champi-rush-8-2-0",
            "verb": "move",
            "count": 4,
            "target": "wood"
          },
          {
            "id": "champi-rush-8-3-0",
            "verb": "move",
            "count": 1,
            "target": "gold"
          }
        ],
        "instruction": "",
        "note": "Train 3 Champi @scout",
        "resources": {
          "food": 9,
          "wood": 8,
          "gold": 2
        },
        "targetVillagers": 19,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "champi-rush-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "champi-rush-9-1-0",
            "verb": "research",
            "target": "double_bit_axe"
          },
          {
            "id": "champi-rush-9-3-0",
            "verb": "build",
            "count": 1,
            "target": "archery_range"
          },
          {
            "id": "champi-rush-9-4-0",
            "verb": "research",
            "target": "horse_collar"
          }
        ],
        "instruction": "",
        "note": "Research Champi Runner",
        "resources": {
          "food": 9,
          "wood": 8,
          "gold": 2
        },
        "targetVillagers": 19
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-13-minute-castle-drop-3",
    "name": "13 Minute Castle Drop",
    "description": "Drop a castle in 13 minutes.",
    "author": "Druzhina",
    "recommendedCivId": "franks",
    "tags": [
      "Community",
      "Franks",
      "Castle"
    ],
    "steps": [
      {
        "id": "13-minute-castle-drop-s1",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "13-minute-castle-drop-s2",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-1-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 3
        },
        "targetVillagers": 9
      },
      {
        "id": "13-minute-castle-drop-s3",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 3
        },
        "targetVillagers": 10
      },
      {
        "id": "13-minute-castle-drop-s4",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-3-0-0",
            "verb": "send",
            "count": 4,
            "target": "berries"
          },
          {
            "id": "13-minute-castle-drop-3-1-0",
            "verb": "lure",
            "count": 4,
            "target": "deer"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 11,
          "wood": 3
        },
        "targetVillagers": 14
      },
      {
        "id": "13-minute-castle-drop-s5",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-4-0-0",
            "verb": "send",
            "count": 3,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 3
        },
        "targetVillagers": 17
      },
      {
        "id": "13-minute-castle-drop-s6",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-5-0-0",
            "verb": "send",
            "count": 3,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 17,
          "wood": 3
        },
        "targetVillagers": 20
      },
      {
        "id": "13-minute-castle-drop-s7",
        "age": "dark",
        "actions": [
          {
            "id": "13-minute-castle-drop-6-0-0",
            "verb": "send",
            "count": 1,
            "target": "sheep"
          },
          {
            "id": "13-minute-castle-drop-6-1-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 18,
          "wood": 3
        },
        "targetVillagers": 21
      },
      {
        "id": "13-minute-castle-drop-s8",
        "age": "feudal",
        "actions": [
          {
            "id": "13-minute-castle-drop-7-1-0",
            "verb": "move",
            "count": 1,
            "target": "gold"
          },
          {
            "id": "13-minute-castle-drop-7-3-0",
            "verb": "move",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "13-minute-castle-drop-7-4-0",
            "verb": "move",
            "count": 1,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "note": "Collect 10 @gold",
        "resources": {
          "food": 16,
          "wood": 5
        },
        "targetVillagers": 21,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "13-minute-castle-drop-s9",
        "age": "feudal",
        "actions": [
          {
            "id": "13-minute-castle-drop-8-1-0",
            "verb": "build",
            "count": 1,
            "target": "market"
          },
          {
            "id": "13-minute-castle-drop-8-1-1",
            "verb": "build",
            "count": 1,
            "target": "blacksmith"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 5
        },
        "targetVillagers": 21
      },
      {
        "id": "13-minute-castle-drop-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "13-minute-castle-drop-9-0-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 7
        },
        "targetVillagers": 23
      },
      {
        "id": "13-minute-castle-drop-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "13-minute-castle-drop-10-0-0",
            "verb": "move",
            "count": 1,
            "target": "wood"
          },
          {
            "id": "13-minute-castle-drop-10-2-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "note": "Sell 100 @stone",
        "resources": {
          "food": 15,
          "wood": 8
        },
        "targetVillagers": 23
      },
      {
        "id": "13-minute-castle-drop-s12",
        "age": "castle",
        "actions": [
          {
            "id": "13-minute-castle-drop-11-1-0",
            "verb": "move",
            "count": 9,
            "target": "stone"
          },
          {
            "id": "13-minute-castle-drop-11-2-0",
            "verb": "move",
            "count": 3,
            "target": "stone"
          },
          {
            "id": "13-minute-castle-drop-11-3-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          },
          {
            "id": "13-minute-castle-drop-11-6-0",
            "verb": "move",
            "count": 4,
            "target": "wood"
          }
        ],
        "instruction": "",
        "note": "Move 6 @villager from @berries to forward • At about 350 stone... • Begin placing @farm as @wood becomes available.",
        "resources": {
          "wood": 9,
          "stone": 8,
          "builders": 6
        },
        "targetVillagers": 23,
        "tcEvents": [
          "castle_age"
        ]
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-12-pop-drush-4",
    "name": "12 pop drush",
    "description": "Pre-lumber camp drush. Doable with any civ, does not require deer or chicken.",
    "author": "12pop, Dobby",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Rush"
    ],
    "steps": [
      {
        "id": "12-pop-drush-s1",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-0-0-0",
            "verb": "send",
            "count": 3,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 3
        },
        "targetVillagers": 3
      },
      {
        "id": "12-pop-drush-s2",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-1-0-0",
            "verb": "send",
            "count": 1,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 3,
          "wood": 1
        },
        "targetVillagers": 4
      },
      {
        "id": "12-pop-drush-s3",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-2-0-0",
            "verb": "send",
            "count": 3,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 1
        },
        "targetVillagers": 7
      },
      {
        "id": "12-pop-drush-s4",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 2
        },
        "targetVillagers": 8
      },
      {
        "id": "12-pop-drush-s5",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 2
        },
        "targetVillagers": 9
      },
      {
        "id": "12-pop-drush-s6",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-5-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 2
        },
        "targetVillagers": 10
      },
      {
        "id": "12-pop-drush-s7",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-6-0-0",
            "verb": "send",
            "count": 1,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 3
        },
        "targetVillagers": 11
      },
      {
        "id": "12-pop-drush-s8",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-7-0-0",
            "verb": "send",
            "count": 1,
            "target": "food"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 9,
          "wood": 3
        },
        "targetVillagers": 12
      },
      {
        "id": "12-pop-drush-s9",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-8-0-0",
            "verb": "send",
            "count": 1,
            "target": "wood"
          },
          {
            "id": "12-pop-drush-8-3-0",
            "verb": "train",
            "count": 3,
            "target": "militia"
          }
        ],
        "instruction": "",
        "note": "Send a @food Vil to Grab the Other @boar When First @boar Is 50% Eaten • Keep Force Dropping So You Can Train Vils + @militia",
        "resources": {
          "food": 9,
          "wood": 4
        },
        "targetVillagers": 13
      },
      {
        "id": "12-pop-drush-s10",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-9-0-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          },
          {
            "id": "12-pop-drush-9-1-0",
            "verb": "move",
            "count": 7,
            "target": "wood"
          }
        ],
        "instruction": "",
        "note": "When the @boar Is Running Out, Eat 2 @sheep (Spread Your 9 Vils Out). 1 Vil Stays on Stragglers for Extra Wood. When You Have Enough Wood, Make a @mill on @berries",
        "resources": {
          "food": 9,
          "wood": 8
        },
        "targetVillagers": 17
      },
      {
        "id": "12-pop-drush-s11",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-10-0-0",
            "verb": "send",
            "count": 2,
            "target": "berries"
          },
          {
            "id": "12-pop-drush-10-1-0",
            "verb": "move",
            "count": 4,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 11,
          "wood": 8
        },
        "targetVillagers": 19
      },
      {
        "id": "12-pop-drush-s12",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-11-2-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "Collect 1 @gold with collect10GoldWithNewVillager • @gold Vil Goes to @sheep After Collecting 10 @gold for Loom. Every Time You Have 60 Wood, Build a @farm with a @food Vil.",
        "resources": {
          "food": 11,
          "wood": 8,
          "gold": 1
        },
        "targetVillagers": 20
      },
      {
        "id": "12-pop-drush-s13",
        "age": "dark",
        "actions": [
          {
            "id": "12-pop-drush-12-0-0",
            "verb": "send",
            "count": 3,
            "target": "food"
          },
          {
            "id": "12-pop-drush-12-1-0",
            "verb": "move",
            "count": 3,
            "target": "farm"
          },
          {
            "id": "12-pop-drush-12-2-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "12-pop-drush-12-3-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 8,
          "gold": 1
        },
        "targetVillagers": 23,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "12-pop-drush-s14",
        "age": "feudal",
        "instruction": "On Your Way to Feudal, If You Need to @palisade Yourself, Use 6 Vils and Get It Done Quickly. Once You Reach Feudal, You Can Get Eco Upgrades and Build 1/2 Ranges, @blacksmith Etc.",
        "resources": {
          "food": 14,
          "wood": 8,
          "gold": 1
        },
        "targetVillagers": 23,
        "tcEvents": [
          "feudal_age"
        ]
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-21p-scout-knight-5",
    "name": "21p Scout + Knight",
    "description": "Build Order for Knight Civs",
    "author": "NiicKeD",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Scouts"
    ],
    "steps": [
      {
        "id": "21p-scout-knight-s1",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "21p-scout-knight-s2",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-1-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 3
        },
        "targetVillagers": 9
      },
      {
        "id": "21p-scout-knight-s3",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 3
        },
        "targetVillagers": 10
      },
      {
        "id": "21p-scout-knight-s4",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "sheep"
          },
          {
            "id": "21p-scout-knight-3-1-0",
            "verb": "build",
            "count": 2,
            "target": "house"
          },
          {
            "id": "21p-scout-knight-3-2-0",
            "verb": "build",
            "count": 1,
            "target": "mill"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 3
        },
        "targetVillagers": 11
      },
      {
        "id": "21p-scout-knight-s5",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 9,
          "wood": 3
        },
        "targetVillagers": 12
      },
      {
        "id": "21p-scout-knight-s6",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-5-0-0",
            "verb": "send",
            "count": 4,
            "target": "berries"
          },
          {
            "id": "21p-scout-knight-5-1-0",
            "verb": "lure",
            "count": 1,
            "target": "deer"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 13,
          "wood": 3
        },
        "targetVillagers": 16
      },
      {
        "id": "21p-scout-knight-s7",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-6-0-0",
            "verb": "send",
            "count": 2,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 15,
          "wood": 3
        },
        "targetVillagers": 18
      },
      {
        "id": "21p-scout-knight-s8",
        "age": "dark",
        "actions": [
          {
            "id": "21p-scout-knight-7-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          },
          {
            "id": "21p-scout-knight-7-1-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "21p-scout-knight-7-3-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "note": "Click Feudal Until 8 Min (Meta 7:30)",
        "resources": {
          "food": 15,
          "wood": 6
        },
        "targetVillagers": 21,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "21p-scout-knight-s9",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-8-1-0",
            "verb": "move",
            "count": 4,
            "target": "wood"
          },
          {
            "id": "21p-scout-knight-8-3-0",
            "verb": "build",
            "count": 1,
            "target": "barracks"
          },
          {
            "id": "21p-scout-knight-8-3-1",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "Move 2 @villager from @sheep to Builders",
        "resources": {
          "food": 9,
          "wood": 10,
          "builders": 2
        },
        "targetVillagers": 21,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "21p-scout-knight-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-9-1-0",
            "verb": "research",
            "target": "double_bit_axe"
          },
          {
            "id": "21p-scout-knight-9-1-1",
            "verb": "research",
            "target": "horse_collar"
          },
          {
            "id": "21p-scout-knight-9-2-0",
            "verb": "build",
            "count": 1,
            "target": "stable"
          },
          {
            "id": "21p-scout-knight-9-2-1",
            "verb": "build",
            "count": 1,
            "target": "palisade"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 9,
          "wood": 10,
          "builders": 2
        },
        "targetVillagers": 21
      },
      {
        "id": "21p-scout-knight-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-10-0-0",
            "verb": "move",
            "count": 4,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 5,
          "wood": 14,
          "builders": 2
        },
        "targetVillagers": 21
      },
      {
        "id": "21p-scout-knight-s12",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-11-0-0",
            "verb": "move",
            "count": 4,
            "target": "farm"
          },
          {
            "id": "21p-scout-knight-11-3-0",
            "verb": "train",
            "count": 2,
            "target": "spearman"
          },
          {
            "id": "21p-scout-knight-11-4-0",
            "verb": "train",
            "count": 2,
            "target": "scout"
          }
        ],
        "instruction": "",
        "note": "Move Near @wood @villager to Make @palisade @palisade and @house • In TEAM GAMES - Build @market",
        "resources": {
          "food": 9,
          "wood": 10,
          "builders": 2
        },
        "targetVillagers": 21
      },
      {
        "id": "21p-scout-knight-s13",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-12-0-0",
            "verb": "send",
            "count": 7,
            "target": "farm"
          },
          {
            "id": "21p-scout-knight-12-1-0",
            "verb": "train",
            "count": 2,
            "target": "scout"
          },
          {
            "id": "21p-scout-knight-12-3-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "Send Attack Until 13 Min",
        "resources": {
          "food": 16,
          "wood": 10,
          "builders": 2
        },
        "targetVillagers": 28
      },
      {
        "id": "21p-scout-knight-s14",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-13-0-0",
            "verb": "send",
            "count": 2,
            "target": "farm"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 18,
          "wood": 10,
          "builders": 2
        },
        "targetVillagers": 30
      },
      {
        "id": "21p-scout-knight-s15",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-14-0-0",
            "verb": "send",
            "count": 5,
            "target": "gold"
          },
          {
            "id": "21p-scout-knight-14-1-0",
            "verb": "research",
            "target": "wheelbarrow"
          },
          {
            "id": "21p-scout-knight-14-2-0",
            "verb": "build",
            "count": 1,
            "target": "blacksmith"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 18,
          "wood": 10,
          "gold": 5,
          "builders": 2
        },
        "targetVillagers": 35
      },
      {
        "id": "21p-scout-knight-s16",
        "age": "feudal",
        "actions": [
          {
            "id": "21p-scout-knight-15-0-0",
            "verb": "send",
            "count": 2,
            "target": "gold"
          },
          {
            "id": "21p-scout-knight-15-2-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "note": "Click @castle_building Until 21 Min",
        "resources": {
          "food": 18,
          "wood": 10,
          "gold": 7,
          "builders": 2
        },
        "targetVillagers": 37
      },
      {
        "id": "21p-scout-knight-s17",
        "age": "castle",
        "actions": [
          {
            "id": "21p-scout-knight-16-1-0",
            "verb": "research",
            "target": "bloodlines"
          },
          {
            "id": "21p-scout-knight-16-4-0",
            "verb": "build",
            "count": 1,
            "target": "stable"
          },
          {
            "id": "21p-scout-knight-16-5-0",
            "verb": "build",
            "count": 3,
            "target": "house"
          }
        ],
        "instruction": "",
        "note": "Research forging, scaleBardingArmor • Research goldMining",
        "resources": {
          "food": 18,
          "wood": 10,
          "gold": 7,
          "builders": 2
        },
        "targetVillagers": 37,
        "tcEvents": [
          "castle_age"
        ]
      },
      {
        "id": "21p-scout-knight-s18",
        "age": "castle",
        "actions": [
          {
            "id": "21p-scout-knight-17-2-0",
            "verb": "build",
            "count": 1,
            "target": "tc"
          },
          {
            "id": "21p-scout-knight-17-3-0",
            "verb": "train",
            "count": 4,
            "target": "knight"
          },
          {
            "id": "21p-scout-knight-17-5-0",
            "verb": "train",
            "count": 1,
            "target": "knight"
          }
        ],
        "instruction": "",
        "note": "Move 4 @villager from @wood to Builders • 12 @food for 2 @tc + (12 @food + 12 Gold) for 2 @stable",
        "resources": {
          "food": 18,
          "wood": 6,
          "gold": 7,
          "builders": 6
        },
        "targetVillagers": 37
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-18-vils-1-stable-scouts-6",
    "name": "18 Vils 1 Stable Scouts",
    "description": "Go up quickly and starting pressure w/ Scouts\nUs mobility and first to attack\nTech Switch into skirms & scouts",
    "author": "Hera",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Scouts"
    ],
    "steps": [
      {
        "id": "18-vils-1-stable-scouts-s1",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "18-vils-1-stable-scouts-s2",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-1-0-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "18-vils-1-stable-scouts-1-1-0",
            "verb": "lure",
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 2
        },
        "targetVillagers": 8
      },
      {
        "id": "18-vils-1-stable-scouts-s3",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          },
          {
            "id": "18-vils-1-stable-scouts-2-1-0",
            "verb": "build",
            "count": 1,
            "target": "house"
          },
          {
            "id": "18-vils-1-stable-scouts-2-2-0",
            "verb": "build",
            "count": 1,
            "target": "mill"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 2
        },
        "targetVillagers": 9
      },
      {
        "id": "18-vils-1-stable-scouts-s4",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "berries"
          }
        ],
        "instruction": "",
        "note": "[Recommended] Lure @deer with your @scout once you found all your @sheep",
        "resources": {
          "food": 8,
          "wood": 2
        },
        "targetVillagers": 10
      },
      {
        "id": "18-vils-1-stable-scouts-s5",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-4-0-0",
            "verb": "send",
            "count": 6,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 2
        },
        "targetVillagers": 16
      },
      {
        "id": "18-vils-1-stable-scouts-s6",
        "age": "dark",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-5-0-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "18-vils-1-stable-scouts-5-1-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "18-vils-1-stable-scouts-5-2-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 4
        },
        "targetVillagers": 18,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "18-vils-1-stable-scouts-s7",
        "age": "feudal",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-6-1-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          },
          {
            "id": "18-vils-1-stable-scouts-6-2-0",
            "verb": "move",
            "count": 4,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 8
        },
        "targetVillagers": 22,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "18-vils-1-stable-scouts-s8",
        "age": "feudal",
        "actions": [
          {
            "id": "18-vils-1-stable-scouts-7-3-0",
            "verb": "research",
            "target": "double_bit_axe"
          },
          {
            "id": "18-vils-1-stable-scouts-7-3-1",
            "verb": "research",
            "target": "horse_collar"
          },
          {
            "id": "18-vils-1-stable-scouts-7-4-0",
            "verb": "train",
            "count": 3,
            "target": "scout"
          }
        ],
        "instruction": "",
        "note": "Move 1 vil from under @tc to make a @barracks 60v% of the way to feudal 8 • Build @stable with 2 Vils • Use the 2 vils that Build the @stable to @palisade opposite sides of your base • Start seeding @farm as soon as you have extra @wood in the bank • Keep adding @scout and use them to attack your opponent or defend • [Optional] Make 1-4 spears if you are scared of enemy @scout",
        "resources": {
          "food": 14,
          "wood": 8
        },
        "targetVillagers": 22
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-1-range-archer-7",
    "name": "1 Range Archer",
    "description": "Ethiopians or Mayans",
    "author": "rumdiidumdii",
    "recommendedCivId": "generic",
    "tags": [
      "Community",
      "Archers"
    ],
    "steps": [
      {
        "id": "1-range-archer-s1",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "1-range-archer-s2",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-1-0-0",
            "verb": "send",
            "count": 3,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 3
        },
        "targetVillagers": 9
      },
      {
        "id": "1-range-archer-s3",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 3
        },
        "targetVillagers": 10
      },
      {
        "id": "1-range-archer-s4",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-3-0-0",
            "verb": "send",
            "count": 1,
            "target": "berries"
          },
          {
            "id": "1-range-archer-3-1-0",
            "verb": "lure",
            "count": 3,
            "target": "deer"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 8,
          "wood": 3
        },
        "targetVillagers": 11
      },
      {
        "id": "1-range-archer-s5",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-4-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 9,
          "wood": 3
        },
        "targetVillagers": 12
      },
      {
        "id": "1-range-archer-s6",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-5-0-0",
            "verb": "send",
            "count": 5,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 14,
          "wood": 3
        },
        "targetVillagers": 17
      },
      {
        "id": "1-range-archer-s7",
        "age": "dark",
        "actions": [
          {
            "id": "1-range-archer-6-0-0",
            "verb": "send",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "1-range-archer-6-2-0",
            "verb": "research",
            "target": "loom"
          },
          {
            "id": "1-range-archer-6-3-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "note": "@scout Enemy @wood & @gold",
        "resources": {
          "food": 14,
          "wood": 5
        },
        "targetVillagers": 19,
        "tcEvents": [
          "loom"
        ]
      },
      {
        "id": "1-range-archer-s8",
        "age": "feudal",
        "actions": [
          {
            "id": "1-range-archer-7-2-0",
            "verb": "build",
            "count": 1,
            "target": "barracks"
          },
          {
            "id": "1-range-archer-7-3-0",
            "verb": "move",
            "count": 5,
            "target": "wood"
          },
          {
            "id": "1-range-archer-7-4-0",
            "verb": "move",
            "count": 2,
            "target": "wood"
          },
          {
            "id": "1-range-archer-7-5-0",
            "verb": "move",
            "count": 2,
            "target": "gold"
          }
        ],
        "instruction": "",
        "note": "Move 1 @villager from @sheep to Builders",
        "resources": {
          "food": 4,
          "wood": 12,
          "gold": 2,
          "builders": 1
        },
        "targetVillagers": 19,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "1-range-archer-s9",
        "age": "feudal",
        "actions": [
          {
            "id": "1-range-archer-8-1-0",
            "verb": "research",
            "target": "double_bit_axe"
          },
          {
            "id": "1-range-archer-8-2-0",
            "verb": "build",
            "count": 1,
            "target": "archery_range"
          },
          {
            "id": "1-range-archer-8-3-0",
            "verb": "train",
            "count": 10,
            "target": "archer"
          },
          {
            "id": "1-range-archer-8-4-0",
            "verb": "move",
            "count": 4,
            "target": "berries"
          },
          {
            "id": "1-range-archer-8-5-0",
            "verb": "train",
            "count": 2,
            "target": "spearman"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 4,
          "wood": 12,
          "gold": 2,
          "builders": 1
        },
        "targetVillagers": 19
      },
      {
        "id": "1-range-archer-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "1-range-archer-9-0-0",
            "verb": "send",
            "count": 2,
            "target": "gold"
          },
          {
            "id": "1-range-archer-9-1-0",
            "verb": "build",
            "count": 1,
            "target": "blacksmith"
          },
          {
            "id": "1-range-archer-9-2-0",
            "verb": "research",
            "target": "fletching"
          },
          {
            "id": "1-range-archer-9-3-0",
            "verb": "build",
            "count": 1,
            "target": "palisade"
          },
          {
            "id": "1-range-archer-9-3-1",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 4,
          "wood": 12,
          "gold": 4,
          "builders": 1
        },
        "targetVillagers": 21
      },
      {
        "id": "1-range-archer-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "1-range-archer-10-0-0",
            "verb": "send",
            "count": 8,
            "target": "farm"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 4,
          "builders": 1
        },
        "targetVillagers": 29
      },
      {
        "id": "1-range-archer-s12",
        "age": "feudal",
        "actions": [
          {
            "id": "1-range-archer-11-0-0",
            "verb": "send",
            "count": 6,
            "target": "gold"
          },
          {
            "id": "1-range-archer-11-1-0",
            "verb": "move",
            "count": 4,
            "target": "farm"
          },
          {
            "id": "1-range-archer-11-3-0",
            "verb": "research",
            "target": "wheelbarrow"
          },
          {
            "id": "1-range-archer-11-3-1",
            "verb": "research",
            "target": "horse_collar"
          },
          {
            "id": "1-range-archer-11-4-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "note": "Get @stable when attacked by many Skrims",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 10,
          "builders": 1
        },
        "targetVillagers": 35
      },
      {
        "id": "1-range-archer-s13",
        "age": "castle",
        "actions": [
          {
            "id": "1-range-archer-12-1-0",
            "verb": "build",
            "count": 1,
            "target": "archery_range"
          }
        ],
        "instruction": "",
        "note": "Research goldMining",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 10,
          "builders": 1
        },
        "targetVillagers": 35,
        "tcEvents": [
          "castle_age"
        ]
      },
      {
        "id": "1-range-archer-s14",
        "age": "castle",
        "actions": [
          {
            "id": "1-range-archer-13-3-0",
            "verb": "build",
            "count": 1,
            "target": "tc"
          },
          {
            "id": "1-range-archer-13-4-0",
            "verb": "build",
            "count": 1,
            "target": "siege_workshop"
          },
          {
            "id": "1-range-archer-13-4-1",
            "verb": "build",
            "count": 1,
            "target": "university"
          },
          {
            "id": "1-range-archer-13-5-0",
            "verb": "research",
            "target": "ballistics"
          }
        ],
        "instruction": "",
        "note": "Research bowSaw • Research crossbowman, bodkinArrow, paddedArcherArmor • Research scaleBardingArmor, chainBardingArmor • 15 @wood & 15 @farm & 15 @gold • gg @archer → @archer + @mangonel + Pikemen",
        "resources": {
          "food": 12,
          "wood": 12,
          "gold": 10,
          "builders": 1
        },
        "targetVillagers": 35
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  },
  {
    "id": "bog-20-elephants-in-20-minutes-8",
    "name": "20 Elephants In 20 Minutes",
    "description": "Make 20 elephants in 20 minutes.",
    "author": "Morley Games",
    "recommendedCivId": "malay",
    "tags": [
      "Community",
      "Malay",
      "Castle"
    ],
    "steps": [
      {
        "id": "20-elephants-in-20-minutes-s1",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-0-0-0",
            "verb": "send",
            "count": 6,
            "target": "sheep"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6
        },
        "targetVillagers": 6
      },
      {
        "id": "20-elephants-in-20-minutes-s2",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-1-0-0",
            "verb": "send",
            "count": 5,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 6,
          "wood": 5
        },
        "targetVillagers": 11
      },
      {
        "id": "20-elephants-in-20-minutes-s3",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-2-0-0",
            "verb": "send",
            "count": 1,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 7,
          "wood": 5
        },
        "targetVillagers": 12
      },
      {
        "id": "20-elephants-in-20-minutes-s4",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-3-0-0",
            "verb": "send",
            "count": 3,
            "target": "boar"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 10,
          "wood": 5
        },
        "targetVillagers": 15
      },
      {
        "id": "20-elephants-in-20-minutes-s5",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-4-0-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          },
          {
            "id": "20-elephants-in-20-minutes-4-1-0",
            "verb": "move",
            "count": 4,
            "target": "deer"
          },
          {
            "id": "20-elephants-in-20-minutes-4-2-0",
            "verb": "build",
            "count": 1,
            "target": "mill"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 10,
          "wood": 9
        },
        "targetVillagers": 19
      },
      {
        "id": "20-elephants-in-20-minutes-s6",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-5-0-0",
            "verb": "send",
            "count": 6,
            "target": "berries"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 9
        },
        "targetVillagers": 25
      },
      {
        "id": "20-elephants-in-20-minutes-s7",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-6-0-0",
            "verb": "send",
            "count": 4,
            "target": "wood"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 13
        },
        "targetVillagers": 29
      },
      {
        "id": "20-elephants-in-20-minutes-s8",
        "age": "dark",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-7-0-0",
            "verb": "send",
            "count": 3,
            "target": "gold"
          },
          {
            "id": "20-elephants-in-20-minutes-7-1-0",
            "verb": "advance",
            "target": "feudal"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 13,
          "gold": 3
        },
        "targetVillagers": 32
      },
      {
        "id": "20-elephants-in-20-minutes-s9",
        "age": "feudal",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-8-1-0",
            "verb": "build",
            "count": 1,
            "target": "barracks"
          },
          {
            "id": "20-elephants-in-20-minutes-8-1-1",
            "verb": "build",
            "count": 1,
            "target": "house"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 13,
          "gold": 3
        },
        "targetVillagers": 32,
        "tcEvents": [
          "feudal_age"
        ]
      },
      {
        "id": "20-elephants-in-20-minutes-s10",
        "age": "feudal",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-9-1-0",
            "verb": "send",
            "count": 2,
            "target": "farm"
          },
          {
            "id": "20-elephants-in-20-minutes-9-2-0",
            "verb": "build",
            "count": 2,
            "target": "stable"
          },
          {
            "id": "20-elephants-in-20-minutes-9-2-1",
            "verb": "build",
            "count": 1,
            "target": "blacksmith"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 18,
          "wood": 13,
          "gold": 3
        },
        "targetVillagers": 34
      },
      {
        "id": "20-elephants-in-20-minutes-s11",
        "age": "feudal",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-10-0-0",
            "verb": "move",
            "count": 4,
            "target": "gold"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 18,
          "wood": 9,
          "gold": 7
        },
        "targetVillagers": 34
      },
      {
        "id": "20-elephants-in-20-minutes-s12",
        "age": "feudal",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-11-0-0",
            "verb": "move",
            "count": 2,
            "target": "gold"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 16,
          "wood": 9,
          "gold": 9
        },
        "targetVillagers": 34
      },
      {
        "id": "20-elephants-in-20-minutes-s13",
        "age": "feudal",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-12-0-0",
            "verb": "move",
            "count": 1,
            "target": "farm"
          },
          {
            "id": "20-elephants-in-20-minutes-12-1-0",
            "verb": "advance",
            "target": "castle"
          }
        ],
        "instruction": "",
        "resources": {
          "food": 17,
          "wood": 8,
          "gold": 9
        },
        "targetVillagers": 34
      },
      {
        "id": "20-elephants-in-20-minutes-s14",
        "age": "castle",
        "actions": [
          {
            "id": "20-elephants-in-20-minutes-13-2-0",
            "verb": "train",
            "count": 20,
            "target": "battle_elephant"
          }
        ],
        "instruction": "",
        "note": "Continue adding new @villager to @farm • Research husbandry, scaleBardingArmor",
        "resources": {
          "food": 17,
          "wood": 8,
          "gold": 9
        },
        "targetVillagers": 34,
        "tcEvents": [
          "castle_age"
        ]
      }
    ],
    "updatedAt": "2026-12-19T18:09:13.897Z"
  }
];
