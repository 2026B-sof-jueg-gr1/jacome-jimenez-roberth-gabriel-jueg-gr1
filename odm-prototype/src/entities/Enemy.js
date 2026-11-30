import Phaser from "phaser";
import { gameData } from "../config/gameData.js";
import { movementConfig as worldCfg } from "../config/movementConfig.js";

export const ENEMY_STATES = {
  PATROL: "patrol",
  ALERT: "alert",
  CHASE: "chase",
  ATTACK: "attack",
  DEFEATED: "defeated"
};

export default class Enemy {
  constructor(scene, x, y, config, textureKey) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.spawnX = x;
    this.spawnY = y;
    this.cfg = config;

    this.maxHp = config.hp;
    this.hp = config.hp;
    this.radius = config.radius;
    this.scoreValue = config.scoreValue;
    this.detectionRadius = config.detectionRadius;

    this.state = ENEMY_STATES.PATROL;
    this.alive = true;

    this.vx = 0;
    this.vy = 0;
    this.alertTimer = 0;
    this.attackCooldownTimer = 0;
    this.contactCooldown = 0;
    this.hitFlashTimer = 0;

    this.patrolAngle = Math.random() * Math.PI * 2;
    this.patrolTimer = 1.5 + Math.random() * 1.5;

    this.sprite = scene.add.sprite(x, y, textureKey).setDepth(6);
    this.uiGraphics = scene.add.graphics().setDepth(15);
  }

  isVisibleToPlayer() {
    const cam = this.scene.cameras.main;
    return cam.worldView.contains(this.x, this.y);
  }

  canDetectPlayer(player) {
    const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
    if (dist <= this.detectionRadius) return true;
    return dist <= gameData.enemies.sightBonusRange && this.isVisibleToPlayer();
  }

  update(dt, player) {
    if (!this.alive || this.state === ENEMY_STATES.DEFEATED) return;

    this.attackCooldownTimer = Math.max(0, this.attackCooldownTimer - dt);
    this.contactCooldown = Math.max(0, this.contactCooldown - dt);
    this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);

    if (this.hitFlashTimer > 0) {
      this.sprite.setTint(gameData.palette.boneHex);
    } else {
      this.sprite.clearTint();
    }

    const distToPlayer = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);

    if (this.state === ENEMY_STATES.PATROL) {
      this.updatePatrol(dt);
      if (this.canDetectPlayer(player)) {
        this.state = ENEMY_STATES.ALERT;
        this.alertTimer = gameData.enemies.alertDuration;
      }
    } else if (this.state === ENEMY_STATES.ALERT) {
      this.alertTimer -= dt;
      this.vx *= 0.85;
      this.vy *= 0.85;
      this.faceTarget(player.x, player.y);
      if (this.alertTimer <= 0) {
        this.state = ENEMY_STATES.CHASE;
      }
    } else if (this.state === ENEMY_STATES.CHASE) {
      this.updateChase(dt, player, distToPlayer);
    } else if (this.state === ENEMY_STATES.ATTACK) {
      this.updateAttack(dt, player, distToPlayer);
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;
    const w = this.scene.physicsWorld?.width ?? worldCfg.worldWidth;
    const h = this.scene.physicsWorld?.height ?? worldCfg.worldHeight;
    this.x = Phaser.Math.Clamp(this.x, this.radius, w - this.radius);
    this.y = Phaser.Math.Clamp(this.y, this.radius, h - this.radius);
    this.resolveBuildingCollisions();

    this.sprite.setPosition(this.x, this.y);
    this.drawUI();
  }

  updatePatrol(dt) {
    this.patrolTimer -= dt;
    if (this.patrolTimer <= 0) {
      this.patrolTimer = 1.5 + Math.random() * 2.0;
      const distFromSpawn = Phaser.Math.Distance.Between(this.x, this.y, this.spawnX, this.spawnY);
      if (distFromSpawn > 180) {
        this.patrolAngle = Math.atan2(this.spawnY - this.y, this.spawnX - this.x);
      } else {
        this.patrolAngle += (Math.random() - 0.5) * Math.PI * 1.4;
      }
    }

    this.vx = Math.cos(this.patrolAngle) * this.cfg.patrolSpeed;
    this.vy = Math.sin(this.patrolAngle) * this.cfg.patrolSpeed;
    this.sprite.setRotation(this.patrolAngle);
  }

  updateChase(dt, player, distToPlayer) {
    const angle = Math.atan2(player.y - this.y, player.x - this.x);
    this.vx = Phaser.Math.Linear(this.vx, Math.cos(angle) * this.cfg.speed, Math.min(1, dt * 8));
    this.vy = Phaser.Math.Linear(this.vy, Math.sin(angle) * this.cfg.speed, Math.min(1, dt * 8));
    this.sprite.setRotation(angle);

    if (distToPlayer <= this.cfg.attackRange && this.attackCooldownTimer <= 0) {
      this.enterAttack(player);
    }
  }

  enterAttack() {
    this.state = ENEMY_STATES.ATTACK;
  }

  updateAttack() {
    this.state = ENEMY_STATES.CHASE;
  }

  faceTarget(tx, ty) {
    this.sprite.setRotation(Math.atan2(ty - this.y, tx - this.x));
  }

  takeDamage(amount, sourceX, sourceY) {
    if (!this.alive || this.state === ENEMY_STATES.DEFEATED) return 0;

    const dealt = Math.min(this.hp, amount);
    this.hp = Math.max(0, this.hp - amount);
    this.hitFlashTimer = 0.14;

    const angle = Math.atan2(this.y - sourceY, this.x - sourceX);
    this.vx = Math.cos(angle) * gameData.enemies.knockbackSpeed;
    this.vy = Math.sin(angle) * gameData.enemies.knockbackSpeed;

    if (this.state === ENEMY_STATES.PATROL) {
      this.state = ENEMY_STATES.CHASE;
    }

    if (this.hp <= 0) {
      this.defeat();
    }

    return dealt;
  }

  defeat() {
    this.alive = false;
    this.state = ENEMY_STATES.DEFEATED;
    this.uiGraphics.destroy();

    this.spawnDefeatParticles();

    this.scene.tweens.add({
      targets: this.sprite,
      alpha: 0,
      scale: 0.4,
      duration: 260,
      onComplete: () => {
        if (this.sprite) this.sprite.destroy();
      }
    });
  }

  spawnDefeatParticles() {
    const color = this.getParticleColor();
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 32;
      const size = 2.5 + Math.random() * 2.5;
      const p = this.scene.add.circle(this.x, this.y, size, color, 0.85).setDepth(16);

      this.scene.tweens.add({
        targets: p,
        x: this.x + Math.cos(angle) * dist,
        y: this.y + Math.sin(angle) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 320 + Math.random() * 140,
        onComplete: () => p.destroy()
      });
    }
  }

  getParticleColor() {
    return gameData.palette.ashHex;
  }

  drawUI() {
    this.uiGraphics.clear();

    if (this.state === ENEMY_STATES.ALERT) {
      this.uiGraphics.fillStyle(gameData.palette.goldHex, 1);
      this.uiGraphics.fillRect(this.x - 2, this.y - this.radius - 22, 4, 9);
      this.uiGraphics.fillCircle(this.x, this.y - this.radius - 10, 2.2);
    }

    if (this.hp < this.maxHp) {
      const barW = Math.max(32, this.radius * 1.8);
      const barH = 5;
      const bx = this.x - barW / 2;
      const by = this.y - this.radius - 12;
      const ratio = Phaser.Math.Clamp(this.hp / this.maxHp, 0, 1);

      this.uiGraphics.fillStyle(gameData.palette.backgroundHex, 0.85);
      this.uiGraphics.fillRect(bx, by, barW, barH);
      this.uiGraphics.fillStyle(gameData.palette.crimsonHex, 1);
      this.uiGraphics.fillRect(bx, by, barW * ratio, barH);
      this.uiGraphics.lineStyle(1, gameData.palette.ashHex, 0.8);
      this.uiGraphics.strokeRect(bx, by, barW, barH);
    }
  }

  resolveBuildingCollisions() {
    for (const building of this.scene.buildings) {
      const left = building.x - building.width / 2;
      const right = building.x + building.width / 2;
      const top = building.y - building.height / 2;
      const bottom = building.y + building.height / 2;

      const nearestX = Phaser.Math.Clamp(this.x, left, right);
      const nearestY = Phaser.Math.Clamp(this.y, top, bottom);

      const dx = this.x - nearestX;
      const dy = this.y - nearestY;
      const distance = Math.hypot(dx, dy);

      if (distance >= this.radius) continue;

      if (distance > 0.001) {
        const overlap = this.radius - distance;
        this.x += (dx / distance) * overlap;
        this.y += (dy / distance) * overlap;
      } else {
        this.x = left - this.radius;
      }
    }
  }
}
