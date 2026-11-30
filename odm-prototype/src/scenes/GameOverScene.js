import Phaser from "phaser";
import { gameData } from "../config/gameData.js";

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super("GameOverScene");
  }

  init(data) {
    this.victory = data.victory || false;
    this.score = data.score || 0;
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;
    const { palette } = gameData;

    this.cameras.main.setBackgroundColor(palette.background);

    const titleText = this.victory ? "OBJETIVO COMPLETADO" : "RING HA CAÍDO";
    const titleColor = this.victory ? palette.gold : palette.crimson;

    this.add.text(width / 2, height / 3, titleText, {
      fontFamily: "monospace",
      fontSize: "32px",
      color: titleColor,
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 - 20, `Puntuación: ${this.score}`, {
      fontFamily: "monospace",
      fontSize: "18px",
      color: palette.bone
    }).setOrigin(0.5);

    const btnBg = this.add.rectangle(width / 2, height / 2 + 80, 240, 50, palette.crimsonHex)
      .setInteractive({ useHandCursor: true });

    const btnText = this.add.text(width / 2, height / 2 + 80, "VOLVER AL MENÚ", {
      fontFamily: "monospace",
      fontSize: "16px",
      color: palette.bone,
      fontStyle: "bold"
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    const returnToMenu = () => {
      this.scene.start("MainMenuScene");
    };

    const onHover = () => {
      btnBg.setFillStyle(palette.goldHex);
      btnText.setColor(palette.background);
    };
    const onOut = () => {
      btnBg.setFillStyle(palette.crimsonHex);
      btnText.setColor(palette.bone);
    };

    btnBg.on("pointerover", onHover);
    btnBg.on("pointerout", onOut);
    btnBg.on("pointerdown", returnToMenu);

    btnText.on("pointerover", onHover);
    btnText.on("pointerout", onOut);
    btnText.on("pointerdown", returnToMenu);
  }
}
