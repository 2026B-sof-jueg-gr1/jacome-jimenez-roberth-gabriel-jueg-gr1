export const gameData = {
  identity: {
    title: "RING",
    tagline: "Antes del fin del mundo solo quedaba el ring."
  },

  palette: {
    background: "#0A0708",
    backgroundHex: 0x0A0708,
    crimson: "#E11D2E",
    crimsonHex: 0xE11D2E,
    ash: "#8A8A8F",
    ashHex: 0x8A8A8F,
    bone: "#F2EDE8",
    boneHex: 0xF2EDE8,
    gold: "#E0B04A",
    goldHex: 0xE0B04A,
    ice: "#7FD6FF",
    iceHex: 0x7FD6FF
  },

  player: {
    maxHp: 100,
    maxEnergy: 100,
    energyRegenPerSec: 0,
    energyGainRatio: 0.5,
    invulnerabilityDuration: 0.5,
    knockbackSpeed: 280,
    contactAttack: {
      damage: 20,
      cooldownPerEnemy: 0.5,
      minGrappleSpeed: 220
    },
    spinAttack: {
      radius: 120,
      damage: 30,
      energyCost: 40
    }
  },

  dodge: {
    duration: 0.25,
    cooldown: 1.0,
    speed: 780,
    energyCost: 20
  },

  grapple: {
    pullForce: 900,
    reelSpeed: 200,
    minLength: 30,
    targetTolerance: 120,
    energyCost: 0
  },

  enemies: {
    sightBonusRange: 420,
    alertDuration: 0.35,
    knockbackSpeed: 180,
    common: {
      name: "Criatura común",
      hp: 40,
      radius: 18,
      speed: 135,
      patrolSpeed: 55,
      detectionRadius: 250,
      attackRange: 38,
      attackDamage: 10,
      attackCooldown: 1.5,
      scoreValue: 10
    },
    ice: {
      name: "El Heladero",
      hp: 120,
      radius: 28,
      speed: 95,
      patrolSpeed: 40,
      detectionRadius: 320,
      attackRange: 340,
      telegraphDuration: 0.8,
      attackCooldown: 2.2,
      projectileDamage: 15,
      projectileSpeed: 460,
      projectileRange: 440,
      slowDuration: 2.0,
      slowMultiplier: 0.5,
      scoreValue: 50
    }
  }
};
