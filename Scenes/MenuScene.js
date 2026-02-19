class MenuScene extends Phaser.Scene {
  constructor() {
    super("menu");
  }

  create() {
    this.add.text(600, 200, "Vulkan", {
      fontSize: "100px",
      color: "#ffffff",
    });

    this.add.text(750,300, "Jugar", {
      fontSize: "60px",
      color: "#00ff00",
      backgroundColor: "#003300",
      padding: 10,
    })
    .setInteractive()
    .on("pointerdown", () => {
      this.scene.start("juego")
    });

    this.add.text(720,420, "estadísticas", {
      fontSize: "50px",
      color: "#00aaff",
      backgroundColor: "#002233",
      padding: 10,
    })
    .setInteractive()
    .on("pointerdown", () => {
      this.scene.start("stats")
    });

  }
}
