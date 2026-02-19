const config = {
  type: Phaser.AUTO,
  width: 1600,
  height: 900,
  backgroundColor: "#222222",
  physics: {
    default: "arcade",
    arcade: {
      debug: false,
      gravity: { y: 0 },
    },
  },
  scene: [MenuScene, GameScene, StatsScene, GameOverScene, WinScene],
};

const game = new Phaser.Game(config);
