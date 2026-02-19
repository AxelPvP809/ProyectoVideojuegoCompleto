class GameOverScene extends Phaser.Scene {
  constructor() {
    super("gameover");
  }

  create(data) {
    let msg = data.win ? "¡Has Ganado!" : "¡Has Perdido!";

    this.add.text(700, 200, msg, {
      fontSize: "90px",
      color: data.win ? "#00ff00" : "#ff0000",
    });

    this.add.text(720, 500, "Volver al Menú", {
      fontSize: "50px",
      color: "#ffffff",
      backgroundColor: "#003300",
      padding: 10,
    })
    .setInteractive()
    .on("pointerdown", () => {
      this.scene.start("menu")
    });

  }

}
