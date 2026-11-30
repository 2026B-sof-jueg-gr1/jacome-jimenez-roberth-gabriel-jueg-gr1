import Phaser from "phaser";
import Enemy, { ENEMY_STATES } from "./Enemy.js";
import { gameData } from "../config/gameData.js";

export default class IceEnemy extends Enemy {
  constructor(scene, x, y) {
    IceEnemy.ensureTexture(scene);
    super(scene, x, y, gameData.enemies.ice, "enemy-ice");

    this.telegraphTimer = 0;
    this.aimAngle = 0;
    this.telegraphGraphics = scene.add.graphics().setDepth(5);
  }

  static ensureTexture(scene) {
    if (scene.textures.exists("enemy-ice")) return;

    const size = 68;
    const c = size / 2;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Cuerpo más grande azul hielo (#7FD6FF)
    g.fillStyle(gameData.palette.iceHex, 0.9);
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      const r = i % 2 === 0 ? 27 : 22;
      const px = c + Math.cos(a) * r;
      const py = c + Math.sin(a) * r;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fillPath();

    g.lineStyle(2.5, gameData.palette.boneHex, 0.95);
    g.strokePath();

    // Núcleo interno y ojos fríos
    g.fillStyle(0x0a1c26, 0.85);
    g.fillCircle(c, c, 12);
    g.fillStyle(gameData.palette.boneHex, 1);
    g.fillCircle(c + 7, c - 4, 2.8);
    g.fillCircle(c + 7, c + 4, 2.8);

    g.generateTexture("enemy-ice", size, size);
    g.destroy();
  }

  enterAttack(player) {
    this.state = ENEMY_STATES.ATTACK;
    this.telegraphTimer = this.cfg.telegraphDuration;
    this.aimAngle = Math.atan2(player.y - this.y, player.x - this.x);
    this.vx = 0;
    this.vy = 0;
    this.sprite.setRotation(this.aimAngle);
  }

  updateAttack(dt) {
    this.vx = 0;
    this.vy = 0;
    this.telegraphTimer -= dt;

    this.drawTelegraph();

    if (this.telegraphTimer <= 0) {
      this.telegraphGraphics.clear();
      this.fireIceBurst();
      this.attackCooldownTimer = this.cfg.attackCooldown;
      this.state = ENEMY_STATES.CHASE;
    }
  }

  drawTelegraph() {
    this.telegraphGraphics.clear();
    const progress = 1 - Math.max(0, this.telegraphTimer / this.cfg.telegraphDuration);
    const len = this.cfg.projectileRange;

    this.telegraphGraphics.lineStyle(2 + progress * 4, gameData.palette.iceHex, 0.35 + progress * 0.55);
    this.telegraphGraphics.lineBetween(
      this.x,
      this.y,
      this.x + Math.cos(this.aimAngle) * len,
      this.y + Math.sin(this.aimAngle) * len
    );

    this.telegraphGraphics.lineStyle(2, gameData.palette.boneHex, 0.8);
    this.telegraphGraphics.strokeCircle(this.x, this.y, this.radius + 4 + progress * 8);
  }

  fireIceBurst() {
    if (typeof this.scene.spawnIceProjectile === "function") {
      this.scene.spawnIceProjectile(
        this.x + Math.cos(this.aimAngle) * this.radius,
        this.y + Math.sin(this.aimAngle) * this.radius,
        this.aimAngle,
        this.cfg
      );
    }
  }

  getParticleColor() {
    return gameData.palette.iceHex;
  }

  defeat() {
    if (this.telegraphGraphics) {
      this.telegraphGraphics.destroy();
    }
    super.defeat();
  }
}
