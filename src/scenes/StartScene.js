/* ==========================================================================
   StartScene — pantalla de inicio: título, botón PLAY, cómo se juega.
   ========================================================================== */
class StartScene extends Phaser.Scene {
  constructor() { super('Start'); }

  create() {
    const W = this.scale.width, H = this.scale.height, L = window.LAYOUT;

    Beach.addStatic(this);
    const foam = Beach.addShore(this);
    this.tweens.add({ targets: foam, tilePositionX: 64, duration: 1400, repeat: -1 });

    // Panorama largo (skyline + mar) con deriva lenta
    const pan = Beach.addPanorama(this);
    this.tweens.add({ targets: pan.sky, tilePositionX: '+=2600', duration: 60000, repeat: -1, ease: 'Linear' });
    this.tweens.add({ targets: pan.sea, tilePositionX: '+=2600', duration: 42000, repeat: -1, ease: 'Linear' });

    // Decorado
    this.add.image(230, L.GROUND_Y + 20, 'chiringuito').setOrigin(0.5, 1).setDepth(-40);
    this.add.image(980, L.GROUND_Y + 30, 'voley').setOrigin(0.5, 1).setDepth(-40).setScale(0.9);
    this.add.image(1120, L.GROUND_Y + 24, 'palmera').setOrigin(0.5, 1).setDepth(-38);
    this.add.image(430, L.GROUND_Y + 20, 'palmera').setOrigin(0.5, 1).setDepth(-38).setScale(0.85);

    // Nubes
    this.spawnCloud(300, 120, 0.9);
    this.spawnCloud(760, 90, 0.7);

    // Avioneta con pancarta cruzando
    this.planeLoop();

    // Personaje idle
    const rosa = this.add.sprite(W / 2, L.GROUND_Y + 8, 'rosa_run1').setOrigin(0.5, 1).setDepth(10);
    rosa.play('rosa-run');
    this.tweens.add({ targets: rosa, y: L.GROUND_Y + 2, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    // Panel título
    const title = this.add.text(W / 2, 172, 'ENTRENANDO EN LA PLAYA', {
      fontFamily: 'Poppins, Arial', fontSize: '54px', fontStyle: '800', color: '#ffffff',
      stroke: '#1b2a4a', strokeThickness: 9
    }).setOrigin(0.5).setDepth(20);
    this.tweens.add({ targets: title, y: 164, duration: 1600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    this.add.text(W / 2, 232, 'Salta tablas de surf, castillos, pelotas, cangrejos…', {
      fontFamily: 'Poppins, Arial', fontSize: '22px', fontStyle: '600', color: '#1b2a4a'
    }).setOrigin(0.5).setDepth(20);

    // Botón PLAY
    this.makeButton(W / 2, 336, 220, 66, 'PLAY', 0xffd23f, () => this.startGame());

    // Cómo se juega
    this.add.text(W / 2, 424,
      'ESPACIO / ▲  o toca la pantalla para SALTAR', {
      fontFamily: 'Poppins, Arial', fontSize: '18px', fontStyle: '700', color: '#1b2a4a'
    }).setOrigin(0.5).setDepth(20).setAlpha(0.9);

    // Récord guardado en memoria (sin almacenamiento del navegador)
    const best = window.__ROSA_BEST__ || 0;
    if (best > 0) {
      this.add.text(W / 2, 462, 'Tu récord: ' + best + ' m', {
        fontFamily: 'Poppins, Arial', fontSize: '18px', fontStyle: '700', color: '#e23b5a'
      }).setOrigin(0.5).setDepth(20);
    }

    // Créditos (cortos)
    this.add.text(W / 2, H - 20, 'developed by olga-cifuentes-1925', {
      fontFamily: 'Poppins, Arial', fontSize: '15px', fontStyle: '600', color: '#1b2a4a'
    }).setOrigin(0.5).setDepth(25).setAlpha(0.7);

    // Entradas
    this.input.keyboard.on('keydown-SPACE', () => this.startGame());
    this.input.keyboard.on('keydown-UP', () => this.startGame());
    this.input.keyboard.on('keydown-ENTER', () => this.startGame());
    // Tocar/clicar en cualquier parte también empieza (cómodo en móvil y en la preview)
    this.input.on('pointerdown', () => this.startGame());
  }

  startGame() {
    if (this._starting) return;
    this._starting = true;
    SFX.click();
    this.scene.start('Game');
  }

  makeButton(x, y, w, h, label, color, onClick) {
    const c = this.add.container(x, y).setDepth(30);
    const bg = this.add.graphics();
    const draw = (fill, oy) => {
      bg.clear();
      bg.fillStyle(0x1b2a4a, 1).fillRoundedRect(-w / 2, -h / 2 + 6, w, h, 16);
      bg.fillStyle(fill, 1).fillRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
      bg.lineStyle(4, 0x1b2a4a, 1).strokeRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
    };
    draw(color, 0);
    const txt = this.add.text(0, 0, label, {
      fontFamily: 'Poppins, Arial', fontSize: '30px', fontStyle: '800', color: '#1b2a4a'
    }).setOrigin(0.5);
    c.add([bg, txt]);
    c.setSize(w, h);
    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => { draw(0xffe066, 0); this.input.setDefaultCursor('pointer'); });
    c.on('pointerout', () => { draw(color, 0); this.input.setDefaultCursor('default'); });
    c.on('pointerdown', () => { draw(color, 4); txt.y = 4; });
    c.on('pointerup', () => { draw(color, 0); txt.y = 0; onClick(); });
    return c;
  }

  spawnCloud(x, y, scale) {
    const cloud = this.add.image(x, y, 'nube').setScale(scale).setAlpha(0.95).setDepth(-60);
    this.tweens.add({
      targets: cloud, x: x + 60, duration: 6000, yoyo: true, repeat: -1, ease: 'Sine.inOut'
    });
  }

  planeLoop() {
    const W = this.scale.width;
    const plane = this.add.image(-260, 74, 'avioneta').setOrigin(0.5).setDepth(-50);
    const run = () => {
      plane.x = -220;
      this.tweens.add({
        targets: plane, x: W + 260, duration: 12000, ease: 'Linear',
        onComplete: () => this.time.delayedCall(3000, run)
      });
    };
    run();
  }
}
window.StartScene = StartScene;
