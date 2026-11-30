export const levels = [
  {
    id: 1,
    name: "Primer paso fuera de la cúpula",
    objectiveText: "Elimina 5 criaturas comunes",
    worldWidth: 2200,
    worldHeight: 1600,
    targetTime: 45,
    spawn: { x: 360, y: 800 },
    requireAllEnemies: true,
    memoryClue: null,
    goalZone: null,
    buildings: [
      [250, 260, 180, 150], [640, 230, 210, 160], [1080, 310, 190, 220],
      [1520, 250, 230, 170], [1920, 320, 190, 200],
      [420, 640, 200, 170], [880, 760, 220, 190], [1340, 680, 200, 220],
      [1780, 790, 220, 180],
      [320, 1220, 220, 180], [820, 1280, 240, 170], [1360, 1240, 210, 190],
      [1860, 1260, 200, 200]
    ],
    enemies: [
      { x: 700, y: 500, type: "common" },
      { x: 1120, y: 620, type: "common" },
      { x: 1580, y: 520, type: "common" },
      { x: 1080, y: 1050, type: "common" },
      { x: 1680, y: 1080, type: "common" }
    ]
  },
  {
    id: 2,
    name: "Pista de memoria",
    objectiveText: "Recupera la pista de memoria y llega a la meta",
    worldWidth: 2400,
    worldHeight: 1700,
    targetTime: 60,
    spawn: { x: 260, y: 1380 },
    requireAllEnemies: false,
    memoryClue: { x: 1220, y: 420 },
    goalZone: { x: 2140, y: 320, radius: 56 },
    buildings: [
      [280, 300, 190, 160], [680, 240, 210, 170], [1050, 260, 180, 150],
      [1480, 320, 220, 180], [1900, 250, 200, 160],
      [460, 760, 230, 190], [920, 780, 200, 230], [1380, 820, 230, 190],
      [1860, 780, 210, 210],
      [540, 1340, 220, 180], [1040, 1320, 240, 180], [1560, 1360, 220, 190],
      [2040, 1300, 200, 200]
    ],
    enemies: [
      { x: 720, y: 1080, type: "common" },
      { x: 1180, y: 680, type: "ice" },
      { x: 1620, y: 1040, type: "common" },
      { x: 1860, y: 520, type: "common" }
    ]
  },
  {
    id: 3,
    name: "La guarida",
    objectiveText: "Derrota al Heladero y a 3 criaturas, y llega a la meta",
    worldWidth: 2400,
    worldHeight: 1800,
    targetTime: 75,
    spawn: { x: 280, y: 900 },
    requireAllEnemies: true,
    memoryClue: null,
    goalZone: { x: 2140, y: 900, radius: 58 },
    buildings: [
      [250, 250, 170, 150], [620, 220, 200, 170], [1020, 320, 190, 220],
      [1440, 240, 240, 160], [1880, 340, 200, 210],
      [560, 780, 200, 200], [1020, 880, 210, 230], [1480, 820, 220, 200],
      [1860, 1220, 200, 210],
      [480, 1420, 220, 180], [980, 1400, 250, 180], [1480, 1440, 210, 190],
      [2060, 1420, 180, 200]
    ],
    enemies: [
      { x: 780, y: 560, type: "common" },
      { x: 840, y: 1200, type: "common" },
      { x: 1320, y: 1120, type: "common" },
      { x: 1740, y: 880, type: "ice" }
    ]
  }
];
