/* ==========================================================================
   Olga en la Playa — runner infinito estilo "El Baifo está en casa"
   Motor: Phaser 3.90
   Configuración global del juego y arranque.
   ========================================================================== */

// Dimensiones lógicas del lienzo. El juego se escala para caber en pantalla.
window.GAME_W = 1280;
window.GAME_H = 720;

// Altura del suelo (línea de la arena donde corre el personaje).
window.GROUND_Y = 600;

const config = {
  type: Phaser.AUTO,
  parent: 'game-root',
  backgroundColor: '#8fd7ff',
  width: window.GAME_W,
  height: window.GAME_H,
  pixelArt: false,            // estilo ilustración (suavizado activado)
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 2100 },   // gravedad fuerte -> saltos con buen "peso"
      debug: false
    }
  },
  scene: [PreloadScene, StartScene, GameScene, GameOverScene, FinishScene]
};

const game = new Phaser.Game(config);
window.game = game;

// Quitar el loader HTML en cuanto Phaser esté listo.
game.events.once('ready', () => {
  const boot = document.getElementById('boot');
  if (boot) boot.style.display = 'none';
});
