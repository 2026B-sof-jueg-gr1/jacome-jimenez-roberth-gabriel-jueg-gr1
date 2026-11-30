import Phaser from "phaser";
import { movementConfig as cfg } from "../config/movementConfig.js";
import { gameData } from "../config/gameData.js";

export default class GrappleSystem {
  constructor(scene, player) {
    this.scene = scene;
    this.player = player;
    this.cables = [null, null];

    this.graphics = scene.add.graphics().setDepth(5);

    // Guardamos referencias a las funciones para poder removerlas limpiamente
    this.onPointerDown = (pointer) => {
      // Ignorar clics si el juego está pausado o si viene del menú anterior
      if (this.scene.scene.isPaused()) return;
      
      const worldPoint = scene.cameras.main.getWorldPoint(pointer.x, pointer.y);
      if (pointer.button === 0) {
        this.launch(0, worldPoint.x, worldPoint.y);
      } else if (pointer.button === 2) {
        this.launch(1, worldPoint.x, worldPoint.y);
      }
    };

    this.onPointerUp = (pointer) => {
      if (pointer.button === 0) {
        this.release(0);
      } else if (pointer.button === 2) {
        this.release(1);
      }
    };

    // Limpiamos cualquier listener previo antes de registrar nuevos
    scene.input.off("pointerdown");
    scene.input.off("pointerup");

    scene.input.on("pointerdown", this.onPointerDown);
    scene.input.on("pointerup", this.onPointerUp);

    if (!this.contextMenuHandled) {
      scene.game.canvas.addEventListener("contextmenu", (event) => {
        event.preventDefault();
      });
      this.contextMenuHandled = true;
    }
  }

  launch(index, targetX, targetY) {
    let bestAnchor = null;
    let bestDistance = Infinity;

    for (const anchor of this.scene.anchors) {
      // Distancia entre el cursor y el anclaje
      const distance = Phaser.Math.Distance.Between(targetX, targetY, anchor.x, anchor.y);
      // Distancia entre el jugador y el anclaje
      const playerDistance = Phaser.Math.Distance.Between(this.player.x, this.player.y, anchor.x, anchor.y);

      // Se aumentó la tolerancia para que enganchar al hacer clic cerca sea más accesible
      if (
        distance < gameData.grapple.targetTolerance &&
        playerDistance <= (cfg.grappleRange || 800) &&
        playerDistance < bestDistance
      ) {
        bestAnchor = anchor;
        bestDistance = playerDistance;
      }
    }

    if (!bestAnchor) return;

    const minLen = cfg.minCableLength || 30;
    const maxLen = cfg.maxCableLength || 600;

    const cableLength = Phaser.Math.Clamp(bestDistance, minLen, maxLen);

    this.cables[index] = {
      anchor: bestAnchor,
      length: cableLength
    };
  }

  release(index) {
    this.cables[index] = null;
  }

  update(delta) {
    const dt = Math.min(delta / 1000, 0.033);

    for (const cable of this.cables) {
      if (!cable) continue;

      const dx = cable.anchor.x - this.player.x;
      const dy = cable.anchor.y - this.player.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 0.001) continue;

      const nx = dx / distance;
      const ny = dy / distance;

      // Fuerza de atracción hacia el anclaje mientras se mantiene presionado el botón
      const pullForce = gameData.grapple.pullForce;
      this.player.vx += nx * pullForce * dt;
      this.player.vy += ny * pullForce * dt;

      // Reducción progresiva de la longitud del brazo elástico
      cable.length = Math.max(
        gameData.grapple.minLength,
        cable.length - gameData.grapple.reelSpeed * dt
      );

      // Restricción física del cable
      if (distance > cable.length) {
        this.player.x = cable.anchor.x - nx * cable.length;
        this.player.y = cable.anchor.y - ny * cable.length;

        const radialVelocity = -this.player.vx * nx - this.player.vy * ny;
        if (radialVelocity > 0) {
          this.player.vx += radialVelocity * nx;
          this.player.vy += radialVelocity * ny;
        }
      }
    }

    this.draw();
  }

  draw() {
    this.graphics.clear();

    const crimson = gameData.palette.crimsonHex;
    const bone = gameData.palette.boneHex;

    this.cables.forEach((cable, index) => {
      if (!cable) return;

      const dx = cable.anchor.x - this.player.x;
      const dy = cable.anchor.y - this.player.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;
      const side = index === 0 ? -1 : 1;

      // Brazo elástico carmesí con ligera curvatura orgánica
      const midX = (this.player.x + cable.anchor.x) / 2 + nx * side * Math.min(18, dist * 0.06);
      const midY = (this.player.y + cable.anchor.y) / 2 + ny * side * Math.min(18, dist * 0.06);

      // Halo exterior carmesí
      this.graphics.lineStyle(5, crimson, 0.35);
      this.graphics.beginPath();
      this.graphics.moveTo(this.player.x, this.player.y);
      this.graphics.lineTo(midX, midY);
      this.graphics.lineTo(cable.anchor.x, cable.anchor.y);
      this.graphics.strokePath();

      // Núcleo del brazo elástico carmesí
      this.graphics.lineStyle(2.5, crimson, 0.95);
      this.graphics.beginPath();
      this.graphics.moveTo(this.player.x, this.player.y);
      this.graphics.lineTo(midX, midY);
      this.graphics.lineTo(cable.anchor.x, cable.anchor.y);
      this.graphics.strokePath();

      // Garra en el punto de anclaje
      this.graphics.fillStyle(0x0a0708, 1);
      this.graphics.fillCircle(cable.anchor.x, cable.anchor.y, 5);
      this.graphics.lineStyle(2, crimson, 1);
      this.graphics.strokeCircle(cable.anchor.x, cable.anchor.y, 5);
      this.graphics.fillStyle(bone, 0.9);
      this.graphics.fillCircle(cable.anchor.x, cable.anchor.y, 2);
    });
  }

  getActiveCount() {
    return this.cables.filter(Boolean).length;
  }

  destroy() {
    this.scene.input.off("pointerdown", this.onPointerDown);
    this.scene.input.off("pointerup", this.onPointerUp);
    this.graphics.destroy();
  }
}