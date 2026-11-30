import Phaser from "phaser";
import { gameData } from "../config/gameData.js";
import { levels } from "../config/levels.js";

export default class ResultScene extends Phaser.Scene {
  constructor() {
    super("ResultScene");
  }

  init(data) {
    this.dataPayload = data || {};
    this.levelIndex = data?.levelIndex ?? 0;
    this.rank = data?.rank ?? "C";
    this.percent = data?.percent ?? 0;
    this.levelScore = data?.levelScore ?? 0;
    this.totalScore = data?.totalScore ?? (this.registry.get("totalScore") || 0);
    this.elapsedTime = data?.elapsedTime ?? 0;
    this.targetTime = data?.targetTime ?? 60;
    this.showMvpEnd = Boolean(data?.showMvpEnd);
  }

  create() {
    const { palette } = gameData;
    this.cameras.main.setBackgroundColor(palette.background);

    if (this.showMvpEnd) {
      this.renderMvpEnd();
    } else {
      this.renderLevelResult();
    }
  }

  getRankColor(rank) {
    const { palette } = gameData;
    if (rank === "S" || rank === "A") return palette.gold;
    if (rank === "B" || rank === "C") return palette.bone;
    return palette.crimson;
  }

  renderLevelResult() {
    const width = this.scale.width;
    const height = this.scale.height;
    const { palette } = gameData;
    const level = levels[this.levelIndex];

    this.add.text(width / 2, 110, `NIVEL ${level.id}: ${level.name.toUpperCase()}`, {
      fontFamily: "monospace",
      fontSize: "24px",
      color: palette.bone,
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, 152, "NIVEL COMPLETADO", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: palette.ash
    }).setOrigin(0.5);

    this.add.text(width / 2, 265, this.rank, {
      fontFamily: "monospace",
      fontSize: "108px",
      color: this.getRankColor(this.rank),
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, 355, `Evaluación: ${this.percent}/100`, {
      fontFamily: "monospace",
      fontSize: "18px",
      color: palette.bone
    }).setOrigin(0.5);

    this.add.text(
      width / 2,
      405,
      `Puntos ganados: +${this.levelScore}   |   Total acumulado: ${this.totalScore}`,
      {
        fontFamily: "monospace",
        fontSize: "17px",
        color: palette.gold
      }
    ).setOrigin(0.5);

    this.add.text(
      width / 2,
      440,
      `Tiempo: ${this.elapsedTime.toFixed(1)} s (Objetivo: ${this.targetTime} s)`,
      {
        fontFamily: "monospace",
        fontSize: "14px",
        color: palette.ash
      }
    ).setOrigin(0.5);

    this.createButton(width / 2 - 140, height - 135, "REINTENTAR", palette.ashHex, palette.background, () => {
      const prevTotal = Math.max(0, (this.registry.get("totalScore") || 0) - this.levelScore);
      this.registry.set("totalScore", prevTotal);
      const results = this.registry.get("levelResults") || [];
      if (results.length > this.levelIndex) {
        results.pop();
        this.registry.set("levelResults", results);
      }
      this.scene.start("GameScene", { levelIndex: this.levelIndex });
    });

    this.createButton(width / 2 + 140, height - 135, "CONTINUAR", palette.crimsonHex, palette.bone, () => {
      if (this.levelIndex + 1 < levels.length) {
        this.registry.set("currentLevelIndex", this.levelIndex + 1);
        this.scene.start("GameScene", { levelIndex: this.levelIndex + 1 });
      } else {
        this.scene.restart({ ...this.dataPayload, showMvpEnd: true });
      }
    });
  }

  renderMvpEnd() {
    const width = this.scale.width;
    const height = this.scale.height;
    const { palette } = gameData;
    const results = this.registry.get("levelResults") || [];
    const totalScore = this.registry.get("totalScore") || this.totalScore;

    this.add.text(width / 2, 115, "FIN DEL MVP", {
      fontFamily: "monospace",
      fontSize: "44px",
      color: palette.gold,
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, 168, gameData.identity.tagline, {
      fontFamily: "monospace",
      fontSize: "15px",
      color: palette.ash,
      fontStyle: "italic"
    }).setOrigin(0.5);

    let y = 240;
    for (const r of results) {
      this.add.text(
        width / 2,
        y,
        `${r.levelName}  —  Rango ${r.rank} (${r.percent}/100)  |  +${r.levelScore} pts`,
        {
          fontFamily: "monospace",
          fontSize: "16px",
          color: palette.bone
        }
      ).setOrigin(0.5);
      y += 42;
    }

    this.add.text(width / 2, y + 32, `PUNTUACIÓN TOTAL: ${totalScore}`, {
      fontFamily: "monospace",
      fontSize: "24px",
      color: palette.gold,
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.createButton(width / 2, height - 120, "VOLVER AL MENÚ", palette.crimsonHex, palette.bone, () => {
      this.scene.start("MainMenuScene");
    });
  }

  createButton(x, y, label, bgColor, textColor, onClick) {
    const { palette } = gameData;
    const bg = this.add.rectangle(x, y, 220, 48, bgColor)
      .setInteractive({ useHandCursor: true });
    const txt = this.add.text(x, y, label, {
      fontFamily: "monospace",
      fontSize: "16px",
      color: textColor,
      fontStyle: "bold"
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    const onHover = () => {
      bg.setFillStyle(palette.goldHex);
      txt.setColor(palette.background);
    };
    const onOut = () => {
      bg.setFillStyle(bgColor);
      txt.setColor(textColor);
    };

    bg.on("pointerover", onHover);
    bg.on("pointerout", onOut);
    bg.on("pointerdown", onClick);

    txt.on("pointerover", onHover);
    txt.on("pointerout", onOut);
    txt.on("pointerdown", onClick);
  }
}
