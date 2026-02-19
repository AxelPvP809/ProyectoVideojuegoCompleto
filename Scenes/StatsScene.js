class StatsScene extends Phaser.Scene {
  constructor() {
    super("stats");
  }

  create() {
    this.add.text(650, 50, "ESTADÍSTICAS", {
      fontSize: "60px",
      color: "#fff",
    });

    let stats = JSON.parse(localStorage.getItem("vulkanStats") || "[]");

    let y = 150;

    stats.forEach((item, i) => {
      this.add.text(100, y, `${i + 1}. ${item.monedas} monedas – ${item.tiempo}s — ${item.fecha}`, {
        fontSize: "28px",
        color: "#fff",
      });

      this.add.text(1300, y, "BORRAR", {
        fontSize: "28px",
        color: "red",
        backgroundColor: "#550000",
        padding: 5,
      })
        .setInteractive()
        .on("pointerdown", () => {
          stats.splice(i, 1);
          localStorage.setItem("vulkanStats", JSON.stringify(stats));
          this.scene.restart();
        });

      y += 50;
    });

    this.add.text(700, 800, "VOLVER", {
      fontSize: "45px",
      color: "#00ff00",
      backgroundColor: "#002200",
      padding: 10,
    })
      .setInteractive()
      .on("pointerdown", () => {
        this.scene.start("menu");
      });
  }
}
