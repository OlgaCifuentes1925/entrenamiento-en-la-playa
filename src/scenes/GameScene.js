/* ==========================================================================
   GameScene — el runner: salto, obstáculos, parallax, puntuación y botonera.
   Física de salto manual (predecible) + colisiones AABB.
   ========================================================================== */
class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  create() {
    const W = this.scale.width, H = this.scale.height, L = window.LAYOUT;
    this.W = W; this.H = H; this.L = L;

    // Estado
    this.baseSpeed = 380;
    this.maxSpeed = 820;
    this.speed = this.baseSpeed;
    this.distance = 0;
    this.meters = 0;
    this.isOver = false;
    this.isPaused = false;

    this.obstacles = [];
    this.decor = [];
    this.sky = [];
    this.nightActivated = false;
    this.finishTriggered = false;
    this.nightDistance = 1000;
    this.finishDistance = 2000;

    // Fondo
    Beach.addStatic(this);
    this.pan = Beach.addPanorama(this);   // skyline + mar largos (se repiten)
    this.foam = Beach.addShore(this);
    this.nightOverlay = this.add.rectangle(W / 2, H / 2, W, H, 0x08112b, 0).setDepth(-50);
    this.nightMoon = this.add.circle(W - 190, 120, 38, 0xf8f9ff, 0).setDepth(-49);
    this.nightStars = this.add.container();
    [
      { x: 240, y: 80, r: 3 },
      { x: 340, y: 140, r: 2.5 },
      { x: 520, y: 62, r: 2 },
      { x: 700, y: 108, r: 2.7 },
      { x: 960, y: 80, r: 2.2 }
    ].forEach((cfg) => {
      const star = this.add.circle(cfg.x, cfg.y, cfg.r, 0xf8f9ff, 0).setDepth(-49);
      this.nightStars.add(star);
    });

    // Personaje (origen en los pies)
    this.player = this.add.sprite(W * 0.22, L.GROUND_Y, 'rosa_run1').setOrigin(0.5, 1).setDepth(10);
    this.player.play('rosa-run');
    this.vy = 0;
    this.grounded = true;
    this.GRAV = 2650;
    this.JUMP = 1060;

    // Sombra del personaje
    this.shadow = this.add.ellipse(this.player.x, L.GROUND_Y + 4, 70, 16, 0x000000, 0.18).setDepth(9);

    // Botonera (barra superior)
    this.buildTopBar();

    // Entradas
    this.input.keyboard.addCapture(['SPACE', 'UP']);
    this.input.keyboard.on('keydown-SPACE', () => this.jump());
    this.input.keyboard.on('keydown-UP', () => this.jump());
    this.input.keyboard.on('keydown-P', () => this.togglePause());
    this.input.on('pointerdown', (p) => { if (p.y > 96) this.jump(); });

    // Spawners
    this.scheduleObstacle(900);
    this.scheduleDecor(600);
    this.scheduleSky(400);
  }

  /* ------------------------------- SALTO ------------------------------- */
  jump() {
    if (this.isOver || this.isPaused) return;
    if (this.grounded) {
      this.vy = -this.JUMP;
      this.grounded = false;
      this.player.play('rosa-jump');
      SFX.jump();
    }
  }

  /* ------------------------------ SPAWNERS ----------------------------- */
  scheduleObstacle(delay) {
    this.time.delayedCall(delay, () => {
      if (this.isOver) return;
      if (!this.isPaused) this.spawnObstacle();
      // Separación proporcional a la velocidad -> siempre saltable
      const gapPx = Phaser.Math.Between(430, 780);
      this.scheduleObstacle((gapPx / this.speed) * 1000);
    });
  }

  spawnObstacle() {
    const L = this.L;
    const types = [
      { key: 'tabla_surf', scale: 0.92, hw: 0.16, hh: 0.90, lift: 0 }, // alta, difícil
      { key: 'castillo',   scale: 0.95, hw: 0.34, hh: 0.80, lift: 0 },
      { key: 'pelota',     scale: 0.95, hw: 0.36, hh: 0.82, lift: 0 },
      { key: 'flotador',   scale: 0.92, hw: 0.38, hh: 0.72, lift: 0 },
      { key: 'cubo',       scale: 0.92, hw: 0.30, hh: 0.80, lift: 0 },
      { key: 'cangrejo',   scale: 0.95, hw: 0.34, hh: 0.60, lift: 0 }  // bajo, fácil
    ];
    // Los fáciles salen más a menudo; la tabla de surf (difícil) menos.
    const bag = ['cangrejo', 'pelota', 'castillo', 'cubo', 'flotador', 'pelota', 'cangrejo', 'castillo', 'tabla_surf'];
    const key = bag[Phaser.Math.Between(0, bag.length - 1)];
    const cfg = types.find(t => t.key === key);

    const spr = this.add.image(this.W + 90, L.GROUND_Y + 2, key).setOrigin(0.5, 1).setScale(cfg.scale).setDepth(8);
    spr.hitCfg = cfg;
    this.obstacles.push(spr);
  }

  scheduleDecor(delay) {
    this.time.delayedCall(delay, () => {
      if (this.isOver) return;
      if (!this.isPaused) this.spawnDecor();
      this.scheduleDecor(Phaser.Math.Between(2600, 4600));
    });
  }

  spawnDecor() {
    const L = this.L;
    const opts = [
      { key: 'chiringuito', scale: 1.0, depth: -42 },
      { key: 'voley', scale: 0.92, depth: -42 },
      { key: 'palmera', scale: 1.0, depth: -40 },
      { key: 'palmera', scale: 0.8, depth: -44 }
    ];
    const o = opts[Phaser.Math.Between(0, opts.length - 1)];
    const spr = this.add.image(this.W + 160, L.GROUND_Y + 22, o.key)
      .setOrigin(0.5, 1).setScale(o.scale).setDepth(o.depth);
    spr.parallax = 0.5;
    this.decor.push(spr);
  }

  scheduleSky(delay) {
    this.time.delayedCall(delay, () => {
      if (this.isOver) return;
      if (!this.isPaused) this.spawnSky();
      this.scheduleSky(Phaser.Math.Between(2800, 5200));
    });
  }

  spawnSky() {
    const r = Math.random();
    if (r < 0.2) {
      // Avioneta con pancarta
      const plane = this.add.image(this.W + 260, Phaser.Math.Between(100, 170), 'avioneta').setDepth(-52);
      plane.parallax = 0.28;
      this.sky.push(plane);
    } else if (r < 0.55) {
      const g = this.add.image(this.W + 60, Phaser.Math.Between(120, 240), 'gaviota').setDepth(-55).setScale(Phaser.Math.FloatBetween(0.8, 1.3));
      g.parallax = 0.5;
      this.sky.push(g);
    } else {
      const c = this.add.image(this.W + 120, Phaser.Math.Between(70, 200), 'nube').setDepth(-60).setScale(Phaser.Math.FloatBetween(0.7, 1.15)).setAlpha(0.95);
      c.parallax = 0.2;
      this.sky.push(c);
    }
  }

  /* ------------------------------- UPDATE ------------------------------ */
  update(time, delta) {
    if (this.isOver || this.isPaused) return;
    const dt = Math.min(delta, 40) / 1000;
    const L = this.L;

    // Velocidad creciente
    this.speed = Math.min(this.maxSpeed, this.baseSpeed + this.distance * 0.02);

    // Física de salto (manual)
    if (!this.grounded) {
      this.vy += this.GRAV * dt;
      this.player.y += this.vy * dt;
      if (this.player.y >= L.GROUND_Y) {
        this.player.y = L.GROUND_Y;
        this.vy = 0;
        this.grounded = true;
        this.player.play('rosa-run', true);
      }
    }
    // Sombra según altura
    const airFrac = Phaser.Math.Clamp((L.GROUND_Y - this.player.y) / 220, 0, 1);
    this.shadow.setScale(1 - airFrac * 0.5).setAlpha(0.18 * (1 - airFrac * 0.6));

    // Fondos con parallax (los edificios y el mar se desplazan hacia atrás
    // -> sensación de que la muñeca avanza). Se repiten en bucle.
    this.foam.tilePositionX += this.speed * dt;
    this.pan.sky.tilePositionX += this.speed * 0.12 * dt;
    this.pan.sea.tilePositionX += this.speed * 0.30 * dt;

    // Mover obstáculos + colisión
    const pr = this.playerRect();
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const o = this.obstacles[i];
      o.x -= this.speed * dt;
      if (o.x < -120) { o.destroy(); this.obstacles.splice(i, 1); continue; }
      if (!this.isOver && Phaser.Geom.Rectangle.Overlaps(pr, this.obstacleRect(o))) {
        return this.gameOver();
      }
    }

    // Decorado (parallax medio)
    for (let i = this.decor.length - 1; i >= 0; i--) {
      const d = this.decor[i];
      d.x -= this.speed * d.parallax * dt;
      if (d.x < -260) { d.destroy(); this.decor.splice(i, 1); }
    }

    // Cielo (parallax lento)
    for (let i = this.sky.length - 1; i >= 0; i--) {
      const s = this.sky[i];
      s.x -= this.speed * s.parallax * dt;
      if (s.x < -320) { s.destroy(); this.sky.splice(i, 1); }
    }

    // Puntuación (metros)
    this.distance += this.speed * dt;
    const m = Math.floor(this.distance / 14);
    if (m !== this.meters) {
      if (m % 100 === 0 && m > 0) SFX.point();
      this.meters = m;
      this.scoreText.setText(String(m).padStart(5, '0'));
      if (!this.nightActivated && m >= this.nightDistance) this.activateNightMode();
      if (!this.finishTriggered && m >= this.finishDistance) this.finishLevel();
    }
  }

  /* ----------------------------- COLISIÓN ------------------------------ */
  playerRect() {
    const phw = this.player.displayWidth * 0.20;
    const phh = this.player.displayHeight * 0.66;
    return new Phaser.Geom.Rectangle(this.player.x - phw, this.player.y - phh, phw * 2, phh);
  }
  obstacleRect(o) {
    const c = o.hitCfg;
    const w = o.displayWidth * c.hw * 2;
    const h = o.displayHeight * c.hh;
    return new Phaser.Geom.Rectangle(o.x - w / 2, this.L.GROUND_Y - h - c.lift, w, h);
  }

  /* ------------------------------ GAME OVER ---------------------------- */
  gameOver() {
    if (this.isOver) return;
    this.isOver = true;
    SFX.hit();
    this.player.play('rosa-jump');
    // Guardar récord (en memoria de la sesión)
    window.__ROSA_BEST__ = Math.max(window.__ROSA_BEST__ || 0, this.meters);
    this.time.delayedCall(520, () => {
      this.scene.start('GameOver', { score: this.meters, best: window.__ROSA_BEST__ });
    });
  }

  /* ------------------------------ BOTONERA ----------------------------- */
  buildTopBar() {
    const W = this.W;
    const y = 46;

    // Marcador
    const pillW = 150, pillX = W - 24 - pillW / 2;
    const pill = this.add.graphics().setDepth(90);
    pill.fillStyle(0x1b2a4a, 1).fillRoundedRect(pillX - pillW / 2, y - 24, pillW, 48, 12);
    pill.lineStyle(3, 0xffffff, 1).strokeRoundedRect(pillX - pillW / 2, y - 24, pillW, 48, 12);
    this.scoreText = this.add.text(pillX + 20, y, '00000', {
      fontFamily: 'Poppins, Arial', fontSize: '28px', fontStyle: '800', color: '#ffffff'
    }).setOrigin(0.5).setDepth(91);
    this.add.text(pillX - 52, y, 'm', {
      fontFamily: 'Poppins, Arial', fontSize: '18px', fontStyle: '700', color: '#ffd23f'
    }).setOrigin(0.5).setDepth(91);

    // Botones
    let bx = pillX - pillW / 2 - 40;
    this.restartBtn = this.iconButton(bx, y, (g) => this.icoRestart(g), () => this.restart());
    bx -= 66;
    this.soundBtn = this.iconButton(bx, y, (g) => this.icoSound(g), () => this.toggleSound());
    bx -= 66;
    this.pauseBtn = this.iconButton(bx, y, (g) => this.icoPause(g), () => this.togglePause());
  }

  iconButton(x, y, drawIcon, onClick) {
    const s = 54;
    const c = this.add.container(x, y).setDepth(90);
    const bg = this.add.graphics();
    bg.fillStyle(0x1b2a4a, 1).fillRoundedRect(-s / 2, -s / 2, s, s, 12);
    bg.fillStyle(0x2f4d78, 1).fillRoundedRect(-s / 2 + 3, -s / 2 + 3, s - 6, s - 6, 10);
    const ico = this.add.graphics();
    drawIcon(ico);
    c.add([bg, ico]);
    c.ico = ico; c.drawIcon = drawIcon;
    c.setSize(s, s);
    c.setInteractive(new Phaser.Geom.Rectangle(-s / 2, -s / 2, s, s), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => { c.setScale(1.08); this.input.setDefaultCursor('pointer'); });
    c.on('pointerout', () => { c.setScale(1); this.input.setDefaultCursor('default'); });
    c.on('pointerup', () => { SFX.click(); onClick(); });
    return c;
  }
  redrawIcon(btn, drawIcon) { btn.ico.clear(); (drawIcon || btn.drawIcon)(btn.ico); }

  icoPause(g) { g.fillStyle(0xffffff, 1); g.fillRoundedRect(-9, -11, 6, 22, 2); g.fillRoundedRect(3, -11, 6, 22, 2); }
  icoPlay(g)  { g.fillStyle(0xffffff, 1); g.fillTriangle(-7, -11, -7, 11, 11, 0); }
  icoRestart(g) {
    g.lineStyle(4, 0xffffff, 1);
    g.beginPath(); g.arc(0, 0, 10, Phaser.Math.DegToRad(60), Phaser.Math.DegToRad(360), false); g.strokePath();
    g.fillStyle(0xffffff, 1); g.fillTriangle(9, -13, 15, -2, 3, -3);
  }
  icoSound(g) {
    g.fillStyle(0xffffff, 1);
    g.fillRect(-12, -6, 6, 12);
    g.fillTriangle(-6, -8, -6, 8, 4, 0);
    if (SFX.muted) {
      g.lineStyle(4, 0xff6b6b, 1);
      g.beginPath(); g.moveTo(8, -8); g.lineTo(16, 8); g.moveTo(16, -8); g.lineTo(8, 8); g.strokePath();
    } else {
      g.lineStyle(3, 0xffffff, 1);
      g.beginPath(); g.arc(6, 0, 7, Phaser.Math.DegToRad(-45), Phaser.Math.DegToRad(45), false); g.strokePath();
      g.beginPath(); g.arc(6, 0, 12, Phaser.Math.DegToRad(-45), Phaser.Math.DegToRad(45), false); g.strokePath();
    }
  }

  toggleSound() {
    SFX.muted = !SFX.muted;
    this.redrawIcon(this.soundBtn, (g) => this.icoSound(g));
  }

  togglePause() {
    if (this.isOver) return;
    this.isPaused = !this.isPaused;
    this.redrawIcon(this.pauseBtn, this.isPaused ? (g) => this.icoPlay(g) : (g) => this.icoPause(g));
    if (this.isPaused) this.showPauseOverlay(); else this.hidePauseOverlay();
  }

  showPauseOverlay() {
    const W = this.W, H = this.H;
    this.pauseLayer = this.add.container(0, 0).setDepth(80);
    const dim = this.add.rectangle(W / 2, H / 2, W, H, 0x0a2a43, 0.55);
    const panel = this.add.graphics();
    panel.fillStyle(0x1b2a4a, 1).fillRoundedRect(W / 2 - 190, H / 2 - 120, 380, 200, 20);
    panel.lineStyle(4, 0xffffff, 1).strokeRoundedRect(W / 2 - 190, H / 2 - 120, 380, 200, 20);
    const t = this.add.text(W / 2, H / 2 - 66, 'PAUSA', {
      fontFamily: 'Poppins, Arial', fontSize: '46px', fontStyle: '800', color: '#ffd23f'
    }).setOrigin(0.5);
    const hint = this.add.text(W / 2, H / 2 - 14, 'Pulsa ▶ o P para continuar', {
      fontFamily: 'Poppins, Arial', fontSize: '18px', color: '#ffffff'
    }).setOrigin(0.5);
    // Botón continuar
    const cont = this.add.text(W / 2, H / 2 + 44, '  CONTINUAR  ', {
      fontFamily: 'Poppins, Arial', fontSize: '24px', fontStyle: '800', color: '#1b2a4a',
      backgroundColor: '#ffd23f', padding: { x: 14, y: 8 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    cont.on('pointerup', () => { SFX.click(); this.togglePause(); });
    this.pauseLayer.add([dim, panel, t, hint, cont]);
  }
  hidePauseOverlay() { if (this.pauseLayer) { this.pauseLayer.destroy(); this.pauseLayer = null; } }

  activateNightMode() {
    if (this.nightActivated || this.isOver) return;
    this.nightActivated = true;
    this.tweens.add({ targets: this.nightOverlay, alpha: 0.46, duration: 900, ease: 'Quad.easeOut' });
    this.tweens.add({ targets: this.nightMoon, alpha: 1, scale: { from: 0.5, to: 1 }, duration: 900, ease: 'Back.easeOut' });
    this.nightStars.list.forEach((star) => star.setAlpha(1));
    this.pan.sky.setTint(0x3f5e88);
    this.pan.sea.setTint(0x1e4f7c);
    SFX.point();
  }

  finishLevel() {
    if (this.finishTriggered || this.isOver) return;
    this.finishTriggered = true;
    this.isOver = true;
    window.__ROSA_BEST__ = Math.max(window.__ROSA_BEST__ || 0, this.meters);
    SFX.point();
    this.time.delayedCall(400, () => {
      this.scene.start('Finish', { score: this.meters, best: window.__ROSA_BEST__ });
    });
  }

  restart() {
    this.scene.restart();
  }
}
window.GameScene = GameScene;
