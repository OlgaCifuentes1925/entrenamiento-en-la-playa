/* ==========================================================================
   GameOverScene — resultado, récord y botones de reintentar / menú.
   ========================================================================== */
class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOver'); }

  init(data) { this.score = data.score || 0; this.best = data.best || 0; }

  create() {
    const W = this.scale.width, H = this.scale.height, L = window.LAYOUT;

    Beach.addStatic(this);
    Beach.addPanorama(this);

    this.add.rectangle(W / 2, H / 2, W, H, 0x0a2a43, 0.45);

    // Personaje "mareado"
    const rosa = this.add.sprite(W / 2, 250, 'rosa_jump').setOrigin(0.5).setScale(1.2);
    this.tweens.add({ targets: rosa, angle: { from: -8, to: 8 }, duration: 500, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    this.add.text(W / 2, 330, '¡TE PILLÓ LA OLA!', {
      fontFamily: 'Poppins, Arial', fontSize: '54px', fontStyle: '800', color: '#ffffff',
      stroke: '#1b2a4a', strokeThickness: 9
    }).setOrigin(0.5);

    const isRecord = this.score >= this.best && this.score > 0;
    this.add.text(W / 2, 392, 'Has llegado a ' + this.score + ' m', {
      fontFamily: 'Poppins, Arial', fontSize: '28px', fontStyle: '700', color: '#ffffff'
    }).setOrigin(0.5);

    this.add.text(W / 2, 428, (isRecord ? '¡NUEVO RÉCORD! ' : 'Récord: ') + this.best + ' m', {
      fontFamily: 'Poppins, Arial', fontSize: '22px', fontStyle: '800',
      color: isRecord ? '#ffd23f' : '#bfe0ff'
    }).setOrigin(0.5);

    // Botones
    this.button(W / 2 - 130, 508, 220, 64, 'REINTENTAR', 0xffd23f, () => {
      SFX.click(); this.scene.start('Game');
    });
    this.button(W / 2 + 130, 508, 220, 64, 'MENÚ', 0x4dc3ff, () => {
      SFX.click(); this.scene.start('Start');
    });

    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('Game'));
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('Game'));
  }

  button(x, y, w, h, label, color, onClick) {
    const c = this.add.container(x, y);
    const bg = this.add.graphics();
    const draw = (oy) => {
      bg.clear();
      bg.fillStyle(0x1b2a4a, 1).fillRoundedRect(-w / 2, -h / 2 + 6, w, h, 16);
      bg.fillStyle(color, 1).fillRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
      bg.lineStyle(4, 0x1b2a4a, 1).strokeRoundedRect(-w / 2, -h / 2 + oy, w, h, 16);
    };
    draw(0);
    const txt = this.add.text(0, 0, label, {
      fontFamily: 'Poppins, Arial', fontSize: '26px', fontStyle: '800', color: '#1b2a4a'
    }).setOrigin(0.5);
    c.add([bg, txt]);
    c.setSize(w, h).setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => this.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => { draw(0); txt.y = 0; this.input.setDefaultCursor('default'); });
    c.on('pointerdown', () => { draw(4); txt.y = 4; });
    c.on('pointerup', () => { draw(0); txt.y = 0; onClick(); });
    return c;
  }
}
window.GameOverScene = GameOverScene;
