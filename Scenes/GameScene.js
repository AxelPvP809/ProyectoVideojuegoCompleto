class GameScene extends Phaser.Scene {
  constructor() {
    super("juego");
  }

  preload() {
    this.load.spritesheet("player", "/assets/player_spritesheet.png", {
      frameWidth: 192,
      frameHeight: 180,
    });

    this.load.image("coin", "/assets/coin.png");
    this.load.image("enemy", "/assets/enemy.png");
    this.load.image("wall", "/assets/wall.jpg");
  }

  create() {
    // --- Paredes
    this.obstaculos = this.physics.add.staticGroup();
    this.crearObstaculos();

    // --- Jugador
    this.jugador = this.physics.add.sprite(100, 800, "player");
    this.jugador.setCollideWorldBounds(true);
    this.jugador.setScale(0.5);

    // Teclado
    this.cursors = this.input.keyboard.createCursorKeys();

    // --- Animación jugador
    this.anims.create({
      key: "walk",
      frames: this.anims.generateFrameNumbers("player", { start: 0, end: 7 }),
      frameRate: 8,
      repeat: -1,
    });

    // --- Enemigo
    this.enemigo = this.physics.add.sprite(1500, 100, "enemy");
    this.enemigo.setScale(0.1);

    // --- Monedas
    this.monedas = this.physics.add.group();
    for (let i = 0; i < 10; i++) {
      this.spawnMonedaSegura();
    }

    // --- Colisiones
    this.physics.add.collider(this.jugador, this.obstaculos);
    this.physics.add.collider(this.enemigo, this.obstaculos);

    this.physics.add.overlap(
      this.jugador,
      this.monedas,
      this.tomarMoneda,
      null,
      this,
    );
    this.physics.add.overlap(this.jugador, this.enemigo, () => {
      this.gameOver(false);
    });

    // --- HUD
    this.puntaje = 0;
    this.startTime = Date.now();

    this.textoPuntaje = this.add.text(20, 20, "Monedas: 0", {
      fontSize: "30px",
      color: "#fff",
    });

    this.textoTiempo = this.add.text(20, 60, "Tiempo: 0.0s", {
      fontSize: "30px",
      color: "#fff",
    });
  }

  crearObstaculos() {
    for (let x = 300; x < 1300; x += 200) {
      this.obstaculos.create(x, 450, "wall").setScale(0.1).refreshBody();
    }

    this.obstaculos.create(800, 200, "wall").setScale(0.1).refreshBody();
    this.obstaculos.create(800, 700, "wall").setScale(0.1).refreshBody();
  }

  spawnMonedaSegura() {
    let x, y;
    let valido = false;

    while (!valido) {
      // posición aleatoria
      x = Phaser.Math.Between(50, 1600);
      y = Phaser.Math.Between(50, 600);

      valido = true;

      // Reviso si esa posición toca algún obstáculo
      this.obstaculos.getChildren().forEach((obs) => {
        const distancia = Phaser.Math.Distance.Between(x, y, obs.x, obs.y);

        // Si la moneda cae demasiado cerca de una pared, NO es válido
        if (distancia < 80) {
          valido = false;
        }
      });
    }

    // Crear moneda válida
    const moneda = this.monedas.create(x, y, "coin");
    moneda.setScale(0.05);
    moneda.body.setAllowGravity(false);
  }

  tomarMoneda(jugador, moneda) {
    moneda.destroy();
    this.puntaje++;
    this.textoPuntaje.setText("Monedas: " + this.puntaje);

    if (this.puntaje >= 10) {
      let tiempoFinal = ((Date.now() - this.startTime) / 1000).toFixed(1);

      let stats = JSON.parse(localStorage.getItem("vulkanStats") || "[]");

      stats.push({
        monedas: this.puntaje,
        tiempo: tiempoFinal,
        fecha: new Date().toLocaleString(),
      });

      localStorage.setItem("vulkanStats", JSON.stringify(stats));

      this.scene.start("win", { tiempo: tiempoFinal });
    }
  }

  moverEnemigo() {
    const speed = 120;

    const angle = Phaser.Math.Angle.Between(
      this.enemigo.x,
      this.enemigo.y,
      this.jugador.x,
      this.jugador.y,
    );

    this.physics.velocityFromRotation(angle, speed, this.enemigo.body.velocity);
  }

  update() {
    // TIEMPO
    let t = ((Date.now() - this.startTime) / 1000).toFixed(1);
    this.textoTiempo.setText("Tiempo: " + t + "s");

    // Movimiento del jugador
    const speed = 250;
    this.jugador.setVelocity(0);

    let mov = false;

    if (this.cursors.left.isDown) {
      this.jugador.setVelocityX(-speed);
      this.jugador.flipX = true;
      mov = true;
    }
    if (this.cursors.right.isDown) {
      this.jugador.setVelocityX(speed);
      this.jugador.flipX = false;
      mov = true;
    }
    if (this.cursors.up.isDown) {
      this.jugador.setVelocityY(-speed);
      mov = true;
    }
    if (this.cursors.down.isDown) {
      this.jugador.setVelocityY(speed);
      mov = true;
    }

    if (mov) this.jugador.play("walk", true);
    else this.jugador.setFrame(0);

    // Movimiento enemigo
    this.moverEnemigo();
  }

  gameOver(ganaste) {
    this.scene.start("gameover", { win: ganaste });
  }
}
