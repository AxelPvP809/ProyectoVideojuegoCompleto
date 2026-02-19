class WinScene extends Phaser.Scene {
  constructor() {
    super("win");
  }

  create(data) {
    this.add.text(600, 200, "¡Has Ganado!", {
      fontSize: "100px",
      fill: "#00ff00",
    });

    if(data && data.tiempo){
      this.add.text(650, 340, `tiempo: ${data.tiempo}s`, {
        fontSize: "50px",
        fill: "#ffffff",
      });
    }

    this.add.text(720, 500, "Volver al Menú", {
      fontSize: "55px",
      color: "#ffffff",
      backgroundColor: "#003300",
      padding: 10,
    })
    .setInteractive()
    .on("pointerdown", () => {
      this.scene.start("menu")
    });

    this.add.text(760, 620, "Reiniciar", {
      fontSize: "50px",
      color: "#ffffff",
      backgroundColor: "#003355",
      padding: 10,
    })
    .setInteractive()
    .on("pointerdown", () => {
      this.scene.start("juego")
    });




  }
}
