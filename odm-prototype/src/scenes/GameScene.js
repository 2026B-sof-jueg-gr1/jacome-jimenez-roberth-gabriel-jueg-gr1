import Phaser from "phaser";
import { movementConfig as cfg } from "../config/movementConfig.js";
import { gameData } from "../config/gameData.js";
import { levels } from "../config/levels.js";
import Player from "../entities/Player.js";
import CommonEnemy from "../entities/CommonEnemy.js";
import IceEnemy from "../entities/IceEnemy.js";
import Controls from "../input/Controls.js";
import GrappleSystem from "../systems/GrappleSystem.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  init(data) {
    const stored = this.registry.get("currentLevelIndex");
    this.levelIndex = data?.levelIndex ?? (typeof stored === "number" ? stored : 0);
    this.levelIndex = Phaser.Math.Clamp(this.levelIndex, 0, levels.length - 1);
    this.registry.set("currentLevelIndex", this.levelIndex);
    this.levelConfig = levels[this.levelIndex];
  }

  create() {
    const { palette } = gameData;
    const level = this.levelConfig;
    this.cameras.main.setBackgroundColor(palette.background);

    this.physicsWorld = {
      width: level.worldWidth,
      height: level.worldHeight
    };

    this.buildings = [];
    this.anchors = [];
    this.enemies = [];
    this.projectiles = [];
    this.totalEnemies = 0;
    this.levelScore = 0;
    this.elapsedTime = 0;
    this.clueCollected = !level.memoryClue;
    this.clueSprite = null;
    this.goalGraphics = null;

    this.drawWorld(level);
    this.structureHighlight = this.add.graphics().setDepth(2);
    this.spawnEnemies(level);
    this.spawnMemoryClue(level);
    this.createGoalZone(level);

    this.player = new Player(this, level.spawn.x, level.spawn.y);
    this.controls = new Controls(this);
    this.grappleSystem = new GrappleSystem(this, this.player);

    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    this.cameras.main.setBounds(0, 0, level.worldWidth, level.worldHeight);
    this.cameras.main.startFollow(this.player.body, true, 0.1, 0.1);

    this.createHud();
    this.createReticle();
    this.events.once("shutdown", () => this.shutdown());
  }

  drawWorld(level) {
    const { palette } = gameData;
    const background = this.add.graphics();

    background.fillStyle(palette.backgroundHex, 1);
    background.fillRect(0, 0, level.worldWidth, level.worldHeight);

    background.lineStyle(1, palette.ashHex, 0.14);
    for (let x = 0; x <= level.worldWidth; x += 80) {
      background.lineBetween(x, 0, x, level.worldHeight);
    }
    for (let y = 0; y <= level.worldHeight; y += 80) {
      background.lineBetween(0, y, level.worldWidth, y);
    }

    for (const [x, y, width, height] of level.buildings) {
      const inset = 10;
      const corners = [
        [x - width / 2 + inset, y - height / 2 + inset],
        [x + width / 2 - inset, y - height / 2 + inset],
        [x - width / 2 + inset, y + height / 2 - inset],
        [x + width / 2 - inset, y + height / 2 - inset]
      ];

      this.buildings.push({ x, y, width, height, corners });

      const g = this.add.graphics();
      g.fillStyle(0x000000, 0.45);
      g.fillRoundedRect(x - width / 2 + 8, y - height / 2 + 8, width, height, 8);
      g.fillStyle(0x161417, 1);
      g.fillRoundedRect(x - width / 2, y - height / 2, width, height, 8);
      g.lineStyle(2, palette.ashHex, 0.55);
      g.strokeRoundedRect(x - width / 2, y - height / 2, width, height, 8);
      g.fillStyle(0x221f24, 1);
      g.fillRect(x - 14, y - 14, 28, 28);

      for (const [ax, ay] of corners) {
        this.anchors.push({ x: ax, y: ay });
        this.add.circle(ax, ay, 4, palette.ashHex, 0.8)
          .setStrokeStyle(1.5, palette.boneHex, 0.8);
      }
    }

    background.setDepth(-10);
  }

  spawnEnemies(level) {
    this.totalEnemies = level.enemies.length;

    for (const s of level.enemies) {
      const enemy = s.type === "ice"
        ? new IceEnemy(this, s.x, s.y)
        : new CommonEnemy(this, s.x, s.y);
      this.enemies.push(enemy);
    }
  }

  spawnMemoryClue(level) {
    if (!level.memoryClue) return;
    if (!this.textures.exists("memory-clue")) {
      const { palette } = gameData;
      const size = 36;
      const c = size / 2;
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(palette.goldHex, 0.95);
      g.beginPath();
      g.moveTo(c, 3);
      g.lineTo(size - 3, c);
      g.lineTo(c, size - 3);
      g.lineTo(3, c);
      g.closePath();
      g.fillPath();
      g.lineStyle(2, palette.boneHex, 1);
      g.strokePath();
      g.generateTexture("memory-clue", size, size);
      g.destroy();
    }

    this.clueSprite = this.add
      .sprite(level.memoryClue.x, level.memoryClue.y, "memory-clue")
      .setDepth(7);

    this.tweens.add({
      targets: this.clueSprite,
      scale: 1.18,
      duration: 700,
      yoyo: true,
      repeat: -1
    });
  }

  createGoalZone(level) {
    if (!level.goalZone) return;
    this.goalGraphics = this.add.graphics().setDepth(3);
    this.drawGoalZone();
  }

  isGoalUnlocked(aliveCount) {
    const level = this.levelConfig;
    if (!this.clueCollected) return false;
    if (level.requireAllEnemies && aliveCount > 0) return false;
    return true;
  }

  drawGoalZone(aliveCount = this.enemies.filter((e) => e.alive).length) {
    const gz = this.levelConfig.goalZone;
    if (!gz || !this.goalGraphics) return;

    const unlocked = this.isGoalUnlocked(aliveCount);
    const color = unlocked ? gameData.palette.goldHex : gameData.palette.ashHex;

    this.goalGraphics.clear();
    this.goalGraphics.fillStyle(color, unlocked ? 0.2 : 0.08);
    this.goalGraphics.fillCircle(gz.x, gz.y, gz.radius);
    this.goalGraphics.lineStyle(3, color, unlocked ? 0.95 : 0.45);
    this.goalGraphics.strokeCircle(gz.x, gz.y, gz.radius);
    this.goalGraphics.lineStyle(1.5, gameData.palette.boneHex, unlocked ? 0.8 : 0.25);
    this.goalGraphics.strokeCircle(gz.x, gz.y, gz.radius * 0.65);
  }

  createHud() {
    const { palette } = gameData;
    const width = this.scale.width;
    const height = this.scale.height;

    this.hudGraphics = this.add.graphics().setScrollFactor(0).setDepth(100);

    this.hpLabel = this.add.text(20, 16, "VIDA", {
      fontFamily: "monospace",
      fontSize: "13px",
      color: palette.bone,
      fontStyle: "bold"
    }).setScrollFactor(0).setDepth(101);

    this.energyLabel = this.add.text(20, 44, "ENERGÍA", {
      fontFamily: "monospace",
      fontSize: "13px",
      color: palette.bone,
      fontStyle: "bold"
    }).setScrollFactor(0).setDepth(101);

    this.scoreText = this.add.text(20, 74, "PUNTOS: 0", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: palette.gold,
      fontStyle: "bold"
    }).setScrollFactor(0).setDepth(101);

    this.objectiveText = this.add.text(width - 20, 18, "", {
      fontFamily: "monospace",
      fontSize: "15px",
      color: palette.bone,
      backgroundColor: "#0A0708cc",
      padding: { x: 10, y: 6 }
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(101);

    this.add.text(
      width / 2,
      height - 16,
      "WASD: Mover | Shift: Esquiva | Clic Izq/Der: Brazos | Q/E: Soltar | Espacio: Filo",
      {
        fontFamily: "monospace",
        fontSize: "13px",
        color: palette.ash,
        backgroundColor: "#0A0708cc",
        padding: { x: 10, y: 4 }
      }
    ).setOrigin(0.5, 1).setScrollFactor(0).setDepth(101);
  }

  updateHud(aliveCount) {
    const { palette } = gameData;
    const barX = 96;
    const barW = 200;
    const barH = 14;

    const hpRatio = Phaser.Math.Clamp(this.player.hp / this.player.maxHp, 0, 1);
    const energyRatio = Phaser.Math.Clamp(this.player.energy / this.player.maxEnergy, 0, 1);

    this.hudGraphics.clear();

    // Fondo de panel superior izquierdo
    this.hudGraphics.fillStyle(palette.backgroundHex, 0.8);
    this.hudGraphics.fillRoundedRect(12, 10, 300, 92, 6);
    this.hudGraphics.lineStyle(1, palette.ashHex, 0.35);
    this.hudGraphics.strokeRoundedRect(12, 10, 300, 92, 6);

    // Barra de vida
    this.hudGraphics.fillStyle(0x1a1517, 1);
    this.hudGraphics.fillRect(barX, 17, barW, barH);
    this.hudGraphics.fillStyle(palette.crimsonHex, 1);
    this.hudGraphics.fillRect(barX, 17, barW * hpRatio, barH);
    this.hudGraphics.lineStyle(1, palette.ashHex, 0.8);
    this.hudGraphics.strokeRect(barX, 17, barW, barH);

    // Barra de energía
    this.hudGraphics.fillStyle(0x1a1517, 1);
    this.hudGraphics.fillRect(barX, 45, barW, barH);
    this.hudGraphics.fillStyle(palette.goldHex, 1);
    this.hudGraphics.fillRect(barX, 45, barW * energyRatio, barH);
    this.hudGraphics.lineStyle(1, palette.ashHex, 0.8);
    this.hudGraphics.strokeRect(barX, 45, barW, barH);

    const totalScore = (this.registry.get("totalScore") || 0) + this.levelScore;
    this.scoreText.setText(`PUNTOS: ${totalScore}`);

    const killed = this.totalEnemies - aliveCount;
    const level = this.levelConfig;
    let progress = `Enemigos ${killed}/${this.totalEnemies}`;
    if (level.memoryClue) {
      progress = `Pista ${this.clueCollected ? "1/1" : "0/1"} | ${progress}`;
    }
    if (level.goalZone) {
      progress += this.isGoalUnlocked(aliveCount) ? " | Meta activa" : " | Meta bloqueada";
    }
    this.objectiveText.setText(
      `NIVEL ${level.id}: ${level.name}\n${level.objectiveText} (${progress})`
    );
  }

  createReticle() {
    if (!this.textures.exists("ring-reticle")) {
      const { palette } = gameData;
      const size = 28;
      const c = size / 2;
      const g = this.make.graphics({ x: 0, y: 0, add: false });

      g.lineStyle(1.5, palette.boneHex, 0.9);
      g.strokeCircle(c, c, 8);
      g.lineStyle(1.5, palette.crimsonHex, 1);
      g.lineBetween(c - 12, c, c - 5, c);
      g.lineBetween(c + 5, c, c + 12, c);
      g.lineBetween(c, c - 12, c, c - 5);
      g.lineBetween(c, c + 5, c, c + 12);
      g.fillStyle(palette.crimsonHex, 1);
      g.fillCircle(c, c, 1.5);

      g.generateTexture("ring-reticle", size, size);
      g.destroy();
    }

    this.input.setDefaultCursor("none");
    this.reticle = this.add.sprite(0, 0, "ring-reticle")
      .setScrollFactor(0)
      .setDepth(200);
  }

  updateStructureHighlights(mouseX, mouseY) {
    const { palette, grapple } = gameData;
    const range = cfg.grappleRange;
    const tolerance = grapple.targetTolerance;

    this.structureHighlight.clear();

    for (const building of this.buildings) {
      let highlighted = false;

      for (const [ax, ay] of building.corners) {
        const playerDist = Phaser.Math.Distance.Between(this.player.x, this.player.y, ax, ay);
        const mouseDist = Phaser.Math.Distance.Between(mouseX, mouseY, ax, ay);

        if (playerDist <= range && mouseDist <= tolerance) {
          highlighted = true;
          this.structureHighlight.fillStyle(palette.crimsonHex, 0.9);
          this.structureHighlight.fillCircle(ax, ay, 6);
        }
      }

      if (highlighted) {
        this.structureHighlight.lineStyle(3, palette.crimsonHex, 0.95);
        this.structureHighlight.strokeRoundedRect(
          building.x - building.width / 2,
          building.y - building.height / 2,
          building.width,
          building.height,
          8
        );
      }
    }
  }

  update(time, delta) {
    const dt = Math.min(delta / 1000, 0.033);
    this.elapsedTime += dt;
    const input = this.controls.read();

    if (input.releaseLeft) {
      this.grappleSystem.release(0);
    }
    if (input.releaseRight) {
      this.grappleSystem.release(1);
    }

    this.player.updateMovement(input, delta);
    this.grappleSystem.update(delta);
    this.updateStructureHighlights(input.mouseX, input.mouseY);

    for (const enemy of this.enemies) {
      if (enemy.alive) {
        enemy.update(dt, this.player);
      }
    }
    this.updateProjectiles(dt);
    this.checkMemoryClue();

    const pointer = this.input.activePointer;
    if (this.reticle) {
      this.reticle.setPosition(pointer.x, pointer.y);
    }

    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.performSpinAttack();
    }

    this.checkContactAttack();

    if (this.player.hp <= 0) {
      // Reinicia el nivel actual; conserva puntos de niveles previos en registry y descarta levelScore
      this.scene.restart({ levelIndex: this.levelIndex });
      return;
    }

    const aliveCount = this.enemies.filter((e) => e.alive).length;
    this.drawGoalZone(aliveCount);
    this.updateHud(aliveCount);

    if (this.checkLevelComplete(aliveCount)) {
      this.completeLevel(aliveCount);
    }
  }

  checkMemoryClue() {
    if (this.clueCollected || !this.clueSprite) return;
    const dist = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      this.clueSprite.x,
      this.clueSprite.y
    );
    if (dist <= cfg.playerRadius + 22) {
      this.clueCollected = true;
      this.levelScore += 50;
      this.clueSprite.destroy();
      this.clueSprite = null;
    }
  }

  checkLevelComplete(aliveCount) {
    const level = this.levelConfig;
    if (!this.isGoalUnlocked(aliveCount)) return false;

    if (!level.goalZone) {
      return aliveCount === 0;
    }

    const distToGoal = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      level.goalZone.x,
      level.goalZone.y
    );
    return distToGoal <= level.goalZone.radius;
  }

  completeLevel(aliveCount) {
    const level = this.levelConfig;
    const killed = this.totalEnemies - aliveCount;
    const enemyRatio = this.totalEnemies > 0 ? killed / this.totalEnemies : 1;

    let objRatio = enemyRatio;
    if (level.memoryClue) {
      objRatio = 0.5 * (this.clueCollected ? 1 : 0) + 0.5 * enemyRatio;
    }

    const hpRatio = Phaser.Math.Clamp(this.player.hp / this.player.maxHp, 0, 1);
    const timeRatio = Phaser.Math.Clamp(level.targetTime / Math.max(1, this.elapsedTime), 0, 1);
    const percent = Math.round((0.4 * objRatio + 0.3 * hpRatio + 0.3 * timeRatio) * 100);

    let rank = "D";
    if (percent >= 90) rank = "S";
    else if (percent >= 75) rank = "A";
    else if (percent >= 60) rank = "B";
    else if (percent >= 40) rank = "C";

    const prevTotal = this.registry.get("totalScore") || 0;
    const totalScore = prevTotal + this.levelScore;
    this.registry.set("totalScore", totalScore);

    const results = this.registry.get("levelResults") || [];
    results.push({
      levelName: level.name,
      rank,
      percent,
      levelScore: this.levelScore,
      time: this.elapsedTime
    });
    this.registry.set("levelResults", results);

    this.scene.start("ResultScene", {
      levelIndex: this.levelIndex,
      rank,
      percent,
      levelScore: this.levelScore,
      totalScore,
      elapsedTime: this.elapsedTime,
      targetTime: level.targetTime
    });
  }

  damageEnemy(enemy, amount) {
    const dealt = enemy.takeDamage(amount, this.player.x, this.player.y);
    if (dealt > 0) {
      this.player.gainEnergy(dealt * gameData.player.energyGainRatio);
      if (!enemy.alive) {
        this.levelScore += enemy.scoreValue;
      }
    }
  }

  checkContactAttack() {
    const { damage, cooldownPerEnemy, minGrappleSpeed } = gameData.player.contactAttack;
    const isStrikeActive =
      this.player.isDodging() ||
      this.grappleSystem.getActiveCount() > 0 ||
      this.player.getSpeed() >= minGrappleSpeed;

    if (!isStrikeActive) return;

    for (const enemy of this.enemies) {
      if (!enemy.alive || enemy.contactCooldown > 0) continue;

      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        enemy.x,
        enemy.y
      );

      if (dist <= enemy.radius + cfg.playerRadius + 4) {
        enemy.contactCooldown = cooldownPerEnemy;
        this.damageEnemy(enemy, damage);
      }
    }
  }

  performSpinAttack() {
    const { radius, damage, energyCost } = gameData.player.spinAttack;
    if (!this.player.consumeEnergy(energyCost)) return;

    // Estela circular carmesí 360°
    const ring = this.add.graphics({ x: this.player.x, y: this.player.y }).setDepth(20);
    ring.lineStyle(6, gameData.palette.crimsonHex, 0.95);
    ring.strokeCircle(0, 0, radius * 0.45);
    ring.lineStyle(2, gameData.palette.boneHex, 0.7);
    ring.strokeCircle(0, 0, radius * 0.35);

    this.tweens.add({
      targets: ring,
      scale: 2.2,
      alpha: 0,
      duration: 240,
      onComplete: () => ring.destroy()
    });

    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;

      const dist = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        enemy.x,
        enemy.y
      );

      if (dist <= radius + enemy.radius) {
        this.damageEnemy(enemy, damage);
      }
    }
  }

  spawnIceProjectile(x, y, angle, enemyCfg) {
    const g = this.add.graphics({ x, y }).setDepth(12);
    g.fillStyle(gameData.palette.iceHex, 0.9);
    g.fillCircle(0, 0, 7);
    g.lineStyle(2, gameData.palette.boneHex, 1);
    g.strokeCircle(0, 0, 7);

    this.projectiles.push({
      x,
      y,
      vx: Math.cos(angle) * enemyCfg.projectileSpeed,
      vy: Math.sin(angle) * enemyCfg.projectileSpeed,
      traveled: 0,
      maxRange: enemyCfg.projectileRange,
      damage: enemyCfg.projectileDamage,
      slowDuration: enemyCfg.slowDuration,
      slowMultiplier: enemyCfg.slowMultiplier,
      graphic: g
    });
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const stepX = p.vx * dt;
      const stepY = p.vy * dt;
      p.x += stepX;
      p.y += stepY;
      p.traveled += Math.hypot(stepX, stepY);
      p.graphic.setPosition(p.x, p.y);

      let remove = p.traveled >= p.maxRange;

      if (!remove) {
        for (const b of this.buildings) {
          if (
            p.x >= b.x - b.width / 2 &&
            p.x <= b.x + b.width / 2 &&
            p.y >= b.y - b.height / 2 &&
            p.y <= b.y + b.height / 2
          ) {
            remove = true;
            break;
          }
        }
      }

      if (!remove) {
        const dist = Phaser.Math.Distance.Between(p.x, p.y, this.player.x, this.player.y);
        if (dist <= cfg.playerRadius + 7) {
          if (this.player.takeDamage(p.damage, p.x, p.y)) {
            this.player.applySlow(p.slowDuration, p.slowMultiplier);
          }
          remove = true;
        }
      }

      if (remove) {
        p.graphic.destroy();
        this.projectiles.splice(i, 1);
      }
    }
  }

  shutdown() {
    this.input.setDefaultCursor("default");
    if (this.grappleSystem) {
      this.grappleSystem.destroy();
    }
  }
}
