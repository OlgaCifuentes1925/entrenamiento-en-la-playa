/* ==========================================================================
   FinishScene — pantalla de meta: final feliz y botones de reinicio.
   ========================================================================== */
class FinishScene extends Phaser.Scene {
  constructor() { super('Finish'); }

  init(data) {
    this.score = data.score || 0;
    this.best = data.best || 0;
  }

  create() {
    const W = this.scale.width, H = this.scale.height, L = window.LAYOUT;

    Beach.addStatic(this);
    Beach.addPanorama(this);

    const dim = this.add.rectangle(W / 2, H / 2, W, H, 0x08112b, 0.72).setDepth(1);
    const title = this.add.text(W / 2, 160, '¡ENHORABUENA!', {
      fontFamily: 'Poppins, Arial', fontSize: '60px', fontStyle: '800', color: '#fff3b0',
      stroke: '#1b2a4a', strokeThickness: 10
    }).setOrigin(0.5).setDepth(2);

    this.add.text(W / 2, 240, 'Has alcanzado la meta de entrenamiento.', {
      fontFamily: 'Poppins, Arial', fontSize: '26px', fontStyle: '700', color: '#ffffff'
    }).setOrigin(0.5).setDepth(2);

    this.add.text(W / 2, 290, '¡Tu carrera terminó con éxito!', {
      fontFamily: 'Poppins, Arial', fontSize: '22px', fontStyle: '600', color: '#cbe5ff'
    }).setOrigin(0.5).setDepth(2);

    this.add.text(W / 2, 350, 'Distancia: ' + this.score + ' m', {
      fontFamily: 'Poppins, Arial', fontSize: '26px', fontStyle: '700', color: '#ffd23f'
    }).setOrigin(0.5).setDepth(2);

    this.add.text(W / 2, 392, 'Mejor marca: ' + this.best + ' m', {
      fontFamily: 'Poppins, Arial', fontSize: '22px', fontStyle: '700', color: '#d2f5ff'
    }).setOrigin(0.5).setDepth(2);

    this.button(W / 2 - 150, 490, 240, 66, 'JUGAR OTRA VEZ', 0xffd23f, () => {
      SFX.click(); this.scene.start('Game');
    });
    this.button(W / 2 + 150, 490, 220, 66, 'MENÚ', 0x4dc3ff, () => {
      SFX.click(); this.scene.start('Start');
    });

    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Game'));
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('Game'));
  }

  button(x, y, w, h, label, color, onClick) {
    const c = this.add.container(x, y).setDepth(2);
    const bg = this.add.graphics();
    const draw = (oy) => {
      bg.clear();
      bg.fillStyle(0x1b2a4a, 1).fillRoundedRect(-w / 2, -h / 2 + 6, w, h, 16);
      bg.fillStyle(color, 1).fillRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
      bg.lineStyle(4, 0x1b2a4a, 1).strokeRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
    };
    draw(0);
    const txt = this.add.text(0, 0, label, {
      fontFamily: 'Poppins, Arial', fontSize: '24px', fontStyle: '800', color: '#1b2a4a'
    }).setOrigin(0.5);
    c.add([bg, txt]);
    c.setSize(w, h).setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => { draw(0); this.input.setDefaultCursor('pointer'); });
    c.on('pointerout', () => { draw(0); txt.y = 0; this.input.setDefaultCursor('default'); });
    c.on('pointerdown', () => { draw(4); txt.y = 4; });
    c.on('pointerup', () => { draw(0); txt.y = 0; onClick(); });
    return c;
  }
}
window.FinishScene = FinishScene;
