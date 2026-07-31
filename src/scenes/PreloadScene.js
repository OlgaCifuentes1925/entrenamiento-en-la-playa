/* ==========================================================================
   PreloadScene — convierte los SVG en texturas y muestra una barra de carga.
   ========================================================================== */
class PreloadScene extends Phaser.Scene {
  constructor() { super('Preload'); }

  preload() {
    const W = this.scale.width, H = this.scale.height;

    // Fondo de carga
    this.cameras.main.setBackgroundColor('#8fd7ff');

    this.add.text(W / 2, H / 2 - 70, 'ENTRENANDO EN LA PLAYA', {
      fontFamily: 'Poppins, Arial', fontSize: '38px', fontStyle: '800',
      color: '#1b2a4a'
    }).setOrigin(0.5);

    this.add.text(W / 2, H / 2 - 24, 'preparando la arena…', {
      fontFamily: 'Poppins, Arial', fontSize: '18px', color: '#1b2a4a'
    }).setOrigin(0.5).setAlpha(0.8);

    // Barra
    const bw = 420, bh = 30, bx = W / 2 - bw / 2, by = H / 2 + 10;
    const border = this.add.graphics();
    border.lineStyle(4, 0x1b2a4a, 1).strokeRoundedRect(bx, by, bw, bh, 8);
    const bar = this.add.graphics();
    const pct = this.add.text(W / 2, by + bh + 26, '0%', {
      fontFamily: 'Poppins, Arial', fontSize: '18px', fontStyle: '700', color: '#1b2a4a'
    }).setOrigin(0.5);

    this.load.on('progress', (v) => {
      bar.clear();
      bar.fillStyle(0xffd23f, 1).fillRoundedRect(bx + 4, by + 4, (bw - 8) * v, bh - 8, 5);
      pct.setText(Math.round(v * 100) + '%');
    });

    // Cargar cada ilustración SVG como textura.
    // Inyectamos width/height en la raíz <svg> y usamos load.image (elemento
    // Image), que rasteriza a ese tamaño y funciona incluso con file:// .
    Object.keys(window.ASSETS).forEach((key) => {
      const a = window.ASSETS[key];
      if (!a.svg) return;
      const sized = a.svg.replace('<svg ', `<svg width="${a.w}" height="${a.h}" `);
      this.load.image(key, window.svgToDataURI(sized));
    });
  }

  create() {
    // Animaciones del personaje (globales para todas las escenas)
    if (!this.anims.exists('rosa-run')) {
      this.anims.create({
        key: 'rosa-run',
        frames: [{ key: 'rosa_run1' }, { key: 'rosa_run2' }],
        frameRate: 11, repeat: -1
      });
      this.anims.create({ key: 'rosa-jump', frames: [{ key: 'rosa_jump' }], frameRate: 1 });
    }
    this.scene.start('Start');
  }
}
window.PreloadScene = PreloadScene;
