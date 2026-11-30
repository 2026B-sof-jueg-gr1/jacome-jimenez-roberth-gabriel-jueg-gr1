import Phaser from "phaser";
import Enemy, { ENEMY_STATES } from "./Enemy.js";
import { gameData } from "../config/gameData.js";

export default class CommonEnemy extends Enemy {
  constructor(scene, x, y) {
    CommonEnemy.ensureTexture(scene);
    super(scene, x, y, gameData.enemies.common, "enemy-common");
  }

  static ensureTexture(scene) {
    if (scene.textures.exists("enemy-common")) return;

    const size = 44;
    const c = size / 2;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Silueta oscura con contorno ceniza
    g.fillStyle(0x110c0e, 1);
    g.fillCircle(c, c, 16);
    g.lineStyle(2, gameData.palette.ashHex, 0.7);
    g.strokeCircle(c, c, 16);

    // Púas/extremidades frontales oscuras
    g.fillStyle(0x110c0e, 1);
    g.fillTriangle(c + 8, c - 13, c + 19, c - 8, c + 11, c - 4);
    g.fillTriangle(c + 8, c + 13, c + 19, c + 8, c + 11, c + 4);

    // Ojos rojos (carmesí)
    g.fillStyle(gameData.palette.crimsonHex, 1);
    g.fillCircle(c + 7, c - 5, 3);
    g.fillCircle(c + 7, c + 5, 3);

    g.generateTexture("enemy-common", size, size);
    g.destroy();
  }

  enterAttack(player) {
    this.state = ENEMY_STATES.ATTACK;
    this.attackCooldownTimer = this.cfg.attackCooldown;
    this.faceTarget(player.x, player.y);

    const dist = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
    if (dist <= this.cfg.attackRange + 8) {
      player.takeDamage(this.cfg.attackDamage, this.x, this.y);
    }

    // Pequeño pulso visual de ataque cuerpo a cuerpo
    const slash = this.scene.add.circle(this.x, this.y, this.radius + 6, gameData.palette.crimsonHex, 0.35)
      .setDepth(5);
    this.scene.tweens.add({
      targets: slash,
      scale: 1.4,
      alpha: 0,
      duration: 160,
      onComplete: () => slash.destroy()
    });
  }

  updateAttack() {
    this.state = ENEMY_STATES.CHASE;
  }
}
