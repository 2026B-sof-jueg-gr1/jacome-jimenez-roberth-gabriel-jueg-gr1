import Phaser from "phaser";
import { gameData } from "../config/gameData.js";

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super("MainMenuScene");
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;
    const { palette, identity } = gameData;

    this.cameras.main.setBackgroundColor(palette.background);

    this.add.text(width / 2, height / 3 - 40, identity.title, {
      fontFamily: "monospace",
      fontSize: "56px",
      color: palette.crimson,
      fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 3 + 22, identity.tagline, {
      fontFamily: "monospace",
      fontSize: "16px",
      color: palette.bone,
      fontStyle: "italic"
    }).setOrigin(0.5);

    this.add.text(
      width / 2,
      height / 2 + 10,
      "Elimina todas las anomalías usando tus filos y brazos elásticos.",
      {
        fontFamily: "monospace",
        fontSize: "15px",
        color: palette.ash,
        align: "center"
      }
    ).setOrigin(0.5);

    const btnBg = this.add.rectangle(width / 2, height / 2 + 95, 240, 52, palette.crimsonHex)
      .setInteractive({ useHandCursor: true });

    const btnText = this.add.text(width / 2, height / 2 + 95, "INICIAR", {
      fontFamily: "monospace",
      fontSize: "18px",
      color: palette.bone,
      fontStyle: "bold"
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    const startGame = () => {
      this.registry.set("currentLevelIndex", 0);
      this.registry.set("totalScore", 0);
      this.registry.set("levelResults", []);
      this.scene.start("GameScene", { levelIndex: 0 });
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
    btnBg.on("pointerdown", startGame);

    btnText.on("pointerover", onHover);
    btnText.on("pointerout", onOut);
    btnText.on("pointerdown", startGame);
  }
}
