# 🏖️ Entrenando en la Playa

Un juego *runner infinito* (al estilo de "El Baifo está en casa" de Quevedo)
hecho con **Phaser 3**. Tu personaje corre por una playa canaria y tienes que
**saltar obstáculos**: tablas de surf, castillos de arena, pelotas, cangrejos y más. De fondo hay
chiringuito, campo de vóley, palmeras, gaviotas y una avioneta con pancarta.

## ▶️ Cómo jugar

* **SALTAR:** barra espaciadora, flecha ↑, o toca/clica la pantalla.
* **PAUSA:** botón ⏸ (arriba a la derecha) o tecla `P`.
* **Sonido:** botón 🔊 para silenciar/activar.
* **Reiniciar:** botón ↺.
* Cuanto más lejos llegues (metros), más puntos. La velocidad sube poco a poco.

## 🚀 Cómo abrirlo

Tienes dos opciones:

**1) Doble clic (lo más fácil)**
Abre `index.html` con tu navegador (Chrome, Edge, Firefox…). Ya funciona.

**2) Con un servidor local (recomendado para desarrollo)**
Desde esta carpeta, en una terminal:

```bash
# con Python
python3 -m http.server 8000
# …o con Node
npx serve .
```

Y abre `http://localhost:8000` en el navegador.

## 📁 Estructura del proyecto

```
entrenamiento-en-la-playa/
├── index.html              ← página principal
├── lib/
│   └── phaser.min.js       ← motor Phaser 3.90 (incluido)
└── src/
    ├── main.js             ← configuración del juego (tamaño, física, escenas)
    ├── assets.js           ← TODOS los dibujos (ilustraciones SVG incrustadas)
    ├── background.js        ← cielo, mar, arena, sol y orilla
    ├── audio.js            ← efectos de sonido (generados, sin archivos)
    └── scenes/
        ├── PreloadScene.js  ← barra de carga + animaciones
        ├── StartScene.js    ← pantalla de inicio con botón PLAY
        ├── GameScene.js     ← el juego (salto, obstáculos, colisiones, botonera)
        └── GameOverScene.js ← fin de partida y récord
```

## ✏️ Cómo cambiar cosas

* **El personaje (avatar):** en `src/assets.js`, la función `rosaCharacter()` y
el objeto `ROSA` (colores de pelo, piel, bañador…). Es **provisional**: se
sustituirá por el cartoon de la protagonista a partir de sus fotos.
* **Obstáculos:** en `src/assets.js` (`src/scenery.js` (`tabla\_surf`, `castillo`, `pelota`, `flotador`, `cubo`, `cangrejo`)).
* **Fondo/decorado:** `skyline`, `seaband`, `chiringuito`, `voley`, `palmera`, `avioneta` (pancarta).
* **Dificultad:** en `src/scenes/GameScene.js` → `baseSpeed`, `maxSpeed`, `JUMP`,
`GRAV`, y la separación de obstáculos en `scheduleObstacle`.
* **Texto de la pancarta / título:** busca `ENTRENANDO EN LA PLAYA` en `assets.js` y `StartScene.js`.

## 📝 Notas

* El récord se guarda **solo durante la sesión** (no usa almacenamiento del
navegador). Se puede activar guardado permanente si lo quieres.
* Todos los dibujos son vectoriales propios (no se copió nada del juego original);
solo se reprodujo la *mecánica* y la *estructura*.

¡A disfrutar de la playa! 🌊

