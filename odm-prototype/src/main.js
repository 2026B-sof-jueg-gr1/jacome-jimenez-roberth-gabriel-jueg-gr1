import Phaser from "phaser";
import MainMenuScene from "./scenes/MainMenuScene.js";
import GameScene from "./scenes/GameScene.js";
import ResultScene from "./scenes/ResultScene.js";
import GameOverScene from "./scenes/GameOverScene.js";
import { gameData } from "./config/gameData.js";

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 1280,
  height: 720,
  backgroundColor: gameData.palette.background,
  scene: [MainMenuScene, GameScene, ResultScene, GameOverScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  render: {
    antialias: true
  }
};

window.game = new Phaser.Game(config);
