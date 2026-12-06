// Moteur de règles d'Élémentia : pur, déterministe, sans affichage.
// Un état de partie + une action => un nouvel état + la liste des événements (pour les animations).
import { CARDS, GARDIENS, DECKS } from './cards.js';

export const START_HP = 20;
export const MAX_ENERGY = 6;
export const HAND_MAX = 7;
export const LANES = 3;
const BEATS = { Feu: 'Plante', Plante: 'Eau', Eau: 'Feu' };

// ---------- Hasard reproductible ----------
function rand(s) {
  let t = (s.rng = (s.rng + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function shuffle(s, arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand(s) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export const clone = (x) => JSON.parse(JSON.stringify(x));

// ---------- Création d'une partie ----------
export function buildDeck(deckId, level) {
  const list = [];
  for (const [id, n] of DECKS[deckId].cards) {
    const card = level === 1 && CARDS[id].type === 'evolution' ? 'golem-de-pierre' : id;
    for (let k = 0; k < n; k++) list.push(card);
  }
  return list;
}

export function newGame({ decks, gardiens, names = ['Joueur 1', 'Joueur 2'], level = 2, seed, first = null, deckLists = null }) {
  const s = {
    v: 1, rng: (seed ?? Math.floor(Math.random() * 2 ** 31)) >>> 0, level, turn: 0, active: 0,
    winner: null, nextUid: 1, ev: [],
    players: [0, 1].map((i) => ({
      name: names[i], deckId: decks[i], gardien: gardiens[i] || DECKS[decks[i]].gardien,
      hp: START_HP, energy: 0, energyMax: 0, powerUsed: false,
      deck: deckLists ? [...deckLists[i]] : buildDeck(decks[i], level),
      hand: [], discard: [], lanes: [null, null, null],
    })),
  };
  s.players.forEach((p) => shuffle(s, p.deck));
  s.active = first ?? (rand(s) < 0.5 ? 0 : 1);
  const second = 1 - s.active;
  for (let k = 0; k < 3; k++) draw(s, s.active, true);
  for (let k = 0; k < 4; k++) draw(s, second, true);
  addToHand(s, second, 'etincelle');
  startTurn(s);
  s.ev = [];
  return s;
}

// ---------- Lecture de l'état ----------
const opp = (p) => 1 - p;
export const def = (c) => CARDS[c.id];
export function has(c, kw) { return c.kw.includes(kw); }
function aura(s, c) {
  if (c.id !== 'pousse') return 0;
  return s.players[c.owner].lanes.some((x) => x && x.id === 'reine-des-fourmis') ? 1 : 0;
}
export function atk(s, c) { return Math.max(0, c.baseAtk + c.atkBuff + c.tempAtk + aura(s, c)); }
export function maxHp(s, c) { return c.baseHp + c.hpBuff + aura(s, c); }
export function hp(s, c) { return maxHp(s, c) - c.damage; }
export function bonus(s, a, d) {
  if (s.level < 2) return 0;
  return a.elements.some((e) => d.elements.includes(BEATS[e])) ? 2 : 0;
}
function find(s, uid) {
  for (const pl of s.players) for (const c of pl.lanes) if (c && c.uid === uid) return c;
  return null;
}
function ev(s, e) { s.ev.push(e); }

// ---------- Cartes en main, pioche ----------
function addToHand(s, p, id) {
  const pl = s.players[p];
  if (pl.hand.length >= HAND_MAX) { pl.discard.push(id); ev(s, { t: 'burn', p, id }); return; }
  pl.hand.push({ uid: s.nextUid++, id });
}
function draw(s, p, silent = false) {
  const pl = s.players[p];
  if (!pl.deck.length) {
    pl.hp -= 2; ev(s, { t: 'fatigue', p, n: 2 });
    return;
  }
  const id = pl.deck.pop();
  addToHand(s, p, id);
  if (!silent) ev(s, { t: 'draw', p });
}

// ---------- Créatures sur le plateau ----------
function makeCreature(s, p, id, lane, extra = {}) {
  const d = CARDS[id];
  const c = {
    uid: s.nextUid++, id, owner: p, lane, kw: [...d.kw], soin: d.soin || 0, elements: [...d.elements],
    baseAtk: d.atk, baseHp: d.hp, atkBuff: 0, hpBuff: 0, tempAtk: 0, damage: 0,
    shield: d.kw.includes('bouclier'), asleep: !d.kw.includes('rapide'), frozen: false, frozenAt: -1,
    moved: false, canEvolve: false, ...extra,
  };
  s.players[p].lanes[lane] = c;
  return c;
}
function summonToken(s, p, id, lane) {
  if (s.players[p].lanes[lane]) return null;
  const c = makeCreature(s, p, id, lane);
  ev(s, { t: 'summon', p, lane, uid: c.uid, id });
  return c;
}
function freeLanes(s, p) { return [0, 1, 2].filter((l) => !s.players[p].lanes[l]); }
function adjacent(l) { return [l - 1, l + 1].filter((x) => x >= 0 && x < LANES); }

function damageCreature(s, c, n, src = null) {
  if (n <= 0) return 0;
  if (c.shield) { c.shield = false; ev(s, { t: 'shield', uid: c.uid }); return 0; }
  const before = hp(s, c);
  c.damage += n;
  ev(s, { t: 'damage', uid: c.uid, n });
  if (src && hp(s, c) <= 0) c.killedBy = src;
  return before;
}
function damageGardien(s, p, n) {
  if (n <= 0) return;
  s.players[p].hp -= n;
  ev(s, { t: 'gdamage', p, n });
}
function healCreature(s, c, n) {
  const k = Math.min(n, c.damage);
  if (k > 0) { c.damage -= k; ev(s, { t: 'heal', uid: c.uid, n: k }); }
}
function healGardien(s, p, n) {
  const pl = s.players[p];
  const k = Math.min(n, START_HP - pl.hp);
  if (k > 0) { pl.hp += k; ev(s, { t: 'gheal', p, n: k }); }
}
function freeze(s, c) { c.frozen = true; c.frozenAt = s.turn; ev(s, { t: 'freeze', uid: c.uid }); }

function removeCreature(s, c) {
  s.players[c.owner].lanes[c.lane] = null;
}
function bounce(s, c) {
  removeCreature(s, c);
  ev(s, { t: 'bounce', uid: c.uid, p: c.owner });
  if (CARDS[c.id].type !== 'token') addToHand(s, c.owner, c.id);
}

// Retire les créatures mortes, déclenche les « dernier souffle », vérifie la fin de partie.
function cleanup(s) {
  for (let guard = 0; guard < 20; guard++) {
    const dead = [];
    for (const pl of s.players) for (const c of pl.lanes) if (c && hp(s, c) <= 0) dead.push(c);
    if (!dead.length) break;
    for (const c of dead) {
      removeCreature(s, c);
      ev(s, { t: 'death', uid: c.uid, p: c.owner, lane: c.lane, id: c.id });
      if (CARDS[c.id].type !== 'token') s.players[c.owner].discard.push(c.id);
      if (c.killedBy) {
        const k = find(s, c.killedBy);
        const fx = k && CARDS[k.id].fx;
        if (fx && fx.onKill) { k.atkBuff += fx.onKill.atk; k.hpBuff += fx.onKill.hp; ev(s, { t: 'grow', uid: k.uid }); }
      }
      const fx = CARDS[c.id].fx;
      if (fx && fx.onDeath) {
        if (fx.onDeath.do === 'damageEnemyGardien') damageGardien(s, opp(c.owner), fx.onDeath.n);
        if (fx.onDeath.do === 'pousseHere') summonToken(s, c.owner, 'pousse', c.lane);
      }
    }
  }
  checkWinner(s);
}
function checkWinner(s) {
  if (s.winner !== null) return;
  const dead = s.players.map((p) => p.hp <= 0);
  if (dead[0] && dead[1]) s.winner = 'draw';
  else if (dead[0]) s.winner = 1;
  else if (dead[1]) s.winner = 0;
  if (s.winner !== null) ev(s, { t: 'end', winner: s.winner });
}

// ---------- Cibles ----------
function creatureRef(c) { return { kind: 'creature', p: c.owner, lane: c.lane }; }
function creatures(s, p) { return s.players[p].lanes.filter(Boolean); }
function targetable(s, c, me) { return c.owner === me || !has(c, 'camouflage'); }

export function targetsFor(s, me, kind, opts = {}) {
  const e = opp(me);
  const any = [...creatures(s, me), ...creatures(s, e)].filter((c) => targetable(s, c, me));
  const enemy = creatures(s, e).filter((c) => targetable(s, c, me));
  switch (kind) {
    case 'anyCreature': return any.map(creatureRef);
    case 'enemyCreature':
      return enemy.filter((c) => opts.maxCost == null || CARDS[c.id].cost <= opts.maxCost).map(creatureRef);
    case 'enemyCreatureMovable':
      return enemy.filter((c) => adjacent(c.lane).some((l) => !s.players[e].lanes[l])).map(creatureRef);
    case 'enemyCreatureWithNeighbor':
      return enemy.filter((c) => adjacent(c.lane).some((l) => s.players[e].lanes[l])).map(creatureRef);
    case 'ownCreature': return creatures(s, me).map(creatureRef);
    case 'creatureOrEnemyGardien': return [...any.map(creatureRef), { kind: 'gardien', p: e }];
    case 'ownCreatureOrGardien': return [...creatures(s, me).map(creatureRef), { kind: 'gardien', p: me }];
    case 'ownFreeLane': return freeLanes(s, me).map((lane) => ({ kind: 'lane', p: me, lane }));
    default: throw new Error('Cible inconnue : ' + kind);
  }
}
function resolveTarget(s, t) {
  if (!t) return null;
  if (t.kind === 'creature') return s.players[t.p].lanes[t.lane];
  return t;
}

// ---------- Effets ----------
function runFx(s, me, fx, ctx = {}) {
  const e = opp(me);
  const tgt = resolveTarget(s, ctx.target);
  switch (fx.do) {
    case 'draw': for (let k = 0; k < fx.n; k++) draw(s, me); break;
    case 'energy': s.players[me].energy += fx.n; ev(s, { t: 'energy', p: me, n: fx.n }); break;
    case 'healGardien': healGardien(s, me, fx.n); break;
    case 'damageEnemyGardien': damageGardien(s, e, fx.n); break;
    case 'damage':
      if (tgt && tgt.kind === 'gardien') damageGardien(s, tgt.p, fx.n);
      else if (tgt) damageCreature(s, tgt, fx.n);
      break;
    case 'damagePlusGardien': if (tgt) damageCreature(s, tgt, fx.n); damageGardien(s, e, fx.g); break;
    case 'damageAllEnemy': for (const c of creatures(s, e)) damageCreature(s, c, fx.n); break;
    case 'tempAtk': if (tgt) { tgt.tempAtk += fx.n; ev(s, { t: 'buff', uid: tgt.uid }); } break;
    case 'tempAtkAll': for (const c of creatures(s, me)) { c.tempAtk += fx.n; ev(s, { t: 'buff', uid: c.uid }); } break;
    case 'tempAtkElement':
      for (const c of creatures(s, me)) {
        if (ctx.self && c.uid === ctx.self.uid) continue;
        if (c.elements.includes(fx.element)) { c.tempAtk += fx.n; ev(s, { t: 'buff', uid: c.uid }); }
      }
      break;
    case 'rapideTemp': if (tgt) { tgt.tempAtk += fx.n; tgt.asleep = false; ev(s, { t: 'buff', uid: tgt.uid }); } break;
    case 'freeze': if (tgt) freeze(s, tgt); break;
    case 'freezeOpposite': {
      const c = s.players[e].lanes[ctx.self.lane];
      if (c) freeze(s, c);
      break;
    }
    case 'freezeAllEnemy': for (const c of creatures(s, e)) freeze(s, c); healGardien(s, me, fx.heal); break;
    case 'bounce': if (tgt) bounce(s, tgt); break;
    case 'moveEnemy': {
      if (!tgt) break;
      const options = adjacent(tgt.lane).filter((l) => !s.players[tgt.owner].lanes[l]);
      if (!options.length) break;
      const to = options.length === 1 ? options[0] : options[Math.floor(rand(s) * options.length)];
      moveCreature(s, tgt, to);
      break;
    }
    case 'swapEnemy': {
      if (!tgt) break;
      const lanes = s.players[tgt.owner].lanes;
      const other = [tgt.lane + 1, tgt.lane - 1].find((l) => l >= 0 && l < LANES && lanes[l]);
      if (other == null) break;
      const o = lanes[other];
      lanes[other] = tgt; lanes[tgt.lane] = o;
      [tgt.lane, o.lane] = [other, tgt.lane];
      ev(s, { t: 'move', uid: tgt.uid }); ev(s, { t: 'move', uid: o.uid });
      break;
    }
    case 'giveShield': if (tgt) { tgt.shield = true; ev(s, { t: 'buff', uid: tgt.uid }); } break;
    case 'heal':
      if (tgt && tgt.kind === 'gardien') healGardien(s, tgt.p, fx.n);
      else if (tgt) healCreature(s, tgt, fx.n);
      break;
    case 'healDraw':
      if (tgt && tgt.kind === 'gardien') healGardien(s, tgt.p, fx.n);
      else if (tgt) healCreature(s, tgt, fx.n);
      draw(s, me);
      break;
    case 'healAll': for (const c of creatures(s, me)) healCreature(s, c, fx.n); healGardien(s, me, fx.n); break;
    case 'buff': if (tgt) { tgt.atkBuff += fx.atk; tgt.hpBuff += fx.hp; ev(s, { t: 'buff', uid: tgt.uid }); } break;
    case 'buffAll': for (const c of creatures(s, me)) { c.atkBuff += fx.atk; c.hpBuff += fx.hp; ev(s, { t: 'buff', uid: c.uid }); } break;
    case 'haie': if (ctx.target) summonToken(s, me, 'haie', ctx.target.lane); break;
    case 'pousseLane': if (ctx.target) summonToken(s, me, 'pousse', ctx.target.lane); break;
    case 'pousseAllFree': for (const l of freeLanes(s, me)) summonToken(s, me, 'pousse', l); break;
    case 'pousseAdjacent': for (const l of adjacent(ctx.self.lane)) summonToken(s, me, 'pousse', l); break;
    case 'pousseFree': { const f = freeLanes(s, me); if (f.length) summonToken(s, me, 'pousse', f[0]); break; }
    case 'teleport': if (tgt && ctx.toLane != null) moveCreature(s, tgt, ctx.toLane); break;
    case 'chooseElement': if (ctx.self && ctx.choice) { ctx.self.elements = [ctx.choice]; ev(s, { t: 'buff', uid: ctx.self.uid }); } break;
    default: throw new Error('Effet inconnu : ' + fx.do);
  }
}
function moveCreature(s, c, to) {
  const lanes = s.players[c.owner].lanes;
  lanes[c.lane] = null; lanes[to] = c; c.lane = to;
  ev(s, { t: 'move', uid: c.uid });
}
function fxTargetKind(fx) { return fx && fx.target; }

// ---------- Actions possibles ----------
// Chaque action est un objet simple, sérialisable (utile pour le jeu en ligne).
export function listActions(s) {
  const out = [];
  if (s.winner !== null) return out;
  const me = s.active;
  const pl = s.players[me];
  for (const h of pl.hand) {
    const d = CARDS[h.id];
    if (d.cost > pl.energy) continue;
    if (d.type === 'creature' || d.type === 'evolution') {
      const lanes = d.type === 'creature'
        ? freeLanes(s, me)
        : [0, 1, 2].filter((l) => { const c = pl.lanes[l]; return c && c.id === d.evolvesFrom && c.canEvolve; });
      const on = d.fx && d.fx.onPlay;
      for (const lane of lanes) {
        if (on && on.do === 'chooseElement') {
          for (const choice of ['Feu', 'Eau', 'Plante']) out.push({ type: 'play', uid: h.uid, lane, choice });
        } else if (on && on.target) {
          // Pour une évolution, la créature remplacée ne peut pas être sa propre cible : on simule le plateau.
          const ts = targetsFor(s, me, on.target, on).filter((t) => !(d.type === 'evolution' && t.kind === 'creature' && t.p === me && t.lane === lane));
          if (!ts.length) out.push({ type: 'play', uid: h.uid, lane });
          for (const target of ts) out.push({ type: 'play', uid: h.uid, lane, target });
        } else out.push({ type: 'play', uid: h.uid, lane });
      }
    } else {
      const sp = d.fx.spell;
      if (sp.do === 'teleport') {
        for (const t of targetsFor(s, me, 'ownCreature')) for (const toLane of freeLanes(s, me)) out.push({ type: 'play', uid: h.uid, target: t, toLane });
      } else if (fxTargetKind(sp)) {
        for (const target of targetsFor(s, me, sp.target, sp)) out.push({ type: 'play', uid: h.uid, target });
      } else out.push({ type: 'play', uid: h.uid });
    }
  }
  if (s.level >= 2) {
    for (const c of creatures(s, me)) {
      if (c.moved) continue;
      const cost = CARDS[c.id].fx && CARDS[c.id].fx.freeMove ? 0 : 1;
      if (cost > pl.energy) continue;
      for (const to of adjacent(c.lane)) out.push({ type: 'move', lane: c.lane, to });
    }
    if (!pl.powerUsed && pl.energy >= 2) {
      const pw = GARDIENS[pl.gardien].power;
      for (const target of targetsFor(s, me, pw.target)) out.push({ type: 'power', target });
    }
  }
  out.push({ type: 'endTurn' });
  return out;
}
// Comparaison indépendante de l'ordre des clés.
export function canon(x) {
  if (x === null || typeof x !== 'object') return JSON.stringify(x);
  if (Array.isArray(x)) return '[' + x.map(canon).join(',') + ']';
  return '{' + Object.keys(x).filter((k) => x[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canon(x[k])).join(',') + '}';
}
const same = (a, b) => canon(a) === canon(b);
export function isLegal(s, a) { return listActions(s).some((x) => same(x, a)); }

// ---------- Appliquer une action ----------
export function apply(state, action, { check = true } = {}) {
  if (check && !isLegal(state, action)) throw new Error('Action interdite : ' + JSON.stringify(action));
  const s = clone(state);
  s.ev = [];
  const me = s.active;
  const pl = s.players[me];
  if (action.type === 'play') {
    const i = pl.hand.findIndex((h) => h.uid === action.uid);
    const h = pl.hand[i];
    const d = CARDS[h.id];
    pl.hand.splice(i, 1);
    pl.energy -= d.cost;
    ev(s, { t: 'play', p: me, id: h.id, lane: action.lane ?? null });
    if (d.type === 'creature') {
      const c = makeCreature(s, me, h.id, action.lane);
      ev(s, { t: 'summon', p: me, lane: action.lane, uid: c.uid, id: h.id });
      if (d.fx && d.fx.onPlay) runFx(s, me, d.fx.onPlay, { self: c, target: action.target, choice: action.choice });
    } else if (d.type === 'evolution') {
      const old = pl.lanes[action.lane];
      pl.discard.push(old.id);
      const c = makeCreature(s, me, h.id, action.lane, { atkBuff: old.atkBuff, hpBuff: old.hpBuff, asleep: false });
      ev(s, { t: 'evolve', p: me, lane: action.lane, from: old.uid, uid: c.uid, id: h.id });
      if (d.fx && d.fx.onPlay) runFx(s, me, d.fx.onPlay, { self: c, target: action.target, choice: action.choice });
    } else {
      runFx(s, me, d.fx.spell, { target: action.target, toLane: action.toLane });
      pl.discard.push(h.id);
      for (const c of creatures(s, me)) {
        const fx = CARDS[c.id].fx;
        if (fx && fx.onSpell) runFx(s, me, fx.onSpell, { self: c });
      }
    }
    cleanup(s);
  } else if (action.type === 'move') {
    const c = pl.lanes[action.lane];
    pl.energy -= CARDS[c.id].fx && CARDS[c.id].fx.freeMove ? 0 : 1;
    const other = pl.lanes[action.to];
    pl.lanes[action.lane] = other; pl.lanes[action.to] = c;
    if (other) { other.lane = action.lane; ev(s, { t: 'move', uid: other.uid }); }
    c.lane = action.to; c.moved = true;
    ev(s, { t: 'move', uid: c.uid });
  } else if (action.type === 'power') {
    pl.energy -= 2; pl.powerUsed = true;
    ev(s, { t: 'power', p: me, gardien: pl.gardien });
    runFx(s, me, GARDIENS[pl.gardien].power, { target: action.target });
    cleanup(s);
  } else if (action.type === 'endTurn') {
    endTurn(s);
  }
  return s;
}

// ---------- Fin de tour : attaques, puis tour suivant ----------
function attackOnce(s, me, lane) {
  const e = opp(me);
  const c = s.players[me].lanes[lane];
  const d = s.players[e].lanes[lane];
  if (!d || (has(c, 'vol') && !has(d, 'vol'))) {
    ev(s, { t: 'attack', uid: c.uid, to: { kind: 'gardien', p: e } });
    damageGardien(s, e, atk(s, c));
    return;
  }
  ev(s, { t: 'attack', uid: c.uid, to: { kind: 'creature', uid: d.uid } });
  const a = atk(s, c) + bonus(s, c, d);
  const r = has(c, 'archer') ? 0 : atk(s, d) + bonus(s, d, c);
  if (bonus(s, c, d)) ev(s, { t: 'advantage', uid: c.uid });
  const dShield = d.shield;
  const dBefore = damageCreature(s, d, a, c.uid);
  if (!dShield && has(c, 'pietinement') && a > dBefore) damageGardien(s, e, a - dBefore);
  if (r > 0) {
    if (bonus(s, d, c)) ev(s, { t: 'advantage', uid: d.uid });
    const cShield = c.shield;
    damageCreature(s, c, r, d.uid);
    if (!cShield && CARDS[d.id].fx && CARDS[d.id].fx.onHit && hp(s, c) > 0) freeze(s, c);
  }
  if (!dShield && a > 0 && CARDS[c.id].fx && CARDS[c.id].fx.onHit && hp(s, d) > 0) freeze(s, d);
}

function endTurn(s) {
  const me = s.active;
  const pl = s.players[me];
  ev(s, { t: 'combat', p: me });
  for (let lane = 0; lane < LANES && s.winner === null; lane++) {
    const c = pl.lanes[lane];
    if (!c || c.asleep || has(c, 'mur')) continue;
    if (c.frozen) { ev(s, { t: 'frozenSkip', uid: c.uid }); continue; }
    const n = has(c, 'furie') ? 2 : 1;
    for (let k = 0; k < n && s.winner === null; k++) {
      if (!pl.lanes[lane] || pl.lanes[lane].uid !== c.uid) break;
      attackOnce(s, me, lane);
      cleanup(s);
    }
  }
  for (const c of creatures(s, me)) {
    c.tempAtk = 0;
    if (c.frozen && c.frozenAt < s.turn) c.frozen = false;
  }
  if (s.winner !== null) return;
  s.active = opp(me);
  startTurn(s);
}

function startTurn(s) {
  s.turn++;
  const me = s.active;
  const pl = s.players[me];
  pl.energyMax = Math.min(MAX_ENERGY, pl.energyMax + 1);
  pl.energy = pl.energyMax;
  pl.powerUsed = false;
  ev(s, { t: 'turn', p: me, turn: s.turn });
  draw(s, me);
  for (const c of creatures(s, me)) { c.asleep = false; c.moved = false; c.canEvolve = true; }
  for (const c of creatures(s, me)) {
    if (c.soin) for (const l of adjacent(c.lane)) { const n = pl.lanes[l]; if (n) healCreature(s, n, c.soin); }
    const fx = CARDS[c.id].fx;
    if (fx && fx.startTurn) runFx(s, me, fx.startTurn, { self: c });
  }
  cleanup(s);
}

// ---------- Vue d'un joueur (le jeu en ligne n'enverra que ça) ----------
export function viewFor(s, p) {
  const v = clone(s);
  const o = v.players[opp(p)];
  o.handCount = o.hand.length; o.hand = [];
  for (const pl of v.players) { pl.deckCount = pl.deck.length; pl.deck = []; }
  return v;
}
