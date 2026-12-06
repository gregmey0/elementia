// Interface d'Élémentia : menu, partie contre l'ordinateur, galerie, lecture audio.
import { CARDS, GARDIENS, DECKS, CARD_ORDER } from './cards.js';
import { newGame, listActions, apply, atk, hp, maxHp, bonus, canon } from './engine.js';
import { chooseAction } from './ai.js';
import { cardArt, gardienArt, cardBack, icon, ELEMENT_COLORS } from './art.js';

const $ = (sel, root = document) => root.querySelector(sel);
const app = $('#app');
const modal = $('#modal');
const ME = 0, AI = 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

// ---------- Préférences (mémorisées sur l'appareil) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem('elementia.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('elementia.' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
};
const prefs = Object.assign({ deck: 'braise-et-seve', gardien: 'ignis', difficulty: 'normal', level: 2, voice: false }, store.get('prefs', {}));
const stats = Object.assign({ wins: 0, losses: 0 }, store.get('stats', {}));
const savePrefs = () => store.set('prefs', prefs);

// ---------- Voix ----------
const speech = {
  ok: typeof window !== 'undefined' && 'speechSynthesis' in window,
  voice: null,
  pick() { const vs = speechSynthesis.getVoices(); this.voice = vs.find((v) => /^fr[-_]FR/i.test(v.lang)) || vs.find((v) => /^fr/i.test(v.lang)) || null; },
  say(text) {
    if (!this.ok) { toast('La lecture à voix haute n\'est pas disponible ici'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR'; u.rate = 0.95; if (this.voice) u.voice = this.voice;
    speechSynthesis.speak(u);
  },
};
if (speech.ok) { speech.pick(); speechSynthesis.onvoiceschanged = () => speech.pick(); }

// ---------- Mise en page selon l'écran ----------
function layout() {
  const W = innerWidth, H = innerHeight, portrait = H > W;
  const top = Math.round(Math.max(52, Math.min(96, H * (portrait ? 0.09 : 0.13))));
  const handW = portrait ? Math.min(W / 4.6, H * 0.12) : Math.max(56, Math.min(130, H * 0.17));
  const handH = handW / 0.716;
  const bottom = Math.round(portrait ? handH + 62 : Math.max(handH + 14, 92));
  const gap = Math.max(6, Math.min(16, H * 0.015));
  const boardH = H - top - bottom - 3 * gap - 8;
  let slotH = (boardH - gap) / 2;
  const slotW = Math.min(slotH * 0.78, (W - 6 * gap - 16) / 3);
  if (slotW < slotH * 0.72) slotH = slotW / 0.72;
  const r = document.documentElement.style;
  r.setProperty('--top-h', top + 'px');
  r.setProperty('--bottom-h', bottom + 'px');
  r.setProperty('--hand-w', handW + 'px');
  r.setProperty('--gap', gap + 'px');
  r.setProperty('--slot-h', slotH + 'px');
  r.setProperty('--slot-w', slotW + 'px');
}
addEventListener('resize', layout);
layout();

// ---------- Petites fenêtres ----------
let toastTimer = null;
function toast(msg, ms = 1400) {
  const t = $('#toast');
  t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}
function openModal(html, { closeOnBackdrop = true } = {}) {
  modal.innerHTML = html; modal.classList.remove('hidden');
  modal.onclick = (e) => {
    if (closeOnBackdrop && e.target === modal) closeModal();
    const b = e.target.closest('[data-m]');
    if (b && modalHandlers[b.dataset.m]) modalHandlers[b.dataset.m](b);
  };
}
function closeModal() { modal.classList.add('hidden'); modal.innerHTML = ''; modalHandlers = {}; }
let modalHandlers = {};

// ---------- Cartes ----------
const KW = {
  rapide: ['Rapide', 'attaque dès le tour où elle est posée'],
  bouclier: ['Bouclier', 'ignore les premiers dégâts reçus'],
  vol: ['Vol', 'frappe le Gardien adverse, sauf si la créature d\'en face vole aussi'],
  archer: ['Archer', 'attaque sans subir de riposte'],
  pietinement: ['Piétinement', 'les dégâts en trop vont au Gardien'],
  furie: ['Furie', 'attaque deux fois par tour'],
  camouflage: ['Camouflage', 'les sorts adverses ne peuvent pas la viser'],
  mur: ['Mur', 'n\'attaque pas'],
};
const TYPE_NAME = { creature: 'Créature', evolution: 'Évolution', spell: 'Sort', special: 'Spéciale', token: 'Jeton' };
const EVO_BASES = new Set(Object.values(CARDS).map((c) => c.evolvesFrom).filter(Boolean));
const elStyle = (el) => { const [l, d] = ELEMENT_COLORS[el] || ELEMENT_COLORS.Neutre; return `--el-light:${l};--el-dark:${d}`; };

function kwIcons(list, soin) {
  return list.filter((k) => k !== 'mur').map((k) => icon(k)).join('') + (soin ? icon('soin') : '');
}
function cardFace(def, { cls = '', c = null, s = null, attrs = '' } = {}) {
  const isCreature = def.atk !== undefined;
  const board = cls.includes('board');
  let a = def.atk, h = def.hp, hurt = false, up = false, upA = false, kws = def.kw || [];
  if (c && s) {
    a = atk(s, c); h = hp(s, c); hurt = c.damage > 0; up = maxHp(s, c) > def.hp; upA = a > def.atk;
    kws = c.kw.filter((k) => k !== 'bouclier' || c.shield);
  }
  const els = c ? c.elements : def.elements || [];
  const elemLabel = def.id === 'chimere-des-trois-elements' ? 'Feu, Eau et Plante' : (c && c.elements.length === 1 && c.elements[0] !== def.element ? c.elements[0] : def.element);
  let text = '';
  if (cls.includes('big')) {
    const style = def.style && !['—', 'Neutre'].includes(def.style) ? ' · ' + def.style : '';
    const rar = def.rarity && def.rarity !== '—' ? ' · ' + def.rarity : '';
    text = `<div class="text"><span class="type">${TYPE_NAME[def.type]} · ${elemLabel}${style}${rar}</span>`
      + (def.kw || []).filter((k) => KW[k]).map((k) => `<div class="kwline">${icon(k)} ${KW[k][0]} : ${KW[k][1]}</div>`).join('')
      + (def.soin ? `<div class="kwline">${icon('soin')} Soin ${def.soin} : au début de ton tour, soigne ses voisines</div>` : '')
      + (def.text && def.text !== '—' ? `<div>${esc(def.text)}</div>` : '<div>Pas de pouvoir spécial : elle compte sur sa force.</div>') + '</div>';
  }
  const status = c ? (c.asleep ? icon('sommeil') : '') + (c.frozen ? icon('gel') : '') : '';
  let adv = '';
  if (board && c && s && s.level >= 2) {
    const o = s.players[1 - c.owner].lanes[c.lane];
    if (o && bonus(s, c, o)) adv = '<div class="adv">+2</div>';
  }
  const classes = ['card', cls];
  if (c) { if (c.asleep) classes.push('asleep'); if (c.frozen) classes.push('frozen'); if (c.shield) classes.push('shielded'); }
  return `<div class="${classes.join(' ')}" style="${elStyle(els.length === 1 ? els[0] : def.element)}" ${attrs}>`
    + (board ? '' : `<div class="cost">${def.cost}</div><div class="name">${esc(def.name)}</div>`)
    + `<div class="art">${cardArt(def)}</div>`
    + (def.type === 'evolution' ? '<div class="ribbon">Évolution</div>' : '')
    + (EVO_BASES.has(def.id) ? `<svg class="star" viewBox="0 0 24 24"><path d="M12 2 L14.6 9 L22 9.3 L16.2 14 L18.2 21.4 L12 17.2 L5.8 21.4 L7.8 14 L2 9.3 L9.4 9Z" fill="#ffd166" stroke="#3b2b2b" stroke-width="1.6" stroke-linejoin="round"/></svg>` : '')
    + (isCreature
      ? `<div class="stat atk ${upA ? 'up' : ''}">${icon('epee')}<span>${a}</span></div><div class="stat hp ${hurt ? 'hurt' : (up ? 'up' : '')}">${icon('coeur')}<span>${h}</span></div><div class="kws">${kwIcons(kws, def.soin)}</div>`
      : `<div class="tag">${def.type === 'spell' ? 'Sort' : 'Spécial'}</div>`)
    + (status ? `<div class="status">${status}</div>` : '') + adv + text + '</div>';
}

// ---------- Menu ----------
function showMenu() {
  G.s = null;
  const decks = Object.values(DECKS);
  const elIcons = (d) => d.elements.split(' + ').map((e) => icon(e, 28)).join('');
  app.innerHTML = `<div class="menu">
    <h1>Élémentia</h1>
    <p class="tagline">Feu, Eau, Plante : place tes créatures, protège ton Gardien !</p>
    <div class="panel"><h2>Ton deck</h2><div class="row">${decks.map((d) => `<button class="deck-tile ${prefs.deck === d.id ? 'on' : ''}" data-act="deck" data-id="${d.id}"><span class="els">${elIcons(d)}</span><span><b>${d.name}</b><small>${esc(d.description)}</small></span></button>`).join('')}</div></div>
    <div class="panel"><h2>Ton Gardien</h2><div class="row">${Object.values(GARDIENS).map((g) => `<button class="gard-tile ${prefs.gardien === g.id ? 'on' : ''}" data-act="gardien" data-id="${g.id}"><div class="pic">${gardienArt(g.id)}</div>${g.name}<span class="rec">${DECKS[prefs.deck].gardien === g.id ? 'conseillé' : ''}</span></button>`).join('')}</div>
      <p style="margin:8px 0 0;font-size:14px">${esc(GARDIENS[prefs.gardien].name)} : ${esc(GARDIENS[prefs.gardien].text)} <button class="opt" style="padding:4px 10px" data-act="say-gardien">${icon('son', 18)}</button></p></div>
    <div class="panel"><h2>Réglages</h2><div class="row">
      <button class="opt ${prefs.difficulty === 'facile' ? 'on' : ''}" data-act="diff" data-v="facile">Ordinateur facile</button>
      <button class="opt ${prefs.difficulty === 'normal' ? 'on' : ''}" data-act="diff" data-v="normal">Ordinateur normal</button>
      <button class="opt ${prefs.level === 1 ? 'on' : ''}" data-act="level" data-v="1">Règles niveau 1</button>
      <button class="opt ${prefs.level === 2 ? 'on' : ''}" data-act="level" data-v="2">Règles niveau 2</button>
      <button class="opt ${prefs.voice ? 'on' : ''}" data-act="voice">${icon('son', 18)} Lire les cartes de l'ordinateur</button>
    </div></div>
    <div class="actions"><button class="btn main" data-act="play">Jouer contre l'ordinateur</button></div>
    <div class="actions">
      <button class="btn" data-act="gallery">Voir les cartes</button>
      <button class="btn" data-act="rules">Règles</button>
      <button class="btn" disabled title="Bientôt">Jouer en ligne (bientôt)</button>
      <button class="btn" data-act="fullscreen">Plein écran</button>
    </div>
    <p class="stats">Victoires : ${stats.wins} · Défaites : ${stats.losses}</p>
  </div>`;
}

// ---------- Règles ----------
function showRules() {
  openModal(`<div class="sheet rules"><h2>Les règles d'Élémentia</h2>
    <p>Chaque joueur a un <b>Gardien à 20 PV</b>. Le premier qui fait tomber le Gardien adverse à 0 gagne.</p>
    <h3>Ton tour</h3>
    <ol><li>Tu gagnes 1 énergie de plus qu'au tour d'avant (6 au maximum) et tu pioches une carte.</li>
    <li>Tu poses des créatures dans tes couloirs libres et tu lances des sorts, tant que ton énergie le permet.</li>
    <li>Quand tu appuies sur <b>Fin du tour</b>, tes créatures réveillées attaquent tout droit, de gauche à droite.</li></ol>
    <h3>Le combat</h3>
    <ul><li>Si une créature est en face, les deux se frappent en même temps (c'est la riposte).</li>
    <li>Si le couloir d'en face est vide, les dégâts vont au Gardien adverse.</li>
    <li>Une créature posée ce tour-ci dort : elle attaquera au tour suivant (sauf si elle est Rapide).</li></ul>
    <h3>Niveau 2</h3>
    <ul><li><b>Triangle</b> : le Feu bat la Plante, la Plante bat l'Eau, l'Eau bat le Feu : +2 dégâts (le badge « +2 » vert le montre).</li>
    <li><b>Déplacer</b> : touche une de tes créatures, puis « Déplacer » (1 énergie, une fois par tour).</li>
    <li><b>Évolutions</b> : une créature à étoile qui a survécu à un tour adverse peut recevoir sa carte Évolution.</li>
    <li><b>Pouvoir du Gardien</b> : 2 énergie, une fois par tour.</li></ul>
    <p>Touche une carte pour la voir en grand et l'écouter.</p>
    <button class="btn main close" data-m="close">Compris !</button></div>`);
  modalHandlers = { close: closeModal };
}

// ---------- Galerie ----------
function showGallery(tab = 'decks') {
  const tile = (id) => `<div>${cardFace(CARDS[id], { attrs: `data-act="zoom-card" data-id="${id}"` })}</div>`;
  let body = '';
  if (tab === 'decks') {
    for (const d of Object.values(DECKS)) {
      body += `<h2>${esc(d.name)} — ${esc(d.description)}</h2><div class="grid">${d.cards.map(([id, n]) => `<div>${cardFace(CARDS[id], { attrs: `data-act="zoom-card" data-id="${id}"` })}<div class="count">× ${n}</div></div>`).join('')}</div>`;
    }
    body += `<h2>Gardiens</h2><div class="grid">${Object.values(GARDIENS).map((g) => `<button class="gard-tile" data-act="zoom-gardien" data-id="${g.id}"><div class="pic">${gardienArt(g.id)}</div>${g.name}</button>`).join('')}</div>`;
  } else {
    for (const el of ['Feu', 'Eau', 'Plante', 'Neutre']) {
      const ids = CARD_ORDER.filter((id) => CARDS[id].element === el && ['creature', 'evolution', 'spell'].includes(CARDS[id].type));
      body += `<h2>${el} (${ids.length})</h2><div class="grid">${ids.map(tile).join('')}</div>`;
    }
  }
  app.innerHTML = `<div class="gallery"><div class="head"><button class="btn" data-act="back">← Menu</button>
    <button class="opt ${tab === 'decks' ? 'on' : ''}" data-act="gtab" data-v="decks">Decks de départ</button>
    <button class="opt ${tab === 'all' ? 'on' : ''}" data-act="gtab" data-v="all">Toutes les cartes</button></div>${body}</div>`;
}

function zoomCard(def, { c = null, s = null, actions = [] } = {}) {
  let live = '';
  if (c && s) {
    const lines = [];
    lines.push(`Attaque ${atk(s, c)}${c.tempAtk ? ` (dont +${c.tempAtk} ce tour)` : ''} · Points de vie ${hp(s, c)} / ${maxHp(s, c)}`);
    if (c.asleep) lines.push('Elle dort : elle attaquera au prochain tour.');
    if (c.frozen) lines.push('Gelée : elle n\'attaquera pas à son prochain tour.');
    if (c.shield) lines.push('Son bouclier bloquera les prochains dégâts.');
    if (c.elements.length === 1 && c.elements[0] !== def.element) lines.push('Élément choisi : ' + c.elements[0]);
    live = `<div class="live">${lines.join('<br>')}</div>`;
  }
  openModal(`<div class="zoom">${cardFace(def, { cls: 'big', c, s })}<div class="side">${live}
    <button data-m="say">${icon('son')} Écouter</button>
    ${actions.map((a, i) => `<button class="go" data-m="act" data-i="${i}">${a.label}</button>`).join('')}
    <button data-m="close">Fermer</button></div></div>`);
  modalHandlers = { say: () => speech.say(def.audio), close: closeModal, act: (b) => { closeModal(); actions[+b.dataset.i].run(); } };
}
function zoomGardien(id) {
  const g = GARDIENS[id];
  openModal(`<div class="sheet" style="text-align:center;max-width:360px"><div style="width:160px;height:160px;margin:0 auto">${gardienArt(id)}</div>
    <h2 style="margin:4px 0">${g.name}</h2><p>${g.element} · ${g.style}</p><p><b>Pouvoir (2 énergie, une fois par tour) :</b> ${esc(g.text)}</p>
    <div class="choices"><button data-m="say">${icon('son')} Écouter</button><button data-m="close">Fermer</button></div></div>`);
  modalHandlers = { say: () => speech.say(g.audio), close: closeModal };
}

// ---------- Partie ----------
const G = { s: null, busy: false, sel: null, pick: {}, seen: new Set(), aiDeck: null };
const ORDER = { card: ['lane', 'target', 'toLane', 'choice'], move: ['to'], power: ['target'] };

function startGame() {
  const others = Object.keys(DECKS).filter((d) => d !== prefs.deck);
  G.aiDeck = others[Math.floor(Math.random() * others.length)];
  G.s = newGame({ decks: [prefs.deck, G.aiDeck], gardiens: [prefs.gardien, DECKS[G.aiDeck].gardien], names: ['Toi', 'Ordinateur'], level: prefs.level });
  G.busy = false; G.sel = null; G.pick = {}; G.seen = new Set();
  renderGame();
  if (G.s.active === AI) { toast('L\'ordinateur commence'); runAI(); } else toast('Tu commences !');
}

function selActions() {
  if (!G.sel || !G.s) return [];
  const acts = listActions(G.s);
  if (G.sel.mode === 'card') return acts.filter((a) => a.type === 'play' && a.uid === G.sel.uid);
  if (G.sel.mode === 'move') return acts.filter((a) => a.type === 'move' && a.lane === G.sel.lane);
  return acts.filter((a) => a.type === 'power');
}
function selState() {
  const rem = selActions().filter((a) => Object.entries(G.pick).every(([k, v]) => canon(a[k]) === canon(v)));
  const next = ORDER[G.sel.mode].find((k) => G.pick[k] === undefined && rem.some((a) => a[k] !== undefined));
  return { rem, next };
}
function keyOf(param, v) {
  if (param === 'lane' || param === 'toLane' || param === 'to') return `s-${ME}-${v}`;
  if (param === 'target') return v.kind === 'gardien' ? `g-${v.p}` : `s-${v.p}-${v.lane}`;
  return null;
}
function candidates() {
  if (!G.sel) return new Set();
  const { rem, next } = selState();
  if (!next || next === 'choice') return new Set();
  return new Set(rem.map((a) => keyOf(next, a[next])));
}
function myTurn() { return G.s && G.s.winner === null && G.s.active === ME && !G.busy; }

const TARGET_MSG = {
  enemyCreature: 'Touche une créature adverse', ownCreature: 'Touche une de tes créatures', anyCreature: 'Touche une créature',
  creatureOrEnemyGardien: 'Touche une créature ou le Gardien adverse', ownCreatureOrGardien: 'Touche une de tes créatures ou ton Gardien',
  ownFreeLane: 'Touche un de tes couloirs libres', enemyCreatureMovable: 'Touche la créature adverse à pousser',
  enemyCreatureWithNeighbor: 'Touche une créature adverse',
};
function selBar() {
  if (!G.sel || !myTurn()) return '';
  const { next } = selState();
  let msg = '', name = '', audio = '', go = '';
  if (G.sel.mode === 'card') {
    const h = G.s.players[ME].hand.find((x) => x.uid === G.sel.uid);
    const d = CARDS[h.id]; name = d.name; audio = d.audio;
    const fx = d.fx && (d.fx.spell || d.fx.onPlay);
    if (next === 'lane') msg = d.type === 'evolution' ? 'Touche la créature qui évolue' : 'Touche un de tes couloirs libres';
    else if (next === 'target') msg = TARGET_MSG[fx && fx.target] || 'Choisis une cible';
    else if (next === 'toLane') msg = 'Touche le couloir d\'arrivée';
    else { msg = `Lancer ${d.name} ?`; go = '<button class="go" data-act="cast">Lancer</button>'; }
  } else if (G.sel.mode === 'move') {
    msg = 'Touche le couloir où aller';
  } else {
    const g = GARDIENS[G.s.players[ME].gardien];
    name = g.name; audio = g.audio;
    msg = TARGET_MSG[g.power.target] || 'Choisis une cible';
  }
  return `<div class="selbar">${esc(msg)} ${go}${audio ? `<button data-act="say" data-text="${esc(audio)}">${icon('son', 18)}</button>` : ''}<button data-act="cancel">Annuler</button></div>`;
}

function gardienHTML(s, p, cand) {
  const pl = s.players[p];
  const g = GARDIENS[pl.gardien];
  const canPower = p === ME && myTurn() && listActions(s).some((a) => a.type === 'power');
  const power = p === ME && s.level >= 2
    ? `<button class="power-btn ${G.sel && G.sel.mode === 'power' ? 'active' : ''}" data-act="power" ${canPower ? '' : 'disabled'}>Pouvoir<br>2 ${icon('energie', 14)}</button>` : '';
  const key = `g-${p}`;
  return `<div class="gardien ${cand.has(key) ? 'cand' : ''}" id="g${p}" data-act="gardien" data-p="${p}">
    <div class="pic">${gardienArt(pl.gardien)}</div>
    <div class="info"><span class="gname">${esc(g.name)}</span><span class="life ${pl.hp <= 6 ? 'low' : ''}">${icon('coeur', 20)}<span>${Math.max(0, pl.hp)}</span></span></div>${power}</div>`;
}
function energyHTML(pl) {
  let pips = '';
  for (let k = 0; k < Math.max(pl.energyMax, pl.energy); k++) pips += `<span class="pip ${k < pl.energy ? 'full' : ''}"></span>`;
  return `<div class="energy">${icon('energie', 20)}${pl.energy}/${pl.energyMax}<span class="pips">${pips}</span></div>`;
}

function renderGame() {
  const s = G.s;
  if (!s) return;
  const me = s.players[ME], op = s.players[AI];
  const cand = myTurn() ? candidates() : new Set();
  const playable = new Set(myTurn() ? listActions(s).filter((a) => a.type === 'play').map((a) => a.uid) : []);
  const slot = (p, lane) => {
    const c = s.players[p].lanes[lane];
    const key = `s-${p}-${lane}`;
    const fresh = c && !G.seen.has(c.uid) ? 'appear' : '';
    const inner = c ? cardFace(CARDS[c.id], { cls: `board ${fresh}`, c, s, attrs: `data-uid="${c.uid}"` }) : '';
    return `<div class="slot ${cand.has(key) ? 'cand' : ''}" data-act="slot" data-p="${p}" data-lane="${lane}">${inner}</div>`;
  };
  const hand = me.hand.map((h) => cardFace(CARDS[h.id], {
    cls: [playable.has(h.uid) ? 'playable' : (myTurn() ? 'unplayable' : ''), G.sel && G.sel.uid === h.uid ? 'selected' : ''].join(' '),
    attrs: `data-act="hand" data-uid="${h.uid}"`,
  })).join('');
  const backs = Array.from({ length: op.hand.length }, () => `<div class="card-back">${cardBack()}</div>`).join('');
  app.innerHTML = `<div class="game">
    <div class="bar top">${gardienHTML(s, AI, cand)}${energyHTML(op)}<div class="opp-hand">${backs}<span class="opp-count">${op.hand.length} cartes en main</span></div>
      <div class="deckcount">Pioche<br>${op.deck.length}</div><button class="iconbtn" data-act="gmenu" aria-label="Menu">☰</button></div>
    <div class="board-wrap"><div class="board">${[0, 1, 2].map((l) => slot(AI, l)).join('')}${[0, 1, 2].map((l) => slot(ME, l)).join('')}</div></div>
    <div class="bar bottom">${gardienHTML(s, ME, cand)}<div class="hand">${hand}</div>${energyHTML(me)}
      <button class="end-btn ${myTurn() && !listActions(s).some((a) => a.type === 'play') ? 'pulse' : ''}" data-act="end" ${myTurn() ? '' : 'disabled'}>${G.s.active === ME || G.s.winner !== null ? 'Fin du tour' : 'Tour adverse…'}</button></div>
    ${selBar()}</div>`;
  for (const pl of s.players) for (const c of pl.lanes) if (c) G.seen.add(c.uid);
  fitHand();
}
// Les cartes en main se chevauchent quand elles ne tiennent pas.
function fitHand() {
  const h = app.querySelector('.hand');
  if (!h) return;
  const cards = h.querySelectorAll('.card');
  const n = cards.length;
  if (n < 2) return;
  const w = cards[0].getBoundingClientRect().width;
  const need = n * w + (n - 1) * 4;
  const avail = h.clientWidth - 8;
  const ov = need > avail ? Math.min(w * 0.6, (need - avail) / (n - 1)) : 0;
  cards.forEach((c, i) => { if (i) c.style.marginLeft = `-${ov}px`; });
  h.style.justifyContent = ov ? 'flex-start' : '';
}

function cancelSel() { G.sel = null; G.pick = {}; renderGame(); }
function afterPick() {
  const { rem, next } = selState();
  if (!rem.length) { cancelSel(); return; }
  if (next === 'choice') {
    openModal(`<div class="sheet"><h3 style="margin-top:0">Quel élément pour ${esc(CARDS[G.s.players[ME].hand.find((h) => h.uid === G.sel.uid).id].name)} ?</h3>
      <div class="choices">${['Feu', 'Eau', 'Plante'].map((e) => `<button data-m="pick" data-v="${e}">${icon(e)} ${e}</button>`).join('')}</div></div>`);
    modalHandlers = { pick: (b) => { closeModal(); G.pick.choice = b.dataset.v; afterPick(); } };
    return;
  }
  if (!next) {
    const params = ORDER[G.sel.mode].filter((k) => rem[0][k] !== undefined);
    if (params.length === 0) { renderGame(); return; } // sort sans cible : on attend « Lancer »
    doAction(rem[0]);
    return;
  }
  renderGame();
}

async function doAction(a, by = ME) {
  G.busy = true; G.sel = null; G.pick = {};
  const prev = G.s;
  const next = apply(prev, a);
  if (by === ME) renderGameWith(prev);
  await animate(next.ev, prev);
  G.s = next;
  G.busy = false;
  renderGame();
  if (next.winner !== null) { await sleep(400); endGame(); return; }
  if (next.active === AI && by === ME) runAI();
}
function renderGameWith(s) { const keep = G.s; G.s = s; G.busy = true; renderGame(); G.s = keep; }

async function runAI() {
  G.busy = true;
  renderGame();
  await sleep(700);
  for (let guard = 0; guard < 60 && G.s.winner === null && G.s.active === AI; guard++) {
    const a = chooseAction(G.s, prefs.difficulty);
    if (a.type === 'play') {
      const h = G.s.players[AI].hand.find((x) => x.uid === a.uid);
      const d = CARDS[h.id];
      openModal(`<div class="flash">${cardFace(d, { cls: 'big' })}</div>`, { closeOnBackdrop: false });
      if (prefs.voice) speech.say(d.audio);
      await sleep(prefs.voice ? 1900 : 1200);
      closeModal();
    } else if (a.type === 'power') {
      toast(`${GARDIENS[G.s.players[AI].gardien].name} utilise son pouvoir`);
      await sleep(700);
    } else if (a.type === 'move') {
      toast('L\'ordinateur déplace une créature');
      await sleep(500);
    } else {
      toast('L\'ordinateur attaque !', 900);
      await sleep(600);
    }
    const prev = G.s;
    const next = apply(prev, a);
    G.busy = true;
    await animate(next.ev, prev);
    G.s = next;
    renderGame();
    if (next.winner !== null) break;
    await sleep(450);
  }
  G.busy = false;
  renderGame();
  if (G.s.winner !== null) { await sleep(400); endGame(); return; }
  toast('À toi de jouer !');
}

// Animations à partir des événements du moteur, jouées sur l'affichage précédent.
function elUid(uid) { return app.querySelector(`[data-uid="${uid}"]`); }
function floatOn(el, text, cls = '') {
  if (!el) return;
  const host = el.closest('.slot') || el;
  const f = document.createElement('div');
  f.className = 'float ' + cls; f.textContent = text;
  host.style.position = host.style.position || 'relative';
  host.appendChild(f);
  setTimeout(() => f.remove(), 950);
}
function flashClass(el, cls, ms = 450) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
function bumpNumber(el, sel, delta) {
  if (!el) return;
  const n = el.querySelector(sel);
  if (n) n.textContent = Math.max(0, (parseInt(n.textContent, 10) || 0) + delta);
}
async function animate(events, prevState) {
  for (const ev of events) {
    switch (ev.t) {
      case 'attack': {
        const a = elUid(ev.uid);
        const owner = prevState ? findOwner(prevState, ev.uid) : ME;
        flashClass(a, owner === ME ? 'lunge-up' : 'lunge-down', 340);
        await sleep(200);
        break;
      }
      case 'advantage': floatOn(elUid(ev.uid), '+2', 'adv'); break;
      case 'damage': { const t = elUid(ev.uid); flashClass(t, 'hit', 320); floatOn(t, '−' + ev.n); bumpNumber(t, '.hp span', -ev.n); await sleep(260); break; }
      case 'gdamage': { const g = $('#g' + ev.p); flashClass(g, 'hit', 320); floatOn(g, '−' + ev.n); bumpNumber(g, '.life > span', -ev.n); await sleep(320); break; }
      case 'heal': { const t = elUid(ev.uid); flashClass(t, 'glow-green'); floatOn(t, '+' + ev.n, 'heal'); bumpNumber(t, '.hp span', ev.n); await sleep(200); break; }
      case 'gheal': { const g = $('#g' + ev.p); flashClass(g, 'glow-green'); floatOn(g, '+' + ev.n, 'heal'); bumpNumber(g, '.life > span', ev.n); await sleep(250); break; }
      case 'shield': { const t = elUid(ev.uid); flashClass(t, 'glow-blue'); floatOn(t, 'Bouclier !', 'adv'); await sleep(260); break; }
      case 'freeze': { const t = elUid(ev.uid); flashClass(t, 'glow-blue'); floatOn(t, 'Gelé !', 'adv'); await sleep(260); break; }
      case 'frozenSkip': { floatOn(elUid(ev.uid), 'Gelé', 'adv'); await sleep(250); break; }
      case 'buff': flashClass(elUid(ev.uid), 'glow-green'); break;
      case 'death': { const t = elUid(ev.uid); if (t) t.classList.add('dying'); await sleep(380); break; }
      case 'bounce': { const t = elUid(ev.uid); if (t) t.classList.add('dying'); floatOn(t, 'Retour en main', 'adv'); await sleep(380); break; }
      case 'burn': toast(ev.p === ME ? 'Ta main est pleine : une carte est brûlée' : 'Main pleine : l\'ordinateur perd une carte'); await sleep(800); break;
      case 'fatigue': toast(ev.p === ME ? 'Ta pioche est vide : ton Gardien perd 2 PV' : 'Pioche vide : le Gardien adverse perd 2 PV'); await sleep(900); break;
      case 'power': flashClass($('#g' + ev.p), 'glow-green'); await sleep(200); break;
      default: break;
    }
  }
}
function findOwner(s, uid) {
  for (const pl of s.players) for (const c of pl.lanes) if (c && c.uid === uid) return c.owner;
  return ME;
}

function endGame() {
  const w = G.s.winner;
  if (w === ME) stats.wins++; else if (w === AI) stats.losses++;
  store.set('stats', stats);
  const title = w === ME ? 'Victoire !' : w === AI ? 'L\'ordinateur gagne' : 'Match nul';
  const msg = w === ME ? 'Bravo, ton Gardien a tenu bon !' : w === AI ? 'Pas de chance… On rejoue ?' : 'Les deux Gardiens sont tombés en même temps.';
  const g = w === AI ? G.s.players[AI].gardien : G.s.players[ME].gardien;
  openModal(`<div class="sheet endsheet"><div class="pic">${gardienArt(g)}</div><h2>${title}</h2><p>${msg}</p>
    <div class="choices"><button data-m="again" style="background:var(--gold)">Rejouer</button><button data-m="menu">Menu</button></div></div>`, { closeOnBackdrop: false });
  if (prefs.voice) speech.say(title);
  modalHandlers = { again: () => { closeModal(); startGame(); }, menu: () => { closeModal(); showMenu(); } };
}

function gameMenu() {
  openModal(`<div class="sheet" style="text-align:center"><h2 style="margin-top:0">Pause</h2><div class="choices" style="flex-direction:column">
    <button data-m="resume" style="background:var(--gold)">Reprendre</button><button data-m="rules">Règles</button>
    <button data-m="fs">Plein écran</button><button data-m="quit">Quitter la partie</button></div></div>`);
  modalHandlers = { resume: closeModal, rules: showRules, fs: () => { closeModal(); toggleFullscreen(); }, quit: () => { closeModal(); showMenu(); } };
}
function toggleFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => toast('Plein écran indisponible ici'));
  } catch { toast('Plein écran indisponible ici'); }
}

// ---------- Clics ----------
app.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  switch (act) {
    // menu
    case 'deck': prefs.deck = el.dataset.id; prefs.gardien = DECKS[prefs.deck].gardien; savePrefs(); showMenu(); break;
    case 'gardien':
      if (!G.s) { prefs.gardien = el.dataset.id; savePrefs(); showMenu(); break; }
      onGardien(+el.dataset.p); break;
    case 'say-gardien': speech.say(GARDIENS[prefs.gardien].audio); break;
    case 'diff': prefs.difficulty = el.dataset.v; savePrefs(); showMenu(); break;
    case 'level': prefs.level = +el.dataset.v; savePrefs(); showMenu(); break;
    case 'voice': prefs.voice = !prefs.voice; savePrefs(); showMenu(); if (prefs.voice) speech.say('La lecture à voix haute est activée.'); break;
    case 'play': startGame(); break;
    case 'gallery': showGallery(); break;
    case 'gtab': showGallery(el.dataset.v); break;
    case 'back': showMenu(); break;
    case 'rules': showRules(); break;
    case 'fullscreen': toggleFullscreen(); break;
    case 'zoom-card': zoomCard(CARDS[el.dataset.id]); break;
    case 'zoom-gardien': zoomGardien(el.dataset.id); break;
    // partie
    case 'hand': onHand(+el.dataset.uid); break;
    case 'slot': onSlot(+el.dataset.p, +el.dataset.lane); break;
    case 'end': if (myTurn()) { G.sel = null; G.pick = {}; doAction({ type: 'endTurn' }); } break;
    case 'power':
      if (!myTurn()) break;
      if (G.sel && G.sel.mode === 'power') { cancelSel(); break; }
      G.sel = { mode: 'power' }; G.pick = {}; afterPick(); break;
    case 'cancel': cancelSel(); break;
    case 'cast': { const { rem } = selState(); if (rem.length) doAction(rem[0]); break; }
    case 'say': speech.say(el.dataset.text); break;
    case 'gmenu': gameMenu(); break;
    default: break;
  }
});

function onHand(uid) {
  const h = G.s.players[ME].hand.find((x) => x.uid === uid);
  if (!h) return;
  const canPlay = myTurn() && listActions(G.s).some((a) => a.type === 'play' && a.uid === uid);
  if (!canPlay) {
    const d = CARDS[h.id];
    const why = !myTurn() ? '' : d.cost > G.s.players[ME].energy ? ` Il te faut ${d.cost} énergie.` : d.type === 'evolution' ? ' Elle se pose sur sa forme de base, qui doit avoir survécu à un tour.' : ' Pas de place ou pas de cible pour l\'instant.';
    if (why) toast(why.trim(), 1800);
    zoomCard(d);
    return;
  }
  if (G.sel && G.sel.mode === 'card' && G.sel.uid === uid) { zoomCard(CARDS[h.id]); return; }
  G.sel = { mode: 'card', uid }; G.pick = {};
  afterPick();
}
function pickKey(key) {
  const { rem, next } = selState();
  const a = rem.find((x) => keyOf(next, x[next]) === key);
  if (!a) return false;
  G.pick[next] = a[next];
  afterPick();
  return true;
}
function onSlot(p, lane) {
  const key = `s-${p}-${lane}`;
  if (G.sel && myTurn() && candidates().has(key)) { pickKey(key); return; }
  const c = G.s.players[p].lanes[lane];
  if (G.sel) { cancelSel(); if (!c) return; }
  if (!c) return;
  const actions = [];
  if (p === ME && myTurn()) {
    const moves = listActions(G.s).filter((a) => a.type === 'move' && a.lane === lane);
    if (moves.length) {
      const free = CARDS[c.id].fx && CARDS[c.id].fx.freeMove;
      actions.push({ label: `Déplacer (${free ? 'gratuit' : '1 énergie'})`, run: () => { G.sel = { mode: 'move', lane }; G.pick = {}; afterPick(); } });
    }
  }
  zoomCard(CARDS[c.id], { c, s: G.s, actions });
}
function onGardien(p) {
  const key = `g-${p}`;
  if (G.sel && myTurn() && candidates().has(key)) { pickKey(key); return; }
  if (G.sel) cancelSel();
  zoomGardien(G.s.players[p].gardien);
}

// ---------- Démarrage ----------
showMenu();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
// Pour les tests automatiques.
window.__elementia = { G, startGame, showMenu, prefs };
