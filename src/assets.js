/* ==========================================================================
   assets.js — Ilustraciones vectoriales (SVG) incrustadas.
   Se cargan como texturas en PreloadScene mediante data-URIs, así el
   proyecto funciona sin depender de archivos de imagen externos.

   Para cambiar cualquier dibujo, edita su cadena SVG aquí.
   El AVATAR (rosa_*) es PROVISIONAL: se sustituirá por el cartoon de Olga.
   ========================================================================== */

// Codificador seguro con acentos/emoji.
window.svgToDataURI = function (svg) {
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
};

// Paleta común
const INK = '#1b2a4a';      // contorno oscuro
const STROKE = 'stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

/* --------------------------------------------------------------------------
   Personaje PROVISIONAL (cartoon).  Colores fáciles de cambiar por los
   rasgos reales de Rosa una vez tengamos sus fotos.
   -------------------------------------------------------------------------- */
const ROSA = {
  skin: '#ffce9e', skinShade: '#f0b787',
  hair: '#5a3a24', hairHi: '#7a4f31',
  top: '#ff5d7e', bottoms: '#2fb6c9',
  shoe: '#ffffff'
};

function rosaCharacter(pose) {
  // Piernas según la pose (origen de cadera ~ (48, 96))
  let legs;
  if (pose === 'run1') {
    legs = `
      <path d="M44 96 q-10 12 -18 20 q-4 4 1 8 l6 -2 q10 -10 15 -22 Z" fill="${ROSA.skin}" ${STROKE}/>
      <ellipse cx="30" cy="126" rx="12" ry="7" fill="${ROSA.shoe}" ${STROKE}/>
      <path d="M52 96 q10 10 14 24 q1 5 -4 6 l-5 -1 q-8 -14 -12 -27 Z" fill="${ROSA.skinShade}" ${STROKE}/>
      <ellipse cx="64" cy="128" rx="12" ry="7" fill="#e8e8e8" ${STROKE}/>`;
  } else if (pose === 'run2') {
    legs = `
      <path d="M44 96 q-8 12 -10 26 q-1 5 4 6 l5 -1 q6 -14 9 -29 Z" fill="${ROSA.skinShade}" ${STROKE}/>
      <ellipse cx="40" cy="128" rx="12" ry="7" fill="#e8e8e8" ${STROKE}/>
      <path d="M52 96 q12 8 20 16 q4 4 -1 8 l-6 -1 q-12 -8 -18 -20 Z" fill="${ROSA.skin}" ${STROKE}/>
      <ellipse cx="70" cy="122" rx="12" ry="7" fill="${ROSA.shoe}" ${STROKE}/>`;
  } else { // jump
    legs = `
      <path d="M44 96 q-14 6 -22 4 q-5 -1 -4 5 l3 4 q14 2 26 -4 Z" fill="${ROSA.skin}" ${STROKE}/>
      <ellipse cx="20" cy="108" rx="12" ry="7" fill="${ROSA.shoe}" ${STROKE}/>
      <path d="M52 96 q6 14 4 26 q-1 5 -6 4 l-4 -3 q-4 -14 -2 -28 Z" fill="${ROSA.skinShade}" ${STROKE}/>
      <ellipse cx="48" cy="128" rx="12" ry="7" fill="#e8e8e8" ${STROKE}/>`;
  }

  const armBack = pose === 'jump'
    ? `<path d="M40 66 q-16 -6 -22 -16 q-3 -5 2 -7 l5 2 q8 10 20 15 Z" fill="${ROSA.skinShade}" ${STROKE}/>`
    : `<path d="M40 66 q-14 6 -20 2 q-5 -2 -2 -7 l5 -1 q10 2 20 -2 Z" fill="${ROSA.skinShade}" ${STROKE}/>`;
  const armFront = pose === 'jump'
    ? `<path d="M58 66 q16 -8 24 -4 q5 2 1 7 l-5 1 q-12 0 -22 4 Z" fill="${ROSA.skin}" ${STROKE}/>`
    : `<path d="M58 66 q14 -4 18 4 q3 5 -3 6 l-4 -1 q-8 -6 -16 -4 Z" fill="${ROSA.skin}" ${STROKE}/>`;

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 140">
  <!-- coleta detrás -->
  <path d="M60 24 q22 4 20 30 q-2 16 -12 22 q6 -18 -2 -34 Z" fill="${ROSA.hair}" ${STROKE}/>
  ${armBack}
  ${legs}
  <!-- torso -->
  <path d="M40 60 q8 -6 16 0 q6 4 4 20 q-1 12 -12 12 q-11 0 -12 -12 q-2 -16 4 -20 Z" fill="${ROSA.skin}" ${STROKE}/>
  <!-- top -->
  <path d="M38 62 q10 -8 20 0 l-2 12 q-8 5 -16 0 Z" fill="${ROSA.top}" ${STROKE}/>
  <!-- short -->
  <path d="M36 88 q12 8 24 0 l2 12 q-14 8 -28 0 Z" fill="${ROSA.bottoms}" ${STROKE}/>
  ${armFront}
  <!-- cabeza -->
  <circle cx="50" cy="34" r="21" fill="${ROSA.skin}" ${STROKE}/>
  <!-- pelo -->
  <path d="M29 34 q-4 -26 22 -28 q24 -1 22 24 q-8 -14 -22 -14 q-16 0 -22 18 Z" fill="${ROSA.hair}" ${STROKE}/>
  <path d="M34 22 q14 -10 30 0" fill="none" stroke="${ROSA.hairHi}" stroke-width="3"/>
  <!-- gafas de sol -->
  <g ${STROKE}>
    <rect x="36" y="30" width="13" height="10" rx="4" fill="${INK}"/>
    <rect x="52" y="30" width="13" height="10" rx="4" fill="${INK}"/>
    <line x1="49" y1="34" x2="52" y2="34"/>
  </g>
  <!-- sonrisa -->
  <path d="M46 46 q5 4 10 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="60" cy="44" r="3" fill="#ff9db0" opacity="0.7"/>
</svg>`;
}

window.ASSETS = {

  /* ----------------------------- OBSTÁCULOS ----------------------------- */

  // Calamar
  calamar: { w: 100, h: 110, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">
  <g ${STROKE}>
    <!-- tentáculos -->
    <path d="M30 62 q-8 22 -14 40 q-2 6 4 6 q6 0 8 -8 l6 -30" fill="#ff8fa3"/>
    <path d="M44 66 q-4 24 -6 40 q-1 6 4 6 q5 0 6 -7 l2 -34" fill="#ff6f88"/>
    <path d="M56 66 q4 24 6 40 q1 6 -4 6 q-5 0 -6 -7 l-2 -34" fill="#ff8fa3"/>
    <path d="M70 62 q8 22 14 40 q2 6 -4 6 q-6 0 -8 -8 l-6 -30" fill="#ff6f88"/>
    <!-- cuerpo -->
    <path d="M50 6 C24 6 18 40 22 62 q4 12 28 12 q24 0 28 -12 C82 40 76 6 50 6 Z" fill="#ff5d7e"/>
    <!-- brillo -->
    <path d="M40 20 q-8 12 -6 26" fill="none" stroke="#ffd6df" stroke-width="5"/>
  </g>
  <!-- ojos -->
  <circle cx="40" cy="46" r="10" fill="#fff" ${STROKE}/>
  <circle cx="60" cy="46" r="10" fill="#fff" ${STROKE}/>
  <circle cx="42" cy="48" r="4.5" fill="${INK}"/>
  <circle cx="62" cy="48" r="4.5" fill="${INK}"/>
</svg>` },

  // Medusa
  medusa: { w: 95, h: 120, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 95 120">
  <g ${STROKE}>
    <!-- tentáculos -->
    <path d="M22 58 q-6 30 -10 52" fill="none" stroke="#c58bff" stroke-width="5"/>
    <path d="M34 62 q-3 34 -4 54" fill="none" stroke="#b06bff" stroke-width="5"/>
    <path d="M47 63 q0 34 0 55" fill="none" stroke="#c58bff" stroke-width="5"/>
    <path d="M60 62 q3 34 4 54" fill="none" stroke="#b06bff" stroke-width="5"/>
    <path d="M72 58 q6 30 10 52" fill="none" stroke="#c58bff" stroke-width="5"/>
    <!-- volantes -->
    <path d="M16 52 q8 12 16 0 q8 12 15 0 q8 12 15 0 q8 12 17 0 v-6 H16 Z" fill="#d9b3ff"/>
    <!-- campana -->
    <path d="M12 50 C12 14 83 14 83 50 q0 6 -8 6 H20 q-8 0 -8 -6 Z" fill="#c78bff" opacity="0.95"/>
    <path d="M12 50 C12 14 83 14 83 50 q0 6 -8 6 H20 q-8 0 -8 -6 Z" fill="none"/>
  </g>
  <ellipse cx="34" cy="34" rx="6" ry="8" fill="#fff" opacity="0.7"/>
  <circle cx="38" cy="42" r="5" fill="${INK}"/>
  <circle cx="57" cy="42" r="5" fill="${INK}"/>
  <path d="M40 50 q8 6 15 0" fill="none" ${STROKE}/>
</svg>` },

  // Sombrilla de playa (obstáculo alto)
  sombrilla: { w: 170, h: 190, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 190">
  <!-- poste -->
  <rect x="81" y="70" width="8" height="112" rx="3" fill="#e9d9b8" ${STROKE}/>
  <!-- base en la arena -->
  <ellipse cx="85" cy="182" rx="26" ry="8" fill="#d9c39a" ${STROKE}/>
  <!-- gajos de la lona -->
  <g ${STROKE}>
    <path d="M85 16 L85 74 L20 74 C22 44 48 20 85 16 Z" fill="#ff5d5d"/>
    <path d="M85 16 L85 74 L150 74 C148 44 122 20 85 16 Z" fill="#ffd23f"/>
    <path d="M85 16 L85 74 L52 74 C55 42 68 22 85 16 Z" fill="#fff5f5"/>
    <path d="M85 16 L85 74 L118 74 C115 42 102 22 85 16 Z" fill="#4dc3ff"/>
  </g>
  <circle cx="85" cy="14" r="7" fill="#ff5d5d" ${STROKE}/>
</svg>` },

  // Colilla de cigarro (obstáculo bajo)
  colilla: { w: 90, h: 46, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 46">
  <!-- humo -->
  <path d="M20 20 q-6 -8 0 -14 q6 -6 0 -12" fill="none" stroke="#cfd8e3" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
  <g ${STROKE} transform="rotate(-8 45 32)">
    <!-- papel -->
    <rect x="14" y="22" width="46" height="16" rx="8" fill="#f6f1e7"/>
    <!-- filtro -->
    <rect x="52" y="22" width="24" height="16" rx="8" fill="#f0a24b"/>
    <path d="M60 22 v16 M68 22 v16" stroke="#d97b1e" stroke-width="2.5"/>
    <!-- ceniza -->
    <rect x="10" y="22" width="10" height="16" rx="6" fill="#3d3d3d"/>
  </g>
  <ellipse cx="45" cy="42" rx="34" ry="4" fill="#000" opacity="0.10"/>
</svg>` },

  /* ------------------------------- AVATAR ------------------------------- */
  /* PROVISIONAL — se reemplazará por el cartoon de Olga a partir de sus fotos */

  rosa_run1: { w: 96, h: 140, svg: rosaCharacter('run1') },
  rosa_run2: { w: 96, h: 140, svg: rosaCharacter('run2') },
  rosa_jump: { w: 96, h: 140, svg: rosaCharacter('jump') },

  /* --------------------------- DECORADOS FONDO -------------------------- */

  // Chiringuito (bar de playa)
  chiringuito: { w: 280, h: 210, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 210">
  <g ${STROKE}>
    <!-- postes -->
    <rect x="34" y="96" width="10" height="104" fill="#b07a43"/>
    <rect x="236" y="96" width="10" height="104" fill="#b07a43"/>
    <!-- barra -->
    <rect x="34" y="150" width="212" height="50" fill="#e7b566"/>
    <rect x="34" y="150" width="212" height="14" fill="#c98f3e"/>
    <!-- tejado de paja -->
    <path d="M18 100 L140 40 L262 100 Z" fill="#e9c884"/>
    <path d="M18 100 L262 100 L246 118 L34 118 Z" fill="#d8ab5b"/>
    <path d="M40 100 q100 -8 200 0" fill="none" stroke="#b98a44" stroke-width="3"/>
    <!-- cartel -->
    <rect x="86" y="120" width="108" height="26" rx="6" fill="#ff5d5d"/>
  </g>
  <text x="140" y="139" font-family="Poppins,Arial" font-size="17" font-weight="800"
        fill="#fff" text-anchor="middle" letter-spacing="1">CHIRINGUITO</text>
  <!-- taburetes -->
  <g ${STROKE}>
    <rect x="70" y="184" width="8" height="20" fill="#8a5a2b"/>
    <circle cx="74" cy="182" r="12" fill="#4dc3ff"/>
    <rect x="200" y="184" width="8" height="20" fill="#8a5a2b"/>
    <circle cx="204" cy="182" r="12" fill="#ffd23f"/>
  </g>
</svg>` },

  // Campo de vóley playa
  voley: { w: 320, h: 190, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190">
  <g ${STROKE}>
    <rect x="30" y="60" width="8" height="118" fill="#c99a5b"/>
    <rect x="282" y="60" width="8" height="118" fill="#c99a5b"/>
    <line x1="38" y1="70" x2="282" y2="70" stroke="${INK}" stroke-width="4"/>
    <line x1="38" y1="128" x2="282" y2="128" stroke="${INK}" stroke-width="4"/>
  </g>
  <!-- malla -->
  <g stroke="#ffffff" stroke-width="2" opacity="0.95">
    ${Array.from({length: 21}, (_, i) => `<line x1="${44 + i*11}" y1="72" x2="${44 + i*11}" y2="126"/>`).join('')}
    ${Array.from({length: 5}, (_, i) => `<line x1="40" y1="${76 + i*11}" x2="280" y2="${76 + i*11}"/>`).join('')}
  </g>
  <!-- balón -->
  <g ${STROKE}>
    <circle cx="160" cy="150" r="20" fill="#fff"/>
    <path d="M143 143 q17 8 34 0 M160 130 q-6 20 0 40 M146 158 q14 -6 28 0" fill="none" stroke="#ff8a3d" stroke-width="3"/>
  </g>
</svg>` },

  // Palmera
  palmera: { w: 170, h: 240, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 240">
  <g ${STROKE}>
    <path d="M78 232 C74 160 80 120 92 92 l14 4 C92 128 90 168 96 232 Z" fill="#b57a3c"/>
    <path d="M84 120 h16 M80 150 h18 M80 180 h18" stroke="#8a5a2b" stroke-width="3"/>
    <g fill="#37b26a">
      <path d="M96 92 C60 70 30 74 12 92 C46 84 76 90 96 100 Z"/>
      <path d="M96 92 C132 68 160 74 176 94 C142 84 112 90 96 100 Z"/>
      <path d="M96 92 C70 54 44 40 22 40 C58 52 84 74 96 100 Z"/>
      <path d="M96 92 C120 52 150 40 168 44 C132 52 108 74 96 100 Z"/>
      <path d="M96 90 C92 52 96 24 108 8 C104 40 106 70 100 98 Z"/>
    </g>
    <circle cx="90" cy="94" r="7" fill="#c98f3e"/>
    <circle cx="104" cy="96" r="6" fill="#c98f3e"/>
  </g>
</svg>` },

  // Avioneta con pancarta (¡petición de mano!) — ancha para que quepa el texto
  avioneta: { w: 560, h: 130, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 130">
  <!-- pancarta -->
  <g ${STROKE}>
    <path d="M150 34 h398 a8 8 0 0 1 8 8 v46 a8 8 0 0 1 -8 8 H150 Z" fill="#ffffff"/>
    <line x1="150" y1="34" x2="150" y2="96"/>
  </g>
  <text x="352" y="74" font-family="Poppins,Arial" font-weight="800" font-size="42"
        fill="#ff2e63" text-anchor="middle" letter-spacing="1">CÁSATE CONMIGO</text>
  <!-- cuerda -->
  <line x1="150" y1="62" x2="120" y2="56" stroke="${INK}" stroke-width="3"/>
  <!-- avioneta -->
  <g ${STROKE}>
    <path d="M52 46 C72 38 96 40 112 52 C117 56 116 63 108 64 L56 66 C38 66 34 52 52 46 Z" fill="#ff5d5d"/>
    <path d="M66 52 l16 -20 l12 2 l-9 22 Z" fill="#ffd23f"/>
    <path d="M40 60 l-16 9 l7 -20 Z" fill="#4dc3ff"/>
    <circle cx="100" cy="56" r="6" fill="#bfe9ff"/>
  </g>
  <circle cx="20" cy="64" r="4" fill="${INK}"/>
</svg>` },

  // Nube
  nube: { w: 170, h: 90, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 90">
  <g fill="#ffffff" ${STROKE}>
    <path d="M30 72 q-24 0 -24 -20 q0 -18 22 -18 q4 -22 30 -22 q22 0 28 18 q26 -4 30 18 q22 0 22 22 q0 24 -26 24 Z"/>
  </g>
</svg>` },

  // Gaviota (detalle)
  gaviota: { w: 60, h: 30, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30">
  <path d="M4 20 q11 -18 26 -2 q15 -16 26 2" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
</svg>` },

  // Franja de edificios pastel al fondo (skyline lejano de la costa)
  costa: { w: 640, h: 220, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220">
  <g ${STROKE}>
    <rect x="10" y="80" width="70" height="140" fill="#ffd9a0"/>
    <rect x="86" y="120" width="54" height="100" fill="#ffb3c1"/>
    <rect x="146" y="60" width="60" height="160" fill="#bfe0ff"/>
    <rect x="212" y="110" width="70" height="110" fill="#ffe27a"/>
    <rect x="288" y="90" width="50" height="130" fill="#c9b3ff"/>
    <rect x="344" y="130" width="64" height="90" fill="#a0e6c0"/>
    <rect x="414" y="70" width="58" height="150" fill="#ffd9a0"/>
    <rect x="478" y="120" width="60" height="100" fill="#bfe0ff"/>
    <rect x="544" y="96" width="70" height="124" fill="#ffb3c1"/>
  </g>
  <g fill="#ffffff" opacity="0.75">
    ${(() => { let r=''; const cols=[[20,90],[96,130],[156,70],[222,120],[298,100],[354,140],[424,80],[488,130],[554,106]];
      cols.forEach(([x,y])=>{ for(let a=0;a<3;a++) for(let b=0;b<3;b++) r+=`<rect x="${x+8+a*18}" y="${y+16+b*26}" width="10" height="14" rx="2"/>`; });
      return r; })()}
  </g>
</svg>` }
};
