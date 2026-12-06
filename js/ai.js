// Adversaire ordinateur : il essaie chaque coup avec le moteur, simule la fin de son tour
// et la riposte immédiate de l'adversaire, puis garde le coup qui donne le meilleur plateau.
import { CARDS } from './cards.js';
import { listActions, apply, atk, hp, has, START_HP } from './engine.js';

function creatureValue(s, c) {
  let v = atk(s, c) * 1.5 + hp(s, c);
  if (has(c, 'vol')) v += 2;
  if (has(c, 'archer')) v += 1.5;
  if (has(c, 'furie')) v += atk(s, c);
  if (has(c, 'pietinement')) v += 0.5;
  if (has(c, 'camouflage')) v += 0.5;
  if (c.shield) v += 1.5;
  v += (c.soin || 0) * 1.2;
  if (c.frozen) v -= atk(s, c) * 0.8;
  return v;
}

export function evaluate(s, me) {
  if (s.winner === me) return 1e6;
  if (s.winner === 1 - me) return -1e6;
  if (s.winner === 'draw') return -1e5;
  const a = s.players[me], b = s.players[1 - me];
  let v = 0;
  // Un Gardien bas vaut plus cher à protéger.
  const hpVal = (x) => x * 2 + (x <= 6 ? (6 - x) * -3 : 0);
  v += hpVal(a.hp) - hpVal(b.hp);
  for (const c of a.lanes) if (c) v += creatureValue(s, c);
  for (const c of b.lanes) if (c) v -= creatureValue(s, c);
  v += a.hand.length * 0.8 - b.hand.length * 0.4;
  // Une évolution prête en main vaut un bonus.
  for (const h of a.hand) {
    const d = CARDS[h.id];
    if (d.type === 'evolution' && a.lanes.some((c) => c && c.id === d.evolvesFrom)) v += 1.5;
  }
  return v;
}

// Valeur d'un état pour « me » si l'on termine le tour maintenant et que l'adversaire attaque sans jouer.
function lookahead(s, me) {
  if (s.winner !== null) return evaluate(s, me);
  let t = apply(s, { type: 'endTurn' }, { check: false });
  if (t.winner === null) t = apply(t, { type: 'endTurn' }, { check: false });
  return evaluate(t, me);
}

// Renvoie la prochaine action de l'ordinateur pour l'état s (c'est forcément son tour).
export function chooseAction(s, level = 'normal', rnd = Math.random) {
  const me = s.active;
  const actions = listActions(s).filter((a) => a.type !== 'endTurn');
  if (!actions.length) return { type: 'endTurn' };
  const base = lookahead(s, me);
  const scored = [];
  for (const a of actions) {
    const s2 = apply(s, a, { check: false });
    scored.push({ a, v: lookahead(s2, me) });
  }
  scored.sort((x, y) => y.v - x.v);
  if (level === 'facile') {
    // Joue souvent un coup correct mais pas le meilleur, et s'arrête parfois trop tôt.
    if (rnd() < 0.25) return { type: 'endTurn' };
    const ok = scored.filter((x) => x.v > base - 1);
    if (!ok.length) return { type: 'endTurn' };
    return ok[Math.floor(rnd() * Math.min(ok.length, 4))].a;
  }
  return scored[0].v > base + 0.01 ? scored[0].a : { type: 'endTurn' };
}
