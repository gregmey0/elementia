// Illustrations SVG d'Élémentia (dessinées à la main, style « dessin animé » à contours épais).
// Chaque fonction renvoie le contenu d'un SVG 100 × 100, fond transparent.
const K = '#3b2b2b';
const S = (w = 2.4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const p = (d, fill, w) => `<path d="${d}" fill="${fill}" ${S(w)}/>`;
const f = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const c = (x, y, r, fill, w) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${S(w)}/>`;
const e = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${S()} ${extra}/>`;
const line = (d, color = K, w = 2.4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (x, y, r = 3.4) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${K}"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.42}" fill="#fff"/>`;
const eyes = (x1, x2, y, r) => eye(x1, y, r) + eye(x2, y, r);
const blush = (x, y, rx = 3.4) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.6}" fill="#ff7a8a" opacity=".45"/>`;
const smile = (x, y, w = 5) => line(`M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}`);
const shadow = (y = 93, rx = 24) => `<ellipse cx="50" cy="${y}" rx="${rx}" ry="3.5" fill="#000" opacity=".15"/>`;
const flame = (x, y, s, fill = '#ff8a3d') => p(`M${x} ${y - 9 * s} C${x + 5 * s} ${y - 3 * s} ${x + 6 * s} ${y + 2 * s} ${x} ${y + 5 * s} C${x - 6 * s} ${y + 2 * s} ${x - 5 * s} ${y - 3 * s} ${x} ${y - 9 * s}Z`, fill, 1.8);
const leaf = (x, y, a, s = 1, fill = '#6cc04a') => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${p('M0 0 C4 -6 12 -6 16 0 C12 6 4 6 0 0Z', fill, 1.8)}${line('M1 0 L13 0', '#3e8e3a', 1.2)}</g>`;
const drop = (x, y, s = 1, fill = '#7fd3f5') => p(`M${x} ${y - 6 * s} C${x + 4 * s} ${y} ${x + 4 * s} ${y + 4 * s} ${x} ${y + 4 * s} C${x - 4 * s} ${y + 4 * s} ${x - 4 * s} ${y} ${x} ${y - 6 * s}Z`, fill, 1.6);
const sparkle = (x, y, s = 1, fill = '#fff') => f(`M${x} ${y - 6 * s} L${x + 1.6 * s} ${y - 1.6 * s} L${x + 6 * s} ${y} L${x + 1.6 * s} ${y + 1.6 * s} L${x} ${y + 6 * s} L${x - 1.6 * s} ${y + 1.6 * s} L${x - 6 * s} ${y} L${x - 1.6 * s} ${y - 1.6 * s}Z`, fill);

const ART = {
  // ---------------- FEU ----------------
  braisillon: () => shadow(93, 20)
    + line('M30 66 L20 58') + line('M70 66 L80 58')
    + p('M50 12 C60 28 74 40 73 62 C72 80 62 90 50 90 C38 90 28 80 27 62 C26 46 37 38 41 24 C45 34 47 28 50 12Z', '#ff8a3d')
    + f('M50 44 C56 52 62 58 61 70 C60 80 55 85 50 85 C45 85 40 80 39 70 C38 60 45 54 50 44Z', '#ffd166')
    + eyes(43, 57, 61, 3.6) + blush(38, 69) + blush(62, 69) + smile(50, 70, 4),

  'brasier-loup': () => shadow(94, 26)
    + p('M18 72 L12 42 L27 52 L28 22 L41 40 L50 12 L59 40 L72 22 L73 52 L88 42 L82 72Z', '#ffb347')
    + p('M28 46 L34 22 L44 40 L56 40 L66 22 L72 46 C76 64 66 84 50 86 C34 84 24 64 28 46Z', '#e8603c')
    + f('M35 30 L41 40 L37 42Z', '#ffd166') + f('M65 30 L59 40 L63 42Z', '#ffd166')
    + e(50, 69, 13, 10, '#ffe2c4') + `<ellipse cx="50" cy="63" rx="4" ry="3" fill="${K}"/>`
    + line('M36 47 L45 50') + line('M64 47 L55 50') + eyes(41, 59, 54, 3.4)
    + line('M44 73 Q50 77 56 73') + f('M46 74 L47.5 78 L49 74.6Z', '#fff') + f('M54 74 L52.5 78 L51 74.6Z', '#fff'),

  'renard-ardent': () => shadow(94, 28)
    + p('M62 80 C84 78 92 58 84 38 C80 52 72 58 62 62Z', '#ff8a3d')
    + p('M80 44 C78 32 84 26 82 12 C92 20 96 34 88 46Z', '#ffd166')
    + e(50, 76, 20, 15, '#ff8a3d') + e(50, 79, 10, 9, '#fff3e0')
    + p('M28 40 L30 14 L44 30 L56 30 L70 14 L72 40 C72 56 62 66 50 66 C38 66 28 56 28 40Z', '#ff8a3d')
    + f('M33 21 L41 31 L34 34Z', '#5a3a2a') + f('M67 21 L59 31 L66 34Z', '#5a3a2a')
    + e(50, 55, 14, 9, '#fff3e0') + eyes(42, 58, 43, 3.4) + `<circle cx="50" cy="52" r="2.6" fill="${K}"/>` + smile(50, 56, 3),

  'coq-flamboyant': () => shadow(94, 24)
    + line('M48 82 L46 92', '#d9952b', 3) + line('M60 82 L62 92', '#d9952b', 3)
    + p('M34 66 C14 58 10 38 20 24 C22 38 28 44 36 48 C30 34 34 22 44 16 C42 32 44 44 50 52Z', '#ff5a3c')
    + f('M36 58 C24 52 22 42 26 34 C28 44 34 48 40 52Z', '#ffd166')
    + e(54, 66, 22, 20, '#ff9f43') + p('M46 64 C52 54 66 56 68 66 C62 74 52 74 46 64Z', '#ff7b29')
    + c(64, 38, 12, '#ff9f43')
    + p('M56 28 C55 19 61 17 63 23 C64 14 71 14 70 22 C74 17 79 22 74 29Z', '#e63946')
    + p('M75 37 L85 40 L75 43Z', '#ffd166') + p('M71 46 C74 52 70 55 68 48Z', '#e63946') + eye(66, 36, 3),

  'tigre-de-braise': () => shadow(94, 26)
    + p('M38 28 C39 18 45 15 45 6 C51 12 55 8 56 2 C63 10 64 20 62 28Z', '#ff5a3c')
    + c(29, 33, 9, '#ff8a3d') + c(71, 33, 9, '#ff8a3d') + f('M29 33 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0', '#ffd6b0') + f('M71 33 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0', '#ffd6b0')
    + e(50, 58, 28, 26, '#ff8a3d')
    + line('M50 33 L50 42 M38 36 L42 44 M62 36 L58 44 M23 54 L32 56 M77 54 L68 56 M25 64 L33 64 M75 64 L67 64', K, 3)
    + e(50, 70, 14, 10, '#fff3e0') + f('M46 64 L54 64 L50 68Z', K)
    + line('M34 47 L44 50') + line('M66 47 L56 50') + eyes(40, 60, 55, 3.6)
    + line('M43 72 Q46.5 76 50 72 Q53.5 76 57 72'),

  'lutin-cendre': () => shadow(93, 20)
    + e(40, 87, 7, 4, '#55555f') + e(60, 87, 7, 4, '#55555f')
    + p('M50 18 C55 26 61 29 59 39 L41 39 C39 30 45 26 50 18Z', '#ff8a3d')
    + e(50, 63, 24, 24, '#6b6b78')
    + line('M33 55 L39 61 L35 67 M65 53 L59 59 L65 65 M47 82 L51 76 L55 82', '#ffb347', 2.2)
    + `<circle cx="42" cy="59" r="3.8" fill="#ffd166"/><circle cx="58" cy="59" r="3.8" fill="#ffd166"/><circle cx="42" cy="59" r="1.5" fill="${K}"/><circle cx="58" cy="59" r="1.5" fill="${K}"/>`
    + line('M42 69 Q50 75 58 69'),

  'salamandre-cracheuse': () => shadow(92, 32)
    + p('M30 77 L28 86 L35 86 L37 78Z', '#ff8a3d') + p('M54 78 L54 87 L61 87 L61 77Z', '#ff8a3d')
    + p('M20 74 C8 70 8 56 18 56 C15 62 19 66 27 66Z', '#ff8a3d')
    + p('M18 67 C26 57 46 55 60 59 C70 61 74 71 66 77 C52 83 30 81 18 74Z', '#ff8a3d')
    + `<circle cx="36" cy="66" r="2.4" fill="#ffd166"/><circle cx="48" cy="63" r="2.4" fill="#ffd166"/><circle cx="28" cy="70" r="2" fill="#ffd166"/>`
    + e(67, 58, 13, 11, '#ff8a3d') + eye(69, 54, 3) + line('M74 62 Q78 63 80 60')
    + p('M86 44 C94 44 97 54 89 59 C83 62 78 56 80 51 C77 48 81 42 86 44Z', '#ffd166') + `<circle cx="88" cy="52" r="3" fill="#ff5a3c"/>`
    + `<circle cx="81" cy="62" r="1.6" fill="#ffb347"/><circle cx="84" cy="66" r="1.2" fill="#ffb347"/>`,

  'mage-des-cendres': () => shadow(94, 22)
    + p('M30 93 L36 58 C40 50 60 50 64 58 L70 93Z', '#8e2c2c') + line('M50 62 L50 92', '#ffd166', 2)
    + c(50, 50, 11, '#ffd9b8') + eyes(45, 55, 48, 2.4)
    + p('M39 55 C39 71 45 80 50 85 C55 80 61 71 61 55 C57 59 43 59 39 55Z', '#e6e6e6')
    + e(50, 40, 22, 5, '#5a1e3c') + p('M37 39 L53 5 L63 39Z', '#5a1e3c')
    + f('M51 21 l1.6 3.2 3.4 .5 -2.5 2.4 .6 3.4 -3.1 -1.6 -3.1 1.6 .6 -3.4 -2.5 -2.4 3.4 -.5z', '#ffd166')
    + c(73, 68, 5, '#ffd9b8') + p('M73 62 C66 54 70 47 74 40 C76 48 83 51 79 60Z', '#ff8a3d') + f('M74 60 C71 56 73 52 75 49 C76 53 78 55 76 59Z', '#ffd166'),

  'phenix-cendre': () => shadow(95, 18)
    + p('M44 58 C30 42 14 42 6 30 C12 54 24 66 42 68Z', '#ff5a3c') + p('M56 58 C70 42 86 42 94 30 C88 54 76 66 58 68Z', '#ff5a3c')
    + f('M40 62 C30 54 20 52 14 44 C20 58 28 64 38 66Z', '#ffd166') + f('M60 62 C70 54 80 52 86 44 C80 58 72 64 62 66Z', '#ffd166')
    + p('M42 74 C36 86 40 94 50 96 C60 94 64 86 58 74Z', '#ffd166')
    + e(50, 63, 12, 16, '#ff8a3d') + c(50, 41, 10, '#ff8a3d')
    + p('M46 32 C42 22 46 16 48 11 C50 17 54 17 54 11 C58 18 58 26 54 32Z', '#ffd166')
    + p('M46 44 L54 44 L50 50Z', '#ffd166') + eyes(45, 55, 39, 2.6),

  'boule-de-feu': () => p('M8 93 C20 70 40 52 60 40 L72 64 C52 70 30 82 8 93Z', '#ffb347')
    + f('M20 86 C30 74 44 64 58 56 L62 64 C46 70 34 78 20 86Z', '#ffd166')
    + c(66, 40, 22, '#ff5a3c') + `<circle cx="70" cy="36" r="13" fill="#ffd166"/><circle cx="74" cy="31" r="5" fill="#fff6d0"/>`,

  'course-enflammee': () => p('M38 40 C24 40 16 50 6 46 C14 56 22 58 36 56 C24 62 18 70 8 70 C20 80 30 76 40 72Z', '#ffb347')
    + f('M38 46 C28 48 22 52 16 52 C22 56 28 56 36 54Z', '#ffd166')
    + p('M40 26 L60 26 L60 60 L80 64 C88 66 88 80 80 80 L38 80Z', '#c0392b')
    + line('M36 84 L84 84', K, 4) + line('M44 36 L56 36 M44 44 L56 44', '#ffd166', 2)
    + p('M62 30 C70 22 80 22 86 26 C78 28 72 32 64 38Z', '#fff3e0'),

  'pluie-de-braises': () => p('M22 46 C14 46 12 34 22 32 C22 20 38 18 42 26 C46 16 64 16 66 28 C76 26 84 34 78 44 C82 48 78 54 72 52 L28 52 C22 52 20 48 22 46Z', '#7a6f73')
    + eyes(42, 58, 38, 2.6) + line('M44 46 Q50 43 56 46')
    + flame(28, 68, 1) + flame(50, 76, 1.1) + flame(72, 66, 1) + flame(38, 90, 0.8, '#ffb347') + flame(62, 92, 0.8, '#ffb347'),

  // ---------------- PLANTE ----------------
  'gland-tetu': () => shadow(94, 18)
    + p('M30 46 C30 70 40 86 50 91 C60 86 70 70 70 46Z', '#c98b4b')
    + p('M26 49 C24 34 36 23 50 23 C64 23 76 34 74 49Z', '#8a5a2b')
    + line('M34 34 L40 45 M44 27 L47 44 M56 27 L53 44 M66 34 L60 45', '#6b4420', 1.6)
    + line('M50 23 C50 17 54 13 58 13') + p('M58 15 C66 7 76 9 78 15 C70 19 64 19 58 15Z', '#6cc04a', 1.8)
    + line('M37 54 L46 57') + line('M63 54 L54 57') + eyes(43, 57, 62, 3.2) + line('M45 73 L55 73') + blush(38, 68) + blush(62, 68),

  'chene-sentinelle': () => shadow(95, 26)
    + p('M33 94 C37 90 39 84 40 76 L42 58 L58 58 L60 76 C61 84 63 90 67 94Z', '#a0703e')
    + p('M22 52 C10 46 14 28 28 28 C30 14 48 10 54 20 C64 10 82 18 78 32 C90 36 88 54 76 56 C70 64 30 64 22 52Z', '#4caf50')
    + `<circle cx="34" cy="38" r="5" fill="#7cd36b"/><circle cx="58" cy="28" r="6" fill="#7cd36b"/><circle cx="72" cy="44" r="4" fill="#7cd36b"/>`
    + c(30, 54, 3.4, '#c98b4b', 1.6) + c(70, 56, 3.4, '#c98b4b', 1.6)
    + eyes(45, 55, 72, 2.6) + smile(50, 80, 3),

  'herisson-ronce': () => shadow(93, 30)
    + e(44, 86, 5, 3, '#c99a6b') + e(66, 86, 5, 3, '#c99a6b')
    + p('M18 72 L13 56 L24 59 L21 41 L34 49 L37 30 L46 45 L54 28 L58 45 L70 34 L68 50 L80 46 L74 60 L84 64 L72 72Z', '#3e8e3a')
    + `<circle cx="40" cy="44" r="2.6" fill="#e63946"/><circle cx="62" cy="42" r="2.6" fill="#e63946"/><circle cx="28" cy="58" r="2.6" fill="#e63946"/>`
    + p('M30 72 C30 59 46 55 60 57 C72 59 82 64 87 70 C83 78 70 84 56 84 C42 84 30 80 30 72Z', '#e0b98a')
    + `<circle cx="87" cy="70" r="3" fill="${K}"/>` + eye(69, 66, 3) + blush(70, 75) + smile(78, 75, 2.4),

  'champignon-soigneur': () => shadow(94, 18)
    + p('M38 60 C36 76 38 88 50 91 C62 88 64 76 62 60Z', '#fff3e0')
    + p('M14 60 C14 34 32 20 50 20 C68 20 86 34 86 60 C70 65 30 65 14 60Z', '#e63946')
    + `<circle cx="34" cy="40" r="5" fill="#fff"/><circle cx="56" cy="31" r="6" fill="#fff"/><circle cx="72" cy="46" r="4" fill="#fff"/><circle cx="46" cy="51" r="3.4" fill="#fff"/>`
    + eyes(45, 55, 72, 2.8) + smile(50, 79, 3) + blush(41, 78, 2.6) + blush(59, 78, 2.6)
    + line('M80 74 h8 M84 70 v8', '#2ecc71', 3.4) + f('M14 78 c0-3 4-4 5-1 c1-3 5-2 5 1 c0 3-5 6-5 6 s-5-3-5-6z', '#ff6b81'),

  'grand-sylvain': () => shadow(96, 30)
    + p('M34 62 C24 58 16 50 12 38 C20 42 26 48 34 52Z', '#8b5e34') + p('M66 62 C76 58 84 50 88 38 C80 42 74 48 66 52Z', '#8b5e34')
    + p('M28 96 L34 50 L66 50 L72 96Z', '#8b5e34')
    + p('M18 46 C6 36 14 14 32 16 C38 4 62 4 68 16 C86 14 94 36 82 46 C70 54 30 54 18 46Z', '#2e7d32')
    + `<circle cx="30" cy="28" r="6" fill="#4caf50"/><circle cx="52" cy="16" r="7" fill="#4caf50"/><circle cx="74" cy="30" r="5" fill="#4caf50"/>`
    + line('M36 62 L46 65') + line('M64 62 L54 65') + eyes(42, 58, 70, 3.2)
    + p('M40 76 C42 88 58 88 60 76 C54 80 46 80 40 76Z', '#6cc04a', 1.8),

  engrais: () => shadow(94, 24)
    + p('M28 40 C24 60 24 80 30 91 L70 91 C76 80 76 60 72 40Z', '#c8a06a')
    + p('M30 40 C36 34 64 34 70 40 L66 47 L34 47Z', '#a57d47')
    + line('M50 35 L50 20', '#3e8e3a', 2.6)
    + p('M50 22 C42 14 34 18 34 18 C38 26 46 26 50 22Z', '#6cc04a', 1.8) + p('M50 20 C58 10 68 14 68 14 C64 22 56 24 50 20Z', '#6cc04a', 1.8)
    + c(50, 67, 11, '#fff3e0') + line('M44 67 h12 M50 61 v12', '#2ecc71', 3.4),

  'pissenlit-voyageur': () => {
    let rays = '';
    for (let a = 0; a < 360; a += 20) {
      const r = (a * Math.PI) / 180;
      rays += `<line x1="${50 + 6 * Math.cos(r)}" y1="${42 + 6 * Math.sin(r)}" x2="${(50 + 21 * Math.cos(r)).toFixed(1)}" y2="${(42 + 21 * Math.sin(r)).toFixed(1)}"/>`;
    }
    const seed = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${line('M0 0 L0 8', '#9e9e9e', 1.2)}<circle cx="0" cy="0" r="3" fill="#fff" stroke="#bdbdbd" stroke-width="1"/></g>`;
    return line('M50 93 C50 80 48 72 50 63', '#3e8e3a', 3)
      + leaf(50, 88, 200, 1.1) + leaf(50, 88, -20, 1.1)
      + c(50, 42, 22, '#fbfbf6') + `<g stroke="#d4d4c8" stroke-width="1.2">${rays}</g>`
      + eyes(43, 57, 43, 3) + smile(50, 49, 3.4) + blush(39, 50, 2.6) + blush(61, 50, 2.6)
      + seed(82, 18, 20) + seed(88, 32, 40) + seed(14, 20, -30);
  },

  'abeille-butineuse': () => shadow(92, 22)
    + `<ellipse cx="42" cy="34" rx="10" ry="15" fill="#e8f6ff" opacity=".9" ${S(1.8)} transform="rotate(-25 42 34)"/>`
    + `<ellipse cx="58" cy="32" rx="9" ry="14" fill="#e8f6ff" opacity=".9" ${S(1.8)} transform="rotate(20 58 32)"/>`
    + p('M26 60 L16 62 L26 65Z', K)
    + `<ellipse cx="50" cy="60" rx="24" ry="20" fill="#ffd166"/>`
    + `<rect x="37" y="43" width="7" height="34" rx="3" fill="${K}"/><rect x="53" y="41" width="7" height="38" rx="3" fill="${K}"/>`
    + `<ellipse cx="50" cy="60" rx="24" ry="20" fill="none" ${S()}/>`
    + c(76, 55, 11, '#ffd166') + eye(79, 53, 2.6) + smile(79, 59, 2.2)
    + line('M78 45 C80 37 84 35 86 32 M72 45 C72 37 70 33 68 30') + `<circle cx="86" cy="31" r="2" fill="${K}"/><circle cx="68" cy="29" r="2" fill="${K}"/>`,

  'lapin-des-pres': () => shadow(94, 22)
    + e(41, 26, 7, 18, '#f2e6da') + e(59, 26, 7, 18, '#f2e6da')
    + `<ellipse cx="41" cy="28" rx="3.4" ry="12" fill="#ffb3c1"/><ellipse cx="59" cy="28" rx="3.4" ry="12" fill="#ffb3c1"/>`
    + e(50, 78, 20, 15, '#f2e6da') + c(50, 52, 18, '#f2e6da')
    + eyes(43, 57, 50, 3.2) + f('M48 56 L52 56 L50 58.5Z', '#ff7a8a') + line('M50 58.5 Q47 62 45 60 M50 58.5 Q53 62 55 60', K, 1.6)
    + blush(39, 58) + blush(61, 58)
    + line('M70 86 L68 74', '#3e8e3a', 2) + c(66, 70, 3.6, '#6cc04a', 1.4) + c(72, 70, 3.6, '#6cc04a', 1.4) + c(69, 65, 3.6, '#6cc04a', 1.4),

  'cerf-sylvestre': () => shadow(95, 20)
    + line('M38 30 L30 13 M33 21 L23 17 M62 30 L70 13 M67 21 L77 17', '#8b5e34', 4)
    + leaf(30, 13, -110, 0.7) + leaf(23, 17, 170, 0.7) + leaf(70, 13, -70, 0.7) + leaf(77, 17, 10, 0.7)
    + p('M40 72 L38 94 L62 94 L60 72Z', '#c48a52')
    + `<ellipse cx="29" cy="40" rx="9" ry="5" fill="#c48a52" ${S()} transform="rotate(-20 29 40)"/><ellipse cx="71" cy="40" rx="9" ry="5" fill="#c48a52" ${S()} transform="rotate(20 71 40)"/>`
    + p('M34 34 C34 26 66 26 66 34 C68 50 60 70 50 77 C40 70 32 50 34 34Z', '#c48a52')
    + e(50, 68, 9, 7, '#f2e0c9') + `<ellipse cx="50" cy="64" rx="3.4" ry="2.4" fill="${K}"/>`
    + eyes(42, 58, 46, 3.2) + `<circle cx="46" cy="34" r="1.6" fill="#fff"/><circle cx="54" cy="36" r="1.4" fill="#fff"/>`,

  semis: () => {
    const sprout = (x, y, s) => line(`M${x} ${y} L${x} ${y - 14 * s}`, '#3e8e3a', 2.6) + leaf(x, y - 12 * s, -150, s) + leaf(x, y - 14 * s, -30, s);
    return p('M6 80 C20 66 80 66 94 80 L94 94 L6 94Z', '#8b5e34')
      + `<circle cx="24" cy="84" r="1.8" fill="#6b4420"/><circle cx="58" cy="86" r="1.8" fill="#6b4420"/><circle cx="76" cy="82" r="1.8" fill="#6b4420"/>`
      + sprout(28, 74, 1) + sprout(50, 70, 1.4) + sprout(72, 74, 1)
      + sparkle(18, 40, 0.8, '#ffd166') + sparkle(84, 36, 0.8, '#ffd166');
  },

  'appel-de-la-foret': () => leaf(66, 30, -40, 1.3) + leaf(74, 44, 0, 1.2) + leaf(62, 18, -80, 1) + leaf(80, 26, -20, 1)
    + p('M16 66 C28 64 46 56 58 40 L72 52 C58 64 42 74 20 76Z', '#c98b4b')
    + `<ellipse cx="66" cy="45" rx="8" ry="13" fill="#e0b070" ${S()} transform="rotate(40 66 45)"/>`
    + `<ellipse cx="66" cy="45" rx="4" ry="8" fill="#8a5a2b" transform="rotate(40 66 45)"/>`
    + line('M30 66 L34 72 M42 60 L46 66', '#8a5a2b', 2) + c(16, 71, 4, '#8a5a2b'),

  pousse: () => shadow(92, 16)
    + line('M50 70 L50 48', '#3e8e3a', 3) + leaf(50, 50, -160, 1.4) + leaf(50, 46, -20, 1.4)
    + c(50, 76, 14, '#a5d86b') + eyes(45, 55, 75, 2.6) + smile(50, 80, 2.6) + blush(41, 80, 2.4) + blush(59, 80, 2.4),

  haie: () => shadow(94, 34)
    + p('M12 90 C8 72 18 60 28 64 C28 48 46 44 52 56 C58 42 78 46 76 62 C88 60 94 76 88 90Z', '#3e8e3a')
    + `<circle cx="30" cy="74" r="2.6" fill="#e63946"/><circle cx="58" cy="66" r="2.6" fill="#e63946"/><circle cx="74" cy="80" r="2.6" fill="#e63946"/>`
    + line('M22 82 L30 86 M44 70 L50 76 M66 74 L72 70', '#2e6b2a', 2),

  // ---------------- EAU ----------------
  'tetard-bulle': () => `<circle cx="50" cy="50" r="34" fill="#bfe9ff" fill-opacity=".55" ${S()}/>`
    + line('M30 33 Q36 23 46 21', '#fff', 4)
    + p('M57 57 C69 59 75 51 80 57 C76 64 70 70 57 64Z', '#3b7dd8')
    + e(47, 58, 13, 11, '#3b7dd8') + eyes(43, 52, 55, 2.6) + smile(47, 62, 2.6),

  'crapaud-geyser': () => shadow(93, 30)
    + p('M44 30 C40 18 44 10 50 3 C56 10 60 18 56 30Z', '#7fd3f5') + drop(38, 12, 0.7) + drop(63, 10, 0.7)
    + c(36, 44, 9, '#4caf8a') + c(64, 44, 9, '#4caf8a')
    + e(50, 66, 30, 22, '#4caf8a') + f('M30 52 C40 48 60 48 70 52 C64 46 36 46 30 52Z', '#4caf8a')
    + eye(36, 44, 3.6) + eye(64, 44, 3.6)
    + `<ellipse cx="50" cy="77" rx="16" ry="8" fill="#c8f0d8"/>` + line('M32 64 Q50 74 68 64') + blush(30, 66) + blush(70, 66),

  'meduse-gardienne': () => line('M36 60 C32 70 40 76 36 88 M46 62 C42 72 50 78 46 92 M56 62 C52 72 60 78 56 92 M66 60 C62 70 70 76 66 86', '#9c7be0', 3)
    + p('M22 60 C20 34 34 20 50 20 C66 20 80 34 78 60 C70 64 62 58 56 62 C50 66 44 58 38 62 C32 64 28 60 22 60Z', '#c7a3f5')
    + line('M32 34 Q38 26 46 25', '#fff', 3) + eyes(42, 58, 44, 3.2) + smile(50, 50, 3) + blush(36, 50) + blush(64, 50),

  'tortue-recif': () => shadow(92, 34)
    + e(30, 78, 8, 6, '#7cc26b') + e(68, 78, 8, 6, '#7cc26b') + c(81, 63, 10, '#7cc26b') + eye(83, 60, 2.6) + smile(82, 66, 2.2)
    + line('M44 34 C44 26 40 22 40 15 M44 26 C46 22 50 22 50 17 M58 36 C60 28 64 26 64 19', '#ff7f6e', 4)
    + p('M17 72 C17 44 33 34 49 34 C65 34 77 44 77 72Z', '#2f9e8f')
    + p('M38 52 L48 46 L58 52 L58 63 L48 69 L38 63Z', '#46c4b0', 1.8)
    + p('M22 60 L30 54 L36 58 L36 68 L24 70Z', '#46c4b0', 1.6) + p('M60 58 L66 54 L74 60 L72 70 L60 68Z', '#46c4b0', 1.6)
    + line('M14 72 L80 72', K, 3),

  'baleine-gardienne': () => line('M44 30 C44 20 40 14 34 11 M44 30 C46 20 52 16 58 13', '#7fd3f5', 3.4) + drop(34, 12, 0.7) + drop(58, 14, 0.7)
    + p('M80 56 C86 50 90 40 96 36 C96 46 92 52 88 56 C92 58 96 64 96 72 C90 68 86 62 80 62Z', '#4f7fd9')
    + p('M8 56 C8 36 34 28 56 32 C74 36 86 48 86 60 C86 74 70 82 48 82 C26 82 8 72 8 56Z', '#4f7fd9')
    + f('M12 64 C24 78 50 82 72 74 C56 82 30 82 12 64Z', '#cde3ff')
    + eye(30, 54, 3) + line('M12 64 Q24 70 38 66') + blush(36, 60, 3),

  'bulle-protectrice': () => `<circle cx="50" cy="52" r="34" fill="#bfe9ff" fill-opacity=".55" ${S()}/>`
    + line('M28 36 Q34 26 44 23', '#fff', 4)
    + p('M50 32 L68 38 C68 58 60 68 50 74 C40 68 32 58 32 38Z', '#7fd3f5') + p('M50 40 L60 44 C60 56 56 62 50 66Z', '#4fb3e8', 0)
    + c(86, 20, 5, '#e6f7ff', 1.6) + c(14, 84, 4, '#e6f7ff', 1.6) + c(88, 80, 3, '#e6f7ff', 1.4),

  'source-fraiche': () => p('M44 66 C40 50 46 34 50 23 C54 34 60 50 56 66Z', '#7fd3f5')
    + line('M50 64 C48 42 30 36 22 54 M50 64 C52 42 70 36 78 54', '#4fb3e8', 5)
    + drop(22, 62, 0.9) + drop(78, 62, 0.9) + drop(36, 34, 0.6) + drop(64, 32, 0.6)
    + p('M16 90 C16 76 28 66 38 70 C42 60 58 60 62 70 C72 66 84 74 84 90Z', '#9e9e9e')
    + line('M30 80 L36 84 M60 78 L66 82', '#7a7a7a', 2),

  'loutre-farceuse': () => shadow(94, 26)
    + p('M70 78 C84 78 92 72 94 64 C86 68 78 68 70 68Z', '#8b5e34')
    + e(52, 74, 22, 16, '#a06b3f') + e(52, 78, 13, 10, '#e8cfae')
    + c(36, 32, 4, '#a06b3f') + c(64, 32, 4, '#a06b3f') + c(50, 46, 17, '#a06b3f')
    + e(50, 54, 9, 6, '#e8cfae') + `<ellipse cx="50" cy="51" rx="3" ry="2.2" fill="${K}"/>`
    + line('M38 54 L30 52 M38 57 L30 58 M62 54 L70 52 M62 57 L70 58', K, 1.2)
    + eye(43, 44, 3) + line('M54 44 Q58 41 62 44') + smile(50, 57, 3) + c(50, 66, 4.4, '#bdbdbd', 1.6),

  'crabe-pince-glace': () => shadow(92, 30)
    + line('M28 66 L16 74 M30 72 L20 82 M72 66 L84 74 M70 72 L80 82', K, 3)
    + line('M30 56 L22 46 M70 56 L78 46', K, 3)
    + p('M22 47 C10 45 8 31 16 26 L22 34 L26 28 C32 32 30 45 22 47Z', '#a8e6ff') + p('M78 47 C90 45 92 31 84 26 L78 34 L74 28 C68 32 70 45 78 47Z', '#a8e6ff')
    + sparkle(10, 20, 0.8) + sparkle(90, 20, 0.8)
    + e(50, 63, 26, 16, '#ff7f6e')
    + line('M42 50 L40 40 M58 50 L60 40') + c(40, 37, 5, '#fff') + c(60, 37, 5, '#fff') + eye(40, 37, 2.6) + eye(60, 37, 2.6)
    + smile(50, 66, 4) + blush(36, 66) + blush(64, 66),

  'raie-volante': () => line('M50 70 C53 80 47 88 52 96', K, 2.6)
    + p('M50 28 C60 40 80 44 94 54 C80 60 62 62 54 70 L46 70 C38 62 20 60 6 54 C20 44 40 40 50 28Z', '#3e6fb0')
    + f('M50 34 C56 42 66 46 74 50 C64 52 56 56 50 62 C44 56 36 52 26 50 C34 46 44 42 50 34Z', '#5a8fd0')
    + eyes(43, 57, 47, 2.8) + smile(50, 53, 3) + `<circle cx="30" cy="54" r="1.6" fill="#cde3ff"/><circle cx="70" cy="54" r="1.6" fill="#cde3ff"/>`,

  'pieuvre-encreuse': () => line('M34 64 C26 74 30 84 22 88 M42 68 C40 80 44 86 38 92 M58 68 C60 80 56 86 62 92 M66 64 C74 74 70 84 78 88', K, 10)
    + line('M34 64 C26 74 30 84 22 88 M42 68 C40 80 44 86 38 92 M58 68 C60 80 56 86 62 92 M66 64 C74 74 70 84 78 88', '#9575cd', 6)
    + p('M26 52 C24 30 36 16 50 16 C64 16 76 30 74 52 C72 67 28 67 26 52Z', '#9575cd')
    + eyes(42, 58, 46, 3.4) + smile(50, 53, 3) + blush(36, 54) + blush(64, 54)
    + `<circle cx="84" cy="28" r="8" fill="#2b2b3a"/><circle cx="91" cy="19" r="5" fill="#2b2b3a"/><circle cx="76" cy="18" r="4" fill="#2b2b3a"/>`,

  'souffle-glace': () => {
    let spokes = '';
    for (let a = 0; a < 360; a += 60) {
      const r = (a * Math.PI) / 180, x = 64 + 22 * Math.cos(r), y = 60 + 22 * Math.sin(r);
      const bx = 64 + 13 * Math.cos(r), by = 60 + 13 * Math.sin(r);
      const l = (a + 40) * Math.PI / 180, rr = (a - 40) * Math.PI / 180;
      spokes += `M64 60 L${x.toFixed(1)} ${y.toFixed(1)} M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + 7 * Math.cos(l)).toFixed(1)} ${(by + 7 * Math.sin(l)).toFixed(1)} M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + 7 * Math.cos(rr)).toFixed(1)} ${(by + 7 * Math.sin(rr)).toFixed(1)} `;
    }
    return line('M8 34 C28 30 38 38 54 34 C64 32 66 22 58 20 M8 50 C22 47 30 52 40 50', '#7fd3f5', 4)
      + line(spokes, K, 5.6) + line(spokes, '#e6f7ff', 3) + `<circle cx="64" cy="60" r="4" fill="#e6f7ff" ${S(1.8)}/>`;
  },

  'vague-scelerate': () => p('M6 92 C6 60 24 30 56 26 C80 24 94 40 88 56 C84 66 72 66 70 58 C68 50 76 48 78 52 C78 42 66 36 56 40 C40 46 34 66 40 92Z', '#3b8fd9')
    + f('M56 28 C78 26 90 38 88 52 C84 44 76 38 66 36 C62 33 58 31 56 28Z', '#e6f7ff')
    + line('M16 80 C20 70 26 62 32 56', '#7fd3f5', 3) + eyes(24, 34, 64, 2.8) + line('M22 74 Q28 70 34 74')
    + drop(90, 72, 0.8) + drop(80, 82, 0.6) + drop(60, 14, 0.7),

  // ---------------- NEUTRE ----------------
  'ecureuil-messager': () => shadow(94, 24)
    + p('M62 82 C90 80 96 50 84 30 C76 20 62 26 68 38 C76 50 70 62 58 66Z', '#c46a2b')
    + e(46, 74, 16, 14, '#d9823b') + e(46, 77, 9, 9, '#f6d7b0')
    + p('M34 36 L33 24 L41 32Z', '#d9823b') + p('M50 32 L55 22 L57 34Z', '#d9823b')
    + c(45, 47, 14, '#d9823b') + eyes(40, 51, 46, 3) + `<circle cx="45.5" cy="52" r="1.8" fill="${K}"/>` + blush(37, 53, 2.6) + blush(54, 53, 2.6)
    + p('M30 62 L54 62 L54 77 L30 77Z', '#fffdf5', 2) + line('M30 62 L42 70 L54 62', K, 1.8) + `<circle cx="42" cy="70" r="2.4" fill="#e63946"/>`,

  'golem-de-pierre': () => shadow(96, 30)
    + p('M30 82 L30 95 L44 95 L44 82Z', '#8d8d8d') + p('M56 82 L56 95 L70 95 L70 82Z', '#8d8d8d')
    + p('M22 44 L11 70 L22 73 L28 53Z', '#8d8d8d') + p('M78 44 L89 70 L78 73 L72 53Z', '#8d8d8d')
    + p('M28 40 L72 40 L78 83 L22 83Z', '#9e9e9e') + p('M36 15 L64 15 L68 40 L32 40Z', '#b0b0b0')
    + line('M40 54 L46 62 L44 70 M60 50 L56 58', '#6f6f6f', 1.8) + f('M64 40 C70 38 74 42 72 46 C68 46 66 44 64 40Z', '#6cc04a')
    + `<rect x="40" y="24" width="7" height="4.4" rx="1.4" fill="#4fc3f7"/><rect x="53" y="24" width="7" height="4.4" rx="1.4" fill="#4fc3f7"/>` + line('M44 34 L56 34'),

  'ours-des-montagnes': () => p('M22 94 C22 77 35 70 50 70 C65 70 78 77 78 94Z', '#8d5e3a')
    + c(29, 28, 9, '#7b5131') + c(71, 28, 9, '#7b5131') + `<circle cx="29" cy="28" r="4" fill="#d8b38a"/><circle cx="71" cy="28" r="4" fill="#d8b38a"/>`
    + c(50, 50, 24, '#8d5e3a') + e(50, 61, 11, 8, '#d8b38a') + `<ellipse cx="50" cy="57" rx="4.4" ry="3.2" fill="${K}"/>`
    + eyes(41, 59, 46, 3.2) + line('M46 64 Q50 67 54 64') + blush(34, 56) + blush(66, 56)
    + f('M36 30 C42 24 58 24 64 30 C58 28 42 28 36 30Z', '#fff'),

  'potion-de-soin': () => shadow(95, 24)
    + p('M40 30 L40 44 C28 50 24 60 24 70 C24 84 36 92 50 92 C64 92 76 84 76 70 C76 60 72 50 60 44 L60 30Z', '#e6f7ff')
    + f('M27 66 C34 62 66 62 73 66 C74 82 62 89 50 89 C38 89 26 82 27 66Z', '#ff4d6d')
    + p('M40 30 L40 44 C28 50 24 60 24 70 C24 84 36 92 50 92 C64 92 76 84 76 70 C76 60 72 50 60 44 L60 30Z', 'none')
    + p('M37 17 L63 17 L61 30 L39 30Z', '#b07c4a')
    + f('M44 72 c0-4 5-5 6-1 c1-4 6-3 6 1 c0 4-6 8-6 8 s-6-4-6-8z', '#fff') + line('M32 56 Q34 50 40 48', '#fff', 3),

  'carte-au-tresor': () => p('M14 24 L36 17 L64 25 L86 19 L86 77 L64 83 L36 75 L14 81Z', '#f3dfb0')
    + line('M36 17 L36 75 M64 25 L64 83', '#c9a66b', 1.6)
    + `<path d="M22 68 C32 58 40 66 48 54 C54 46 62 50 68 40" stroke="#b5651d" stroke-width="2.4" stroke-dasharray="3 4" fill="none" stroke-linecap="round"/>`
    + line('M66 32 L76 42 M76 32 L66 42', '#e63946', 3.6)
    + p('M18 36 C22 30 30 30 32 36 C28 40 22 40 18 36Z', '#9ccc65', 1.4) + line('M24 34 L24 28', '#8b5e34', 1.6),

  etincelle: () => `<circle cx="50" cy="50" r="30" fill="#ffe8a3" opacity=".6"/>`
    + p('M50 12 C54 38 62 46 88 50 C62 54 54 62 50 88 C46 62 38 54 12 50 C38 46 46 38 50 12Z', '#ffd166')
    + sparkle(80, 20, 1, '#ffd166') + sparkle(20, 78, 0.8, '#ffd166') + sparkle(82, 78, 0.6, '#ffd166'),
};

// ---------------- Gardiens (portraits) ----------------
const bust = (body, hairBack, hairFront, extra = '', skin = '#ffd9b8') => hairBack
  + p('M16 98 C16 80 31 72 50 72 C69 72 84 80 84 98Z', body) + p('M43 64 L43 74 L57 74 L57 64Z', skin)
  + c(50, 46, 21, skin) + hairFront + eyes(42, 58, 49, 3.2) + smile(50, 58, 4) + blush(36, 56) + blush(64, 56) + extra;
const GARDIENS_ART = {
  ignis: () => bust('#c0392b', '',
    p('M28 46 C24 30 30 18 38 16 L36 6 L46 14 L50 2 L56 14 L66 6 L64 18 C72 22 76 32 72 46 C66 34 56 30 48 32 C40 30 32 36 28 46Z', '#ff5a3c'),
    p('M16 98 L22 80 L36 76 L40 98Z', '#ffd166') + p('M84 98 L78 80 L64 76 L60 98Z', '#ffd166') + line('M36 40 L45 42 M64 40 L55 42')),
  pyra: () => bust('#8e2c2c',
    p('M24 52 C18 70 22 86 30 92 C34 80 32 66 36 58 M76 52 C82 70 78 86 70 92 C66 80 68 66 64 58', '#e8452c'),
    p('M28 48 C26 26 40 18 52 20 C66 20 76 32 72 48 C66 36 54 30 40 36 C34 40 30 44 28 48Z', '#e8452c'),
    flame(80, 30, 1.2) + flame(22, 26, 0.8, '#ffd166')),
  neree: () => bust('#2f6fb0', line('M84 96 L84 20 M76 22 L76 12 M84 20 L84 8 M92 22 L92 12 M76 22 L92 22', '#ffd166', 3.4),
    p('M28 46 C24 28 36 20 50 22 C64 20 76 28 72 46 C68 38 62 36 58 38 C54 34 46 34 42 38 C38 36 32 38 28 46Z', '#3fb7c9')
    + p('M28 46 C26 54 30 60 26 66 M72 46 C74 54 70 60 74 66', 'none'),
    `<path d="M22 96 C30 88 40 92 50 86 C60 92 70 88 78 96" fill="none" stroke="#7fd3f5" stroke-width="3"/>`, '#cfe8ef'),
  ondine: () => bust('#6cc3e8',
    p('M26 50 C18 68 24 86 32 92 C36 78 32 64 34 56 M74 50 C82 68 76 86 68 92 C64 78 68 64 66 56', '#4f8fe0'),
    p('M28 48 C26 28 38 20 50 22 C62 20 74 28 72 48 C64 36 56 32 50 34 C44 32 36 36 28 48Z', '#4f8fe0'),
    drop(50, 22, 1.4, '#bfe9ff') + drop(38, 26, 0.9, '#bfe9ff') + drop(62, 26, 0.9, '#bfe9ff')),
  sylvo: () => bust('#4caf50', '',
    leaf(30, 36, -150, 1.4, '#6cc04a') + leaf(70, 36, -30, 1.4, '#6cc04a') + leaf(42, 26, -110, 1.3, '#7cd36b') + leaf(58, 26, -70, 1.3, '#7cd36b') + leaf(50, 28, -90, 1.4, '#6cc04a'),
    `<circle cx="40" cy="56" r="1" fill="#c47a4a"/><circle cx="43" cy="58" r="1" fill="#c47a4a"/><circle cx="60" cy="56" r="1" fill="#c47a4a"/><circle cx="57" cy="58" r="1" fill="#c47a4a"/>`),
  gaia: () => bust('#2e7d32',
    p('M26 48 C16 66 20 88 30 94 C34 80 30 64 34 54 M74 48 C84 66 80 88 70 94 C66 80 70 64 66 54', '#8b5e34'),
    p('M28 48 C26 28 38 20 50 22 C62 20 74 28 72 48 C64 38 56 34 50 36 C44 34 36 38 28 48Z', '#8b5e34'),
    c(34, 30, 4, '#ff8fab', 1.6) + c(44, 25, 4, '#ffd166', 1.6) + c(56, 25, 4, '#ff8fab', 1.6) + c(66, 30, 4, '#ffd166', 1.6) + leaf(50, 24, -90, 0.7)),
};

// ---------------- Icônes ----------------
export const ELEMENT_COLORS = {
  Feu: ['#ffb27a', '#e8603c'], Eau: ['#9fd8f7', '#3b7dd8'], Plante: ['#b6e39a', '#3e8e3a'], Neutre: ['#e7ddd0', '#9a8a78'],
};
const ICONS = {
  Feu: '<path d="M12 2 C15 7 19 9 18 15 C17 20 14 22 12 22 C9 22 6 20 6 15 C6 11 9 9 10 5 C11 8 12 6 12 2Z" fill="#ff7b29" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  Eau: '<path d="M12 2 C16 9 19 12 19 16 C19 20 16 22 12 22 C8 22 5 20 5 16 C5 12 8 9 12 2Z" fill="#4fb3e8" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  Plante: '<path d="M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20Z" fill="#6cc04a" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 19 L15 9" stroke="#3b2b2b" stroke-width="1.4" stroke-linecap="round"/>',
  Neutre: '<path d="M12 3 L14.6 9 L21 9.4 L16 13.6 L17.6 20 L12 16.6 L6.4 20 L8 13.6 L3 9.4 L9.4 9Z" fill="#d9c7b0" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  rapide: '<path d="M13 2 L5 13 L11 13 L9 22 L19 9 L13 9Z" fill="#ffd166" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  bouclier: '<path d="M12 2 L20 5 C20 14 17 19 12 22 C7 19 4 14 4 5Z" fill="#7fd3f5" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  vol: '<path d="M3 14 C6 6 14 4 21 5 C18 8 16 9 13 9 C16 10 17 11 18 12 C14 13 11 12 9 12 C11 14 11 15 11 17 C8 17 5 16 3 14Z" fill="#fff" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  archer: '<path d="M6 3 C14 6 14 18 6 21" fill="none" stroke="#8b5e34" stroke-width="2.4" stroke-linecap="round"/><path d="M6 3 L6 21" stroke="#3b2b2b" stroke-width="1"/><path d="M4 12 L21 12 M17 8 L21 12 L17 16" fill="none" stroke="#3b2b2b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  pietinement: '<circle cx="12" cy="15" r="5" fill="#a0703e" stroke="#3b2b2b" stroke-width="1.4"/><circle cx="6" cy="9" r="2.4" fill="#a0703e" stroke="#3b2b2b" stroke-width="1.2"/><circle cx="10" cy="5.5" r="2.4" fill="#a0703e" stroke="#3b2b2b" stroke-width="1.2"/><circle cx="15" cy="5.5" r="2.4" fill="#a0703e" stroke="#3b2b2b" stroke-width="1.2"/><circle cx="19" cy="9" r="2.4" fill="#a0703e" stroke="#3b2b2b" stroke-width="1.2"/>',
  furie: '<path d="M5 4 L10 20 M11 3 L15 19 M17 4 L20 16" stroke="#e63946" stroke-width="2.6" stroke-linecap="round"/>',
  camouflage: '<path d="M2 12 C6 6 18 6 22 12 C18 18 6 18 2 12Z" fill="#fff" stroke="#3b2b2b" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="#3b2b2b"/><path d="M4 20 L20 4" stroke="#6cc04a" stroke-width="2.6" stroke-linecap="round"/>',
  soin: '<path d="M12 21 C5 16 2 12 2 8 C2 5 4.5 3 7 3 C9 3 11 4.5 12 6.5 C13 4.5 15 3 17 3 C19.5 3 22 5 22 8 C22 12 19 16 12 21Z" fill="#2ecc71" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  mur: '<path d="M3 5 H21 V19 H3Z M3 12 H21 M9 5 V12 M15 12 V19" fill="#3e8e3a" stroke="#3b2b2b" stroke-width="1.6"/>',
  sommeil: '<text x="3" y="17" font-size="13" font-weight="700" fill="#5a6b9a" font-family="sans-serif">z</text><text x="11" y="11" font-size="10" font-weight="700" fill="#5a6b9a" font-family="sans-serif">z</text>',
  gel: '<path d="M12 2 V22 M3.3 7 L20.7 17 M3.3 17 L20.7 7" stroke="#3b7dd8" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4" fill="#e6f7ff" stroke="#3b7dd8" stroke-width="1.4"/>',
  coeur: '<path d="M12 21 C5 16 2 12 2 8 C2 5 4.5 3 7 3 C9 3 11 4.5 12 6.5 C13 4.5 15 3 17 3 C19.5 3 22 5 22 8 C22 12 19 16 12 21Z" fill="#ff4d6d" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  epee: '<path d="M18 3 L21 3 L21 6 L10 17 L7 14Z" fill="#e0e0e0" stroke="#3b2b2b" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 12 L12 19 M4 20 L8 16" stroke="#8b5e34" stroke-width="2.4" stroke-linecap="round"/>',
  energie: '<path d="M13 2 L5 13 L11 13 L9 22 L19 9 L13 9Z" fill="#ffd166" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/>',
  son: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z" fill="#fff" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 8 C18 10 18 14 16 16 M18.5 5.5 C22 9 22 15 18.5 18.5" fill="none" stroke="#3b2b2b" stroke-width="1.6" stroke-linecap="round"/>',
};
export function icon(name, size = 24) {
  const body = ICONS[name];
  return body ? `<svg class="ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${body}</svg>` : '';
}

function placeholder(card) {
  const [light, dark] = ELEMENT_COLORS[card.element] || ELEMENT_COLORS.Neutre;
  const big = (ICONS[card.element] || ICONS.Neutre).replace(/stroke-width="1.6"/g, 'stroke-width="0.8"');
  return `<g opacity=".9"><circle cx="50" cy="50" r="30" fill="${light}" stroke="${dark}" stroke-width="2" stroke-dasharray="4 4"/></g>`
    + `<g transform="translate(26 22) scale(2)">${big}</g>`
    + `<text x="50" y="92" text-anchor="middle" font-size="9" fill="${dark}" font-family="sans-serif">dessin à venir</text>`;
}

const wrap = (inner) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
export function cardArt(card) { return wrap(ART[card.id] ? ART[card.id]() : placeholder(card)); }
export function hasArt(id) { return !!ART[id]; }
export function gardienArt(id) { return wrap(GARDIENS_ART[id] ? GARDIENS_ART[id]() : ''); }
export function cardBack() {
  return wrap(`<rect x="2" y="2" width="96" height="96" rx="10" fill="#3a2f5b"/>`
    + `<circle cx="50" cy="50" r="30" fill="none" stroke="#ffd166" stroke-width="3"/>`
    + `<g transform="translate(38 16)">${ICONS.Feu}</g><g transform="translate(18 52)">${ICONS.Eau}</g><g transform="translate(58 52)">${ICONS.Plante}</g>`
    + `<circle cx="50" cy="50" r="6" fill="#ffd166"/>`);
}
