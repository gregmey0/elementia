// Tests du moteur : node tests/engine.test.mjs
import { CARDS, DECKS, GARDIENS, CARD_ORDER } from '../js/cards.js';
import { newGame, listActions, apply, hp, atk, clone } from '../js/engine.js';
import { chooseAction } from '../js/ai.js';

let fails = 0, passes = 0;
function ok(cond, msg) { if (cond) passes++; else { fails++; console.error('ÉCHEC :', msg); } }

function rng(seed) { let x = seed >>> 0; return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); }
const deckIds = Object.keys(DECKS);

function invariants(s, where) {
  for (const p of s.players) {
    ok(p.hand.length <= 7, where + ' main > 7');
    ok(p.energy >= 0, where + ' énergie négative');
    for (const [l, c] of p.lanes.entries()) if (c) { ok(hp(s, c) > 0, where + ' créature morte sur le plateau'); ok(c.lane === l, where + ' couloir incohérent'); }
  }
}
function cardCount(s, p, extra) {
  const pl = s.players[p];
  const board = pl.lanes.filter((c) => c && CARDS[c.id].type !== 'token').length;
  return pl.deck.length + pl.hand.length + pl.discard.length + board;
}

// 1. Parties au hasard sur les decks de départ, niveaux 1 et 2
let games = 0;
for (let g = 0; g < 400; g++) {
  const r = rng(g + 1);
  const level = g % 4 === 0 ? 1 : 2;
  let s = newGame({ decks: [deckIds[g % 3], deckIds[(g + 1) % 3]], gardiens: [null, null], level, seed: g * 7 + 3 });
  const second = 1 - s.active;
  for (let step = 0; step < 600 && s.winner === null; step++) {
    const acts = listActions(s);
    const a = r() < 0.25 ? { type: 'endTurn' } : acts[Math.floor(r() * acts.length)];
    s = apply(s, a);
    invariants(s, `partie ${g} pas ${step}`);
  }
  ok(s.winner !== null, `partie ${g} sans fin`);
  ok(cardCount(s, 1 - second) === 20, `partie ${g} cartes perdues (1er)`);
  ok(cardCount(s, second) === 21, `partie ${g} cartes perdues (2e)`);
  games++;
}

// 2. Decks au hasard tirés parmi les 77 cartes, pour tester chaque effet
const collect = CARD_ORDER.filter((id) => ['creature', 'evolution', 'spell'].includes(CARDS[id].type));
const used = new Set();
for (let g = 0; g < 400; g++) {
  const r = rng(1000 + g);
  const chains = ['braisillon', 'brasier-loup', 'loup-solaire', 'tetard-bulle', 'crapaud-geyser', 'crapaud-roi-des-marais', 'gland-tetu', 'chene-sentinelle', 'chene-millenaire'];
  const pool = g % 4 === 0 ? chains : collect;
  const mk = () => Array.from({ length: 20 }, () => pool[Math.floor(r() * pool.length)]);
  const gs = Object.keys(GARDIENS);
  let s = newGame({ decks: ['braise-et-seve', 'seve-et-maree'], deckLists: [mk(), mk()], gardiens: [gs[g % 6], gs[(g + 3) % 6]], level: 2, seed: g });
  for (let step = 0; step < 800 && s.winner === null; step++) {
    const acts = listActions(s);
    const a = r() < 0.15 ? { type: 'endTurn' } : acts[Math.floor(r() * acts.length)];
    if (a.type === 'play') used.add(s.players[s.active].hand.find((h) => h.uid === a.uid).id);
    s = apply(s, a);
    invariants(s, `aléatoire ${g} pas ${step}`);
  }
  ok(s.winner !== null, `aléatoire ${g} sans fin`);
}
ok(collect.every((id) => used.has(id)), 'cartes jamais jouées : ' + collect.filter((id) => !used.has(id)).join(', '));

// 3. Règles précises
function bare(level = 2) {
  const s = newGame({ decks: ['braise-et-seve', 'seve-et-maree'], gardiens: [null, null], level, seed: 5, first: 0 });
  for (const p of s.players) { p.lanes = [null, null, null]; p.hand = []; p.energy = 6; p.energyMax = 6; }
  return s;
}
function put(s, p, id, lane, extra = {}) {
  const d = CARDS[id];
  s.players[p].lanes[lane] = { uid: s.nextUid++, id, owner: p, lane, kw: [...d.kw], soin: d.soin || 0, elements: [...d.elements], baseAtk: d.atk, baseHp: d.hp, atkBuff: 0, hpBuff: 0, tempAtk: 0, damage: 0, shield: d.kw.includes('bouclier'), asleep: false, frozen: false, frozenAt: -1, moved: false, canEvolve: true, ...extra };
  return s.players[p].lanes[lane];
}
function give(s, p, id) { const h = { uid: s.nextUid++, id }; s.players[p].hand.push(h); return h; }
{ // Triangle : Plante bat Eau (+2), riposte normale
  const s = bare(); put(s, 0, 'chene-sentinelle', 0); put(s, 1, 'raie-volante', 0);
  const t = apply(s, { type: 'endTurn' });
  ok(!t.players[1].lanes[0], 'la Raie doit mourir (3+2 dégâts)');
  ok(t.players[0].lanes[0] && hp(t, t.players[0].lanes[0]) === 2, 'le Chêne garde 2 PV');
}
{ // Niveau 1 : pas de bonus d'élément
  const s = bare(1); put(s, 0, 'golem-de-pierre', 0); put(s, 0, 'renard-ardent', 1); put(s, 1, 'tortue-recif', 1);
  const t = apply(s, { type: 'endTurn' });
  ok(t.players[1].lanes[1].shield === false, 'le bouclier de la Tortue se brise');
  ok(!t.players[0].lanes[1], 'le Renard meurt sur la riposte de la Tortue');
  ok(t.players[1].hp === 17, 'le Golem frappe le Gardien par le couloir vide (20-3)');
}
{ // Vol passe au-dessus, sauf contre un volant
  const s = bare(); put(s, 0, 'raie-volante', 0); put(s, 1, 'golem-de-pierre', 0); put(s, 0, 'hibou-veilleur', 1); put(s, 1, 'abeille-butineuse', 1);
  const t = apply(s, { type: 'endTurn' });
  ok(t.players[1].hp === 17, 'la Raie frappe le Gardien (3) ; le Hibou affronte l\'Abeille');
  ok(!t.players[1].lanes[1] && !t.players[0].lanes[1], 'duel de volants : les deux meurent');
}
{ // Archer : pas de riposte. Piétinement : surplus au Gardien
  const s = bare(); put(s, 0, 'salamandre-cracheuse', 0); put(s, 1, 'golem-de-pierre', 0);
  put(s, 0, 'golem-de-lave', 2); put(s, 1, 'lapin-des-pres', 2);
  const t = apply(s, { type: 'endTurn' });
  ok(hp(t, t.players[0].lanes[0]) === 2, 'la Salamandre ne subit pas de riposte');
  ok(t.players[1].hp === 20 - 6, 'Golem de Lave : 6+2 dégâts (Feu bat Plante) sur 2 PV, 6 au Gardien');
}
{ // Gel : la créature gelée n'attaque pas à son prochain tour, puis repart
  const s = bare(); put(s, 1, 'golem-de-pierre', 1); const sg = give(s, 0, 'souffle-glace');
  let t = apply(s, { type: 'play', uid: sg.uid, target: { kind: 'creature', p: 1, lane: 1 } });
  t = apply(t, { type: 'endTurn' });
  const hp0 = t.players[0].hp;
  t = apply(t, { type: 'endTurn' });
  ok(t.players[0].hp === hp0, 'le Golem gelé ne frappe pas');
  t = apply(t, { type: 'endTurn' }); t = apply(t, { type: 'endTurn' });
  ok(t.players[0].hp < hp0, 'le Golem frappe de nouveau ensuite');
}
{ // Évolution : interdite le tour de la pose, permise après un tour adverse
  const s = bare(); const g = give(s, 0, 'gland-tetu'); give(s, 0, 'chene-sentinelle');
  let t = apply(s, { type: 'play', uid: g.uid, lane: 0 });
  ok(!listActions(t).some((a) => a.type === 'play' && CARDS[t.players[0].hand.find((h) => h.uid === a.uid).id].type === 'evolution'), 'pas d\'évolution immédiate');
  t = apply(t, { type: 'endTurn' }); t = apply(t, { type: 'endTurn' });
  ok(listActions(t).some((a) => a.type === 'play' && CARDS[t.players[0].hand.find((h) => h.uid === a.uid).id].type === 'evolution'), 'évolution possible au tour suivant');
}
{ // Pissenlit laisse une Pousse ; Crabe gèle ; Lutin fait 1 dégât en mourant
  const s = bare(); put(s, 1, 'pissenlit-voyageur', 0); put(s, 0, 'golem-de-pierre', 0);
  put(s, 0, 'crabe-pince-glace', 1); put(s, 1, 'herisson-ronce', 1);
  put(s, 0, 'golem-de-pierre', 2); put(s, 1, 'lutin-cendre', 2);
  const t = apply(s, { type: 'endTurn' });
  ok(t.players[1].lanes[0] && t.players[1].lanes[0].id === 'pousse', 'une Pousse remplace le Pissenlit');
  ok(t.players[1].lanes[1] && t.players[1].lanes[1].frozen, 'le Hérisson est gelé par le Crabe');
  ok(t.players[0].hp === 20 - 1, 'le Lutin fait 1 dégât au Gardien en mourant');
}

// 4. L'ordinateur contre l'ordinateur et contre le hasard
function playAI(lvA, lvB, dA, dB, seed) {
  const r = rng(seed);
  let s = newGame({ decks: [dA, dB], gardiens: [null, null], level: 2, seed });
  const lv = [lvA, lvB];
  for (let step = 0; step < 500 && s.winner === null; step++) {
    let a;
    if (lv[s.active] === 'hasard') { const acts = listActions(s); a = r() < 0.3 ? { type: 'endTurn' } : acts[Math.floor(r() * acts.length)]; }
    else a = chooseAction(s, lv[s.active], r);
    s = apply(s, a);
  }
  return s;
}
const stats = {};
let turns = 0, n = 0;
const t0 = Date.now();
for (let g = 0; g < 60; g++) {
  const dA = deckIds[g % 3], dB = deckIds[Math.floor(g / 3) % 3];
  const s = playAI('normal', 'normal', dA, dB, 500 + g);
  ok(s.winner !== null, 'IA contre IA sans fin');
  const key = s.winner === 'draw' ? 'nul' : (s.winner === 0 ? dA : dB);
  stats[key] = (stats[key] || 0) + 1; turns += s.turn; n++;
}
const ms = (Date.now() - t0) / n;
let vsRandom = 0, vsFacile = 0;
for (let g = 0; g < 20; g++) {
  if (playAI('normal', 'hasard', deckIds[g % 3], deckIds[(g + 1) % 3], 900 + g).winner === 0) vsRandom++;
  if (playAI('normal', 'facile', deckIds[g % 3], deckIds[(g + 1) % 3], 950 + g).winner === 0) vsFacile++;
}
console.log('Victoires (IA normale contre elle-même, par deck) :', stats);
console.log('Tours moyens par partie :', (turns / n).toFixed(1), ' — temps de calcul par partie :', ms.toFixed(0), 'ms');
console.log('IA normale contre hasard :', vsRandom, '/ 20 ; contre IA facile :', vsFacile, '/ 20');
ok(vsRandom >= 17, 'l\'IA normale doit battre le hasard');
console.log(`${passes} vérifications réussies, ${fails} échecs, ${games} parties aléatoires`);
process.exit(fails ? 1 : 0);
