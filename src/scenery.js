/* ==========================================================================
   scenery.js — Amplía window.ASSETS con:
   - Panorama LARGO que se repite: skyline (edificios) y seaband (mar con
     crucero, surfero, barco de vela, lancha, gente bañándose y boyas).
   - Obstáculos de playa nuevos (tabla de surf, castillo, pelota, flotador,
     cubo y pala, cangrejo).
   Se ejecuta después de assets.js, así que window.ASSETS ya existe.
   ========================================================================== */
(function () {
  const INK = '#1b2a4a';
  const S = 'stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const A = window.ASSETS;

  /* ============================ OBSTÁCULOS ============================ */

  // Tabla de surf (alta y estrecha)
  A.tabla_surf = { w: 84, h: 172, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 172">
  <ellipse cx="42" cy="167" rx="24" ry="6" fill="#000" opacity="0.12"/>
  <g ${S}>
    <path d="M42 6 C60 42 60 120 42 162 C24 120 24 42 42 6 Z" fill="#19b6a6"/>
    <path d="M42 6 C50 42 50 120 42 162 C34 120 34 42 42 6 Z" fill="#ffffff"/>
    <line x1="42" y1="16" x2="42" y2="154" stroke="#ff6f61" stroke-width="6"/>
    <path d="M42 150 q12 6 9 22 l-9 -7 Z" fill="#ff6f61"/>
  </g>
</svg>` };

  // Castillo de arena
  A.castillo = { w: 140, h: 122, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 122">
  <ellipse cx="70" cy="116" rx="60" ry="6" fill="#000" opacity="0.10"/>
  <g ${S} fill="#e8c890">
    <rect x="18" y="60" width="26" height="52"/>
    <rect x="96" y="60" width="26" height="52"/>
    <rect x="46" y="44" width="48" height="68"/>
    <rect x="40" y="98" width="60" height="14"/>
  </g>
  <g ${S} fill="#d9b571">
    <rect x="18" y="54" width="8" height="8"/><rect x="30" y="54" width="8" height="8"/>
    <rect x="96" y="54" width="8" height="8"/><rect x="108" y="54" width="8" height="8"/>
    <rect x="46" y="38" width="9" height="8"/><rect x="60" y="38" width="9" height="8"/><rect x="76" y="38" width="9" height="8"/>
  </g>
  <rect x="60" y="80" width="20" height="32" rx="9" fill="#b98a50" ${S}/>
  <line x1="70" y1="12" x2="70" y2="40" stroke="#8a5a2b" stroke-width="3"/>
  <path d="M70 14 l22 6 l-22 7 Z" fill="#ff5d5d" ${S}/>
</svg>` };

  // Pelota de playa
  A.pelota = { w: 82, h: 82, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 82 82">
  <ellipse cx="41" cy="78" rx="22" ry="5" fill="#000" opacity="0.12"/>
  <circle cx="41" cy="38" r="34" fill="#ffffff"/>
  <path d="M41 4 A34 34 0 0 1 72 22 L41 38 Z" fill="#ff5d5d"/>
  <path d="M72 22 A34 34 0 0 1 66 62 L41 38 Z" fill="#ffd23f"/>
  <path d="M66 62 A34 34 0 0 1 16 62 L41 38 Z" fill="#4dc3ff"/>
  <path d="M16 62 A34 34 0 0 1 10 22 L41 38 Z" fill="#37b26a"/>
  <path d="M10 22 A34 34 0 0 1 41 4 L41 38 Z" fill="#ff8a3d"/>
  <circle cx="41" cy="38" r="34" fill="none" ${S}/>
  <circle cx="41" cy="38" r="6" fill="#ffffff" ${S}/>
</svg>` };

  // Flotador (rosco)
  A.flotador = { w: 112, h: 96, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 96">
  <ellipse cx="56" cy="90" rx="40" ry="6" fill="#000" opacity="0.12"/>
  <ellipse cx="56" cy="50" rx="50" ry="40" fill="#ff7aa2" ${S}/>
  <g fill="#ffffff" opacity="0.95">
    <path d="M56 10 a50 40 0 0 1 36 15 l-16 11 a30 24 0 0 0 -20 -9 Z"/>
    <path d="M56 90 a50 40 0 0 1 -36 -15 l16 -11 a30 24 0 0 0 20 9 Z"/>
  </g>
  <ellipse cx="56" cy="50" rx="50" ry="40" fill="none" ${S}/>
  <ellipse cx="56" cy="50" rx="20" ry="15" fill="#bfe9ff" ${S}/>
</svg>` };

  // Cubo y pala
  A.cubo = { w: 96, h: 104, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 104">
  <ellipse cx="44" cy="100" rx="30" ry="5" fill="#000" opacity="0.12"/>
  <g ${S}>
    <rect x="70" y="18" width="7" height="72" rx="3" fill="#ffd23f"/>
    <rect x="66" y="12" width="15" height="10" rx="4" fill="#ffd23f"/>
    <path d="M62 84 h24 v8 a12 12 0 0 1 -24 0 Z" fill="#4dc3ff"/>
  </g>
  <g ${S}>
    <path d="M18 50 h44 l-6 46 a6 6 0 0 1 -6 5 H30 a6 6 0 0 1 -6 -5 Z" fill="#ff5d5d"/>
    <rect x="15" y="44" width="50" height="10" rx="4" fill="#ff8080"/>
    <path d="M23 46 q17 -18 34 0" fill="none" stroke="#ffd23f" stroke-width="4"/>
  </g>
</svg>` };

  // Cangrejo (bajo y ancho)
  A.cangrejo = { w: 116, h: 74, svg: `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 74">
  <ellipse cx="58" cy="68" rx="34" ry="5" fill="#000" opacity="0.12"/>
  <path d="M34 44 l-18 6 M36 52 l-18 14 M82 44 l18 6 M80 52 l18 14"
        fill="none" stroke="#e64a30" stroke-width="5" stroke-linecap="round"/>
  <g ${S} fill="#ff5d47">
    <path d="M28 46 q30 -28 60 0 q4 15 -30 15 q-34 0 -30 -15 Z"/>
    <path d="M26 42 q-18 -2 -22 -16 q11 1 17 8 q6 -3 9 4 Z"/>
    <path d="M90 42 q18 -2 22 -16 q-11 1 -17 8 q-6 -3 -9 4 Z"/>
  </g>
  <circle cx="47" cy="30" r="7" fill="#fff" ${S}/><circle cx="69" cy="30" r="7" fill="#fff" ${S}/>
  <circle cx="48" cy="31" r="3.5" fill="${INK}"/><circle cx="70" cy="31" r="3.5" fill="${INK}"/>
</svg>` };

  /* ===================== PANORAMA LARGO (se repite) ===================== */
  const PW = 2600; // ancho del panorama (se repite en bucle -> fondo "infinito")

  // --- Skyline de edificios (base abajo = línea del horizonte) ---
  function skylineSVG() {
    const H = 250, base = H - 2;
    const cols = ['#ffd9a0', '#ffb3c1', '#bfe0ff', '#ffe27a', '#c9b3ff', '#a0e6c0', '#ff9e7a', '#9fd0e8', '#ffc98a'];
    let out = '';
    let x = 24, i = 0;
    while (x < PW - 150) {
      const bw = 66 + (i * 17) % 78;
      const bh = 84 + (i * 41) % 150;
      const col = cols[i % cols.length];
      const y = base - bh;
      out += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${col}" ${S}/>`;
      for (let cx = x + 10; cx < x + bw - 12; cx += 18) {
        for (let cy = y + 14; cy < base - 12; cy += 24) {
          out += `<rect x="${cx}" y="${cy}" width="9" height="13" rx="2" fill="#ffffff" opacity="0.8"/>`;
        }
      }
      // alguna azotea con antena o palmera
      if (i % 4 === 0) out += `<rect x="${x + bw / 2 - 2}" y="${y - 14}" width="4" height="14" fill="${INK}"/>`;
      x += bw + 10 + (i % 3) * 8;
      i++;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${H}">${out}</svg>`;
  }

  // --- Elementos del mar (transparente; base abajo = superficie del agua) ---
  function seabandSVG() {
    const H = 210, wl = H - 6; // waterline
    const g = (x, s) => `<g transform="translate(${x},0)">${s}</g>`;

    const crucero = `
      <g ${S}>
        <path d="M20 ${wl} q10 20 40 20 h250 q30 0 40 -20 l-6 -26 H26 Z" fill="#ffffff"/>
        <rect x="30" y="${wl - 60}" width="300" height="36" rx="6" fill="#eef4fb"/>
        <rect x="60" y="${wl - 96}" width="230" height="38" rx="6" fill="#ffffff"/>
        <rect x="96" y="${wl - 126}" width="150" height="32" rx="6" fill="#ffffff"/>
        <rect x="150" y="${wl - 158}" width="44" height="34" rx="5" fill="#ff5d5d"/>
        <rect x="210" y="${wl - 158}" width="44" height="34" rx="5" fill="#4dc3ff"/>
      </g>
      <g fill="#4dc3ff">
        ${Array.from({ length: 12 }, (_, k) => `<circle cx="${52 + k * 24}" cy="${wl - 40}" r="6"/>`).join('')}
        ${Array.from({ length: 9 }, (_, k) => `<circle cx="${80 + k * 24}" cy="${wl - 78}" r="6"/>`).join('')}
      </g>
      <path d="M96 ${wl - 126} h150 M60 ${wl - 96} h230" stroke="#cfe0f0" stroke-width="3"/>`;

    const surfero = `
      <g ${S}>
        <path d="M0 ${wl} q40 -70 110 -54 q40 10 60 54 Z" fill="#37b7e8"/>
        <path d="M8 ${wl - 10} q40 -52 96 -44" fill="none" stroke="#bff0ff" stroke-width="5"/>
        <ellipse cx="70" cy="${wl - 40}" rx="30" ry="7" fill="#ffd23f"/>
        <line x1="58" y1="${wl - 44}" x2="82" y2="${wl - 44}" stroke="#ff8a3d" stroke-width="3"/>
        <circle cx="70" cy="${wl - 66}" r="8" fill="#ffce9e"/>
        <path d="M70 ${wl - 58} l-8 14 M70 ${wl - 58} l8 14 M64 ${wl - 52} l-14 -4 M76 ${wl - 52} l14 -6"
              stroke="${INK}" stroke-width="4" fill="none"/>
      </g>`;

    const velero = `
      <g ${S}>
        <path d="M4 ${wl} q6 18 30 18 h70 q24 0 30 -18 Z" fill="#ff6f61"/>
        <line x1="70" y1="${wl - 4}" x2="70" y2="${wl - 96}" stroke="#8a5a2b" stroke-width="4"/>
        <path d="M70 ${wl - 92} L70 ${wl - 8} L20 ${wl - 8} Z" fill="#ffffff"/>
        <path d="M74 ${wl - 88} L74 ${wl - 12} L112 ${wl - 12} Z" fill="#ffd23f"/>
      </g>`;

    const lancha = `
      <g ${S}>
        <path d="M4 ${wl} q6 16 26 16 h80 q22 0 30 -16 l-8 -14 H14 Z" fill="#eef4fb"/>
        <path d="M40 ${wl - 14} h40 l-6 -18 h-22 Z" fill="#4dc3ff"/>
        <path d="M120 ${wl - 6} q30 -6 46 -22 q-4 16 -20 26 Z" fill="#bff0ff"/>
      </g>`;

    const gente = `
      <g ${S}>
        <circle cx="20" cy="${wl - 10}" r="9" fill="#ffce9e"/>
        <path d="M6 ${wl - 6} q14 10 28 0" fill="none" stroke="#ffce9e" stroke-width="5"/>
        <circle cx="64" cy="${wl - 6}" r="9" fill="#f0b787"/>
        <path d="M52 ${wl - 2} q12 9 24 0" fill="none" stroke="#f0b787" stroke-width="5"/>
        <circle cx="108" cy="${wl - 12}" r="9" fill="#ffce9e"/>
        <path d="M96 ${wl - 8} q12 9 24 0" fill="none" stroke="#ffce9e" stroke-width="5"/>
      </g>
      <g fill="#eafcff">
        <path d="M12 ${wl - 2} q8 6 16 0 M56 ${wl + 2} q8 6 16 0 M100 ${wl - 4} q8 6 16 0"
              fill="none" stroke="#eafcff" stroke-width="4"/>
      </g>`;

    const boya = `<g ${S}><circle cx="0" cy="${wl - 8}" r="11" fill="#ff5d5d"/><path d="M-11 ${wl - 8} h22" stroke="#fff" stroke-width="4"/><line x1="0" y1="${wl - 19}" x2="0" y2="${wl - 26}"/></g>`;

    // Colocación a lo largo del ancho (bordes vacíos -> costura invisible)
    let out = '';
    out += g(180, crucero);
    out += g(680, boya);
    out += g(820, gente);
    out += g(1120, surfero);
    out += g(1520, velero);
    out += g(1780, boya);
    out += g(1980, lancha);
    out += g(2260, gente);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${H}">${out}</svg>`;
  }

  A.skyline = { w: PW, h: 250, svg: skylineSVG() };
  A.seaband = { w: PW, h: 210, svg: seabandSVG() };
})();
