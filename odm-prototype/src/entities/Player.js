
import Phaser from "phaser";
import { movementConfig as cfg } from "../config/movementConfig.js";
import { gameData } from "../config/gameData.js";

export default class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.x = x;
    this.y = y;

    this.vx = 0;
    this.vy = 0;

    this.maxHp = gameData.player.maxHp;
    this.hp = this.maxHp;
    this.maxEnergy = gameData.player.maxEnergy;
    this.energy = this.maxEnergy;

    this.invulnerableTimer = 0;
    this.dodgeTimer = 0;
    this.dodgeCooldownTimer = 0;
    this.slowTimer = 0;
    this.slowMultiplier = 1;
    this.dodgeDirX = 1;
    this.dodgeDirY = 0;
    this.facingAngle = 0;

    this.ensureTexture();

    this.body = scene.add.sprite(x, y, "ring-player").setDepth(10);
    this.direction = scene.add.graphics().setDepth(11);
  }

  ensureTexture() {
    if (this.scene.textures.exists("ring-player")) return;

    const size = 48;
    const cx = size / 2;
    const cy = size / 2;
    const g = this.scene.make.graphics({ x: 0, y: 0, add: false });

    // Extremidades con filo carmesí (orientadas hacia +X)
    g.lineStyle(4, gameData.palette.crimsonHex, 1);
    g.beginPath();
    g.moveTo(cx - 2, cy - 8);
    g.lineTo(cx + 10, cy - 17);
    g.lineTo(cx + 20, cy - 12);
    g.moveTo(cx - 2, cy + 8);
    g.lineTo(cx + 10, cy + 17);
    g.lineTo(cx + 20, cy + 12);
    g.strokePath();

    // Silueta negra del cuerpo y extremidades interiores
    g.fillStyle(0x050304, 1);
    g.lineStyle(2, gameData.palette.ashHex, 0.7);
    g.fillCircle(cx, cy, cfg.playerRadius);
    g.strokeCircle(cx, cy, cfg.playerRadius);

    // Filo carmesí sutil en las puntas
    g.fillStyle(gameData.palette.crimsonHex, 1);
    g.fillTriangle(cx + 16, cy - 15, cx + 22, cy - 12, cx + 16, cy - 9);
    g.fillTriangle(cx + 16, cy + 15, cx + 22, cy + 12, cx + 16, cy + 9);

    // Ojos blancos (blanco hueso)
    g.fillStyle(gameData.palette.boneHex, 1);
    g.fillEllipse(cx + 5, cy - 4, 5, 3);
    g.fillEllipse(cx + 5, cy + 4, 5, 3);

    g.generateTexture("ring-player", size, size);
    g.destroy();
  }

  isInvulnerable() {
    return this.invulnerableTimer > 0 || this.dodgeTimer > 0;
  }

  isDodging() {
    return this.dodgeTimer > 0;
  }

  applySlow(duration, multiplier) {
    this.slowTimer = Math.max(this.slowTimer, duration);
    this.slowMultiplier = multiplier;
  }

  gainEnergy(amount) {
    if (amount <= 0) return;
    this.energy = Math.min(this.maxEnergy, this.energy + amount);
  }

  takeDamage(amount, sourceX = this.x, sourceY = this.y) {
    if (this.isInvulnerable() || this.hp <= 0) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invulnerableTimer = gameData.player.invulnerabilityDuration;

    const angle = Math.atan2(this.y - sourceY, this.x - sourceX);
    this.vx = Math.cos(angle) * gameData.player.knockbackSpeed;
    this.vy = Math.sin(angle) * gameData.player.knockbackSpeed;
    return true;
  }

  consumeEnergy(amount) {
    if (this.energy < amount) return false;
    this.energy = Math.max(0, this.energy - amount);
    return true;
  }

  tryDodge(input, dx, dy, length) {
    if (!input.dodge || this.dodgeCooldownTimer > 0 || this.dodgeTimer > 0) return;
    if (!this.consumeEnergy(gameData.dodge.energyCost)) return;

    if (length > 0) {
      this.dodgeDirX = dx;
      this.dodgeDirY = dy;
    } else {
      const aimAngle = Math.atan2(input.mouseY - this.y, input.mouseX - this.x);
      this.dodgeDirX = Math.cos(aimAngle);
      this.dodgeDirY = Math.sin(aimAngle);
    }

    this.dodgeTimer = gameData.dodge.duration;
    this.dodgeCooldownTimer = gameData.dodge.cooldown;
    this.invulnerableTimer = Math.max(this.invulnerableTimer, gameData.dodge.duration);
    this.vx = this.dodgeDirX * gameData.dodge.speed;
    this.vy = this.dodgeDirY * gameData.dodge.speed;
  }

  updateMovement(input, delta) {
    const dt = Math.min(delta / 1000, 0.033);

    this.invulnerableTimer = Math.max(0, this.invulnerableTimer - dt);
    this.dodgeCooldownTimer = Math.max(0, this.dodgeCooldownTimer - dt);
    this.slowTimer = Math.max(0, this.slowTimer - dt);
    if (this.slowTimer <= 0) {
      this.slowMultiplier = 1;
    }
    this.energy = Math.min(this.maxEnergy, this.energy + gameData.player.energyRegenPerSec * dt);

    let dx = input.x;
    let dy = input.y;

    const length = Math.hypot(dx, dy);

    if (length > 0) {
      dx /= length;
      dy /= length;
    }

    this.tryDodge(input, dx, dy, length);

    if (this.dodgeTimer > 0) {
      this.dodgeTimer = Math.max(0, this.dodgeTimer - dt);
      this.vx = this.dodgeDirX * gameData.dodge.speed * this.slowMultiplier;
      this.vy = this.dodgeDirY * gameData.dodge.speed * this.slowMultiplier;
    } else {
      this.vx += dx * cfg.acceleration * this.slowMultiplier * dt;
      this.vy += dy * cfg.acceleration * this.slowMultiplier * dt;

      const speed = Math.hypot(this.vx, this.vy);
      const effectiveMaxSpeed = cfg.maxSpeed * this.slowMultiplier;

      if (speed > effectiveMaxSpeed) {
        const scale = effectiveMaxSpeed / speed;
        this.vx *= scale;
        this.vy *= scale;
      }

      // Fricción independiente de la tasa de fotogramas.
      const damping = Math.pow(cfg.friction, dt * 60);
      this.vx *= damping;
      this.vy *= damping;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    const w = this.scene.physicsWorld?.width ?? cfg.worldWidth;
    const h = this.scene.physicsWorld?.height ?? cfg.worldHeight;
    this.x = Phaser.Math.Clamp(this.x, cfg.playerRadius, w - cfg.playerRadius);
    this.y = Phaser.Math.Clamp(this.y, cfg.playerRadius, h - cfg.playerRadius);

    this.resolveBuildingCollisions();

    const speed = Math.hypot(this.vx, this.vy);
    if (speed > 15) {
      this.facingAngle = Math.atan2(this.vy, this.vx);
    } else {
      this.facingAngle = Math.atan2(input.mouseY - this.y, input.mouseX - this.x);
    }

    this.body.setPosition(this.x, this.y);
    this.body.setRotation(this.facingAngle);

    if (this.dodgeTimer > 0) {
      this.body.setAlpha(0.65);
      this.body.setTint(gameData.palette.crimsonHex);
    } else if (this.invulnerableTimer > 0) {
      this.body.setAlpha(Math.sin(this.scene.time.now * 0.04) > 0 ? 0.35 : 1);
      this.body.setTint(gameData.palette.crimsonHex);
    } else if (this.slowTimer > 0) {
      this.body.setAlpha(1);
      this.body.setTint(gameData.palette.iceHex);
    } else {
      this.body.setAlpha(1);
      this.body.clearTint();
    }

    this.direction.clear();
    if (this.dodgeTimer > 0) {
      this.direction.lineStyle(3, gameData.palette.crimsonHex, 0.75);
      this.direction.lineBetween(
        this.x,
        this.y,
        this.x - this.dodgeDirX * 26,
        this.y - this.dodgeDirY * 26
      );
    }
  }

  resolveBuildingCollisions() {
    const radius = cfg.playerRadius;

    for (const building of this.scene.buildings) {
      const left = building.x - building.width / 2;
      const right = building.x + building.width / 2;
      const top = building.y - building.height / 2;
      const bottom = building.y + building.height / 2;

      const nearestX = Phaser.Math.Clamp(this.x, left, right);
      const nearestY = Phaser.Math.Clamp(this.y, top, bottom);

      let dx = this.x - nearestX;
      let dy = this.y - nearestY;
      const distance = Math.hypot(dx, dy);

      if (distance >= radius) continue;

      if (distance > 0.001) {
        const overlap = radius - distance;
        this.x += (dx / distance) * overlap;
        this.y += (dy / distance) * overlap;

        const nx = dx / distance;
        const ny = dy / distance;
        const normalVelocity = this.vx * nx + this.vy * ny;

        if (normalVelocity < 0) {
          this.vx -= normalVelocity * nx;
          this.vy -= normalVelocity * ny;
        }
      } else {
        // Si el centro queda dentro del edificio,
        // lo desplazamos hacia el borde más cercano.
        const options = [
          { distance: this.x - left, x: left - radius, y: this.y, nx: -1, ny: 0 },
          { distance: right - this.x, x: right + radius, y: this.y, nx: 1, ny: 0 },
          { distance: this.y - top, x: this.x, y: top - radius, nx: 0, ny: -1 },
          { distance: bottom - this.y, x: this.x, y: bottom + radius, nx: 0, ny: 1 }
        ];

        options.sort((a, b) => a.distance - b.distance);
        const edge = options[0];

        this.x = edge.x;
        this.y = edge.y;

        const normalVelocity =
          this.vx * edge.nx + this.vy * edge.ny;

        if (normalVelocity < 0) {
          this.vx -= normalVelocity * edge.nx;
          this.vy -= normalVelocity * edge.ny;
        }
      }
    }
  }

  getSpeed() {
    return Math.hypot(this.vx, this.vy);
  }
}
