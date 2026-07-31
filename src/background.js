/* ==========================================================================
   background.js — Dibujo compartido del escenario de playa.
   Cielo con degradado, mar, arena, sol y línea de orilla.
   ========================================================================== */
window.LAYOUT = { WATER_Y: 430, SAND_Y: 486, GROUND_Y: 600 };

window.Beach = {
  // Cielo + mar + arena estáticos (fondo de todas las escenas)
  addStatic(scene) {
    const W = scene.scale.width, H = scene.scale.height;
    const L = window.LAYOUT;
    const g = scene.add.graphics().setDepth(-100);

    // Cielo (degradado de azul a melocotón cerca del horizonte)
    g.fillGradientStyle(0x7cc9ff, 0x7cc9ff, 0xd6f0ff, 0xffe6bd, 1);
    g.fillRect(0, 0, W, L.WATER_Y);

    // Sol
    scene.add.circle(W - 190, 120, 56, 0xffd23f).setStrokeStyle(4, 0x1b2a4a).setDepth(-99);
    scene.add.circle(W - 190, 120, 74, 0xffe680, 0.35).setDepth(-99);

    // Mar (degradado de turquesa a azul)
    g.fillGradientStyle(0x35b8d6, 0x35b8d6, 0x1f7fb0, 0x1f7fb0, 1);
    g.fillRect(0, L.WATER_Y, W, L.SAND_Y - L.WATER_Y);

    // Arena
    g.fillGradientStyle(0xffe6a8, 0xffe6a8, 0xf2cd82, 0xf2cd82, 1);
    g.fillRect(0, L.SAND_Y, W, H - L.SAND_Y);

    return g;
  },

  // Panorama largo que se repite: skyline (edificios) + mar (crucero,
  // surfero, barco, lancha, gente, boyas). Devuelve los tileSprites para
  // hacerles scroll en el bucle del juego.
  addPanorama(scene) {
    const W = scene.scale.width, L = window.LAYOUT;
    const sky = scene.add.tileSprite(0, L.WATER_Y + 10, W, 250, 'skyline')
      .setOrigin(0, 1).setDepth(-72).setAlpha(0.92);
    const sea = scene.add.tileSprite(0, L.WATER_Y + 26, W, 210, 'seaband')
      .setOrigin(0, 1).setDepth(-60);
    return { sky, sea };
  },

  // Línea de orilla con espuma (tileSprite que puede hacer scroll)
  addShore(scene) {
    const W = scene.scale.width;
    const L = window.LAYOUT;
    const key = 'foamTex';
    if (!scene.textures.exists(key)) {
      const c = scene.textures.createCanvas(key, 64, 22);
      const ctx = c.getContext();
      ctx.clearRect(0, 0, 64, 22);
      ctx.fillStyle = '#eafcff';
      ctx.beginPath();
      for (let x = 0; x <= 64; x += 8) ctx.arc(x, 6, 7, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 10, 64, 6);
      c.refresh();
    }
    const foam = scene.add.tileSprite(W / 2, L.SAND_Y, W, 22, key).setDepth(-80);
    return foam;
  }
};
