// The Glass Orchard — a complete roguelike deckbuilder in one sitting.
// Climb thirteen rows of a haunted orchard, prune what hunts you, graft new
// cards onto your deck, and face the First Tree. Keyboard + mouse, offline.
import { CARDS, STARTER_DECK, ENEMIES, ENCOUNTERS, RELICS, POTIONS, EVENTS, NODE_META, cardDef, rarityLabel } from './data.js';
import { iconSVG, cardArt, creatureSVG, heroSVG, orchardBackdrop } from './art.js';

const app = document.getElementById('app');
const fxLayer = document.getElementById('fx');
const params = new URLSearchParams(location.search);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- seeded randomness (a run is reproducible from its seed) ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
let rng = mulberry32(1);
const ri = n => Math.floor(rng() * n);
const pick = a => a[ri(a.length)];
function shuffle(a) { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = ri(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; }

// ---------- sound: tiny WebAudio plucks, no files ----------
let audio = null, muted = false;
function tone(freq, dur = .14, type = 'triangle', gain = .07, slide = 0) {
  if (muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur + .02);
  } catch { /* sound is a garnish, never a gate */ }
}
const sfx = {
  card: () => tone(620, .1, 'triangle', .05, 240),
  hit: () => { tone(150, .16, 'sawtooth', .06, -70); tone(1180, .2, 'sine', .045, -500); },
  block: () => tone(240, .14, 'sine', .07, 60),
  gold: () => { tone(1320, .1, 'sine', .05); setTimeout(() => tone(1760, .14, 'sine', .05), 70); },
  hurt: () => tone(110, .22, 'sawtooth', .08, -40),
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, .3, 'triangle', .06), i * 110)),
  click: () => tone(440, .06, 'sine', .035),
};

// ---------- run state ----------
let G = null;
let ui = { screen: 'title', selected: -1, modal: null, log: [], reward: null, shop: null, event: null, toast: '' };

function newRun(seed) {
  rng = mulberry32(seed);
  G = {
    seed, hp: 72, maxhp: 72, gold: 99, floor: -1, nodeId: null,
    deck: STARTER_DECK.map(id => ({ id, up: false })),
    relics: [], potions: ['fire'], map: buildMap(), combat: null,
    stats: { kills: 0, cardsPlayed: 0, damage: 0, goldEarned: 0, turns: 0 },
    visited: [], startedAt: Date.now(),
  };
  ui = { screen: 'map', selected: -1, modal: null, log: ['The gate closes behind you. The orchard is listening.'], reward: null, shop: null, event: null, toast: '' };
  save();
}

function buildMap() {
  const rows = [];
  const kinds = ['battle','battle','battle','event','battle','elite','battle','shop','battle','treasure'];
  for (let r = 0; r < 12; r++) {
    const n = r === 0 ? 3 : 3 + ri(2);
    const row = [];
    for (let i = 0; i < n; i++) {
      let kind = pick(kinds);
      if (r === 0) kind = 'battle';
      if (r === 5 && i === 1) kind = 'treasure';
      if (r === 10) kind = i % 2 ? 'elite' : 'battle';
      if (r === 11) kind = 'rest';
      if (r === 4 && i === 0) kind = 'rest';
      if (r === 7 && i === n - 1) kind = 'shop';
      row.push({ id: `n${r}-${i}`, row: r, col: i, cols: n, kind, next: [], jitter: (rng() - .5) * 26 });
    }
    rows.push(row);
  }
  rows.push([{ id: 'boss', row: 12, col: 0, cols: 1, kind: 'boss', next: [], jitter: 0 }]);
  for (let r = 0; r < 12; r++) {
    const cur = rows[r], nxt = rows[r + 1];
    cur.forEach((node, i) => {
      const centre = Math.round(i / Math.max(1, cur.length - 1) * (nxt.length - 1));
      const targets = new Set([centre]);
      if (nxt.length > 1 && rng() < .75) targets.add(Math.min(nxt.length - 1, Math.max(0, centre + (rng() < .5 ? -1 : 1))));
      node.next = [...targets].map(j => nxt[j].id);
    });
    nxt.forEach((node, j) => { // nobody is stranded: adopt from the nearest column
      if (!cur.some(c => c.next.includes(node.id))) {
        const nearest = Math.round(j / Math.max(1, nxt.length - 1) * (cur.length - 1));
        cur[Math.min(cur.length - 1, nearest)].next.push(node.id);
      }
    });
  }
  return rows;
}
const allNodes = () => G.map.flat();
const nodeById = id => allNodes().find(n => n.id === id);
function reachable() {
  if (!G.nodeId) return G.map[0].map(n => n.id);
  return nodeById(G.nodeId)?.next || [];
}
const hasRelic = id => G.relics.includes(id);
function log(msg) { ui.log.unshift(msg); ui.log = ui.log.slice(0, 7); }
function save() { if (!params.get('shot')) try { localStorage.setItem('glass-orchard', JSON.stringify({ G, screen: ui.screen === 'combat' ? 'map' : ui.screen })); } catch {} }
function loadSave() { try { return JSON.parse(localStorage.getItem('glass-orchard')); } catch { return null; } }

// ---------- combat ----------
function startCombat(kind) {
  const row = G.floor;
  let ids;
  if (kind === 'boss') ids = ['boss'];
  else if (kind === 'elite') ids = pick(ENCOUNTERS.elite);
  else ids = pick(row < 3 ? ENCOUNTERS.early : row < 8 ? ENCOUNTERS.mid : ENCOUNTERS.late);
  const scale = 1 + row * .045 + (kind === 'elite' ? .18 : 0);
  G.combat = {
    kind, turn: 0, energy: 3, block: hasRelic('root') ? 8 : 0,
    strength: hasRelic('mirror') ? 1 : 0, thorns: hasRelic('thorn') ? 3 : 0,
    powers: [], firstAttack: true, weak: 0,
    drawPile: shuffle(G.deck), hand: [], discard: [], exhaust: [],
    enemies: ids.map((id, i) => {
      const e = ENEMIES[id], hp = Math.round(e.hp * (id === 'boss' ? 1 : scale));
      return { id, key: i, name: e.name, hue: e.hue, kindArt: e.kind, hp, maxhp: hp, block: 0,
        vuln: hasRelic('bell') ? 1 : 0, weak: 0, poison: 0, strength: 0, moveIdx: ri(e.moves.length), intent: null };
    }),
  };
  G.combat.enemies.forEach(rollIntent);
  ui.screen = 'combat'; ui.selected = -1;
  log(kind === 'boss' ? 'The First Tree opens its eyes.' : `${G.combat.enemies.map(e => e.name).join(' and ')} block the path.`);
  beginTurn(true);
}
function rollIntent(e) {
  const moves = ENEMIES[e.id].moves;
  e.intent = moves[e.moveIdx % moves.length];
  e.moveIdx++;
}
function drawCards(n) {
  const C = G.combat;
  for (let i = 0; i < n; i++) {
    if (!C.drawPile.length) { C.drawPile = shuffle(C.discard); C.discard = []; }
    if (!C.drawPile.length || C.hand.length >= 10) break;
    C.hand.push(C.drawPile.pop());
  }
}
function beginTurn(first = false) {
  const C = G.combat;
  C.turn++; G.stats.turns++;
  if (!first) C.block = 0;
  C.energy = 3 + (first && hasRelic('sun') ? 1 : 0);
  let extra = first && hasRelic('gloves') ? 1 : 0;
  for (const p of C.powers) {
    if (p.kind === 'blockTurn' || p.kind === 'cathedral') C.block += p.amount;
    if (p.kind === 'energyTurn') C.energy += p.amount;
    if (p.kind === 'heart') heal(3);
    if (p.kind === 'cathedral') extra += 1;
  }
  // Rot ticks before anyone gets to be clever.
  for (const e of C.enemies) if (e.hp > 0 && e.poison > 0) { hurtEnemy(e, e.poison, true); e.poison = Math.max(0, e.poison - 1); }
  drawCards(5 + extra);
  ui.selected = -1;
  checkCombatEnd();
}
function heal(n) { G.hp = Math.min(G.maxhp, G.hp + n); }
function hurtEnemy(e, amount, pierce = false) {
  let dmg = Math.max(0, Math.round(amount));
  if (!pierce) { const absorbed = Math.min(e.block, dmg); e.block -= absorbed; dmg -= absorbed; }
  e.hp -= dmg; G.stats.damage += dmg;
  if (e.hp <= 0 && !e.counted) { e.counted = true; G.stats.kills++; log(`${e.name} shatters into orchard light.`); }
  return dmg;
}
function hurtHero(amount) {
  const C = G.combat; let dmg = Math.max(0, Math.round(amount));
  const absorbed = Math.min(C.block, dmg); C.block -= absorbed; dmg -= absorbed;
  G.hp -= dmg; if (dmg) sfx.hurt();
  return dmg;
}
function needsTarget(def) {
  return !def.all && (def.dmg || def.poison || def.vuln || def.weak || def.poisonDouble) &&
    !(def.weak && def.block && !def.dmg && !def.poison && G.combat.enemies.filter(e => e.hp > 0).length === 1);
}
function playCard(index, targetKey = null) {
  const C = G.combat, inst = C.hand[index];
  if (!inst) return;
  const def = cardDef(inst);
  if (def.cost > C.energy) { toast('Not enough Energy — the sun is only so generous.'); return; }
  const living = C.enemies.filter(e => e.hp > 0);
  if (needsTarget(def) && living.length > 1 && targetKey === null) { ui.selected = index; sfx.click(); render(); return; }
  const target = C.enemies.find(e => e.key === targetKey && e.hp > 0) || living[0];
  C.energy -= def.cost;
  C.hand.splice(index, 1);
  ui.selected = -1; G.stats.cardsPlayed++;
  const targets = def.all ? living : (target ? [target] : []);

  if (def.power) {
    if (def.power === 'strength') C.strength += def.amount;
    else if (def.power === 'heart') { C.strength += def.amount; C.powers.push({ kind: 'heart', amount: def.amount, name: def.name }); }
    else C.powers.push({ kind: def.power, amount: def.amount, name: def.name });
    sfx.block(); log(`${def.name} takes root.`);
  }
  if (def.dmg) {
    sfx.hit();
    for (let h = 0; h < (def.hits || 1); h++) for (const e of targets) {
      if (e.hp <= 0) continue;
      let dmg = def.dmg + C.strength + (C.firstAttack && hasRelic('shears') ? 6 : 0);
      if (C.weak) dmg = Math.floor(dmg * .75);
      if (e.vuln) dmg = Math.floor(dmg * 1.5);
      const dealt = hurtEnemy(e, dmg);
      floatText(dealt || 'blocked', e.key, dealt ? 'dmg' : 'blk');
    }
    C.firstAttack = false;
  }
  for (const e of targets) {
    if (def.poison) e.poison += def.poison;
    if (def.poisonDouble) e.poison *= 2;
    if (def.vuln) e.vuln += def.vuln;
    if (def.weak) e.weak += def.weak;
  }
  if (def.block) { C.block += def.block; sfx.block(); }
  if (def.blockFromHand) C.block += def.blockFromHand * (C.hand.length + 1);
  if (def.thorns) C.thorns += def.thorns;
  if (def.heal) heal(def.heal);
  if (def.energy) C.energy += def.energy;
  if (def.self) G.hp -= def.self;
  if (def.draw) drawCards(def.draw);
  if (!def.dmg && !def.power) sfx.card();
  log(`You play ${def.name}${def.up ? '' : ''}.`);
  (def.exhaust || def.power ? C.exhaust : C.discard).push(inst);
  if (!checkCombatEnd()) render();
}
function endTurn() {
  const C = G.combat;
  C.discard.push(...C.hand); C.hand = []; ui.selected = -1;
  for (const e of C.enemies) {
    if (e.hp <= 0) continue;
    e.block = 0;
    const m = e.intent;
    if (m.k === 'atk') {
      for (let h = 0; h < (m.hits || 1); h++) {
        let dmg = m.v + e.strength;
        if (e.weak) dmg = Math.floor(dmg * .75);
        const dealt = hurtHero(dmg);
        floatText(dealt || 'blocked', 'hero', dealt ? 'hurt' : 'blk');
        if (C.thorns && e.hp > 0) hurtEnemy(e, C.thorns);
      }
      log(`${e.name}: ${m.label}.`);
    } else if (m.k === 'def') { e.block += m.v; log(`${e.name} braces (${m.v} Block).`); }
    else if (m.k === 'buff') { e.strength += m.v; log(`${e.name} grows stronger.`); }
    else if (m.k === 'debuff') { C.weak += m.v; log(`${e.name} clouds your hands — Drowsy ${C.weak}.`); }
    e.vuln = Math.max(0, e.vuln - 1); e.weak = Math.max(0, e.weak - 1);
    rollIntent(e);
  }
  C.weak = Math.max(0, C.weak - 1);
  if (G.hp <= 0) return gameOver(false);
  if (!checkCombatEnd()) { beginTurn(); render(); }
}
function checkCombatEnd() {
  if (!G.combat || G.combat.enemies.some(e => e.hp > 0)) return false;
  const kind = G.combat.kind;
  if (hasRelic('kettle')) heal(4);
  G.combat = null; sfx.win();
  if (kind === 'boss') { gameOver(true); return true; }
  const base = kind === 'elite' ? 38 + ri(18) : 16 + ri(14);
  const gold = Math.round(base * (hasRelic('coin') ? 1.35 : 1));
  G.gold += gold; G.stats.goldEarned += gold;
  ui.reward = {
    gold, kind,
    cards: cardRewards(hasRelic('seed') ? 4 : 3, kind === 'elite'),
    relic: kind === 'elite' ? randomRelic() : null,
    potion: rng() < .45 ? pick(Object.keys(POTIONS)) : null,
    taken: false,
  };
  if (ui.reward.relic) gainRelic(ui.reward.relic);
  if (ui.reward.potion && G.potions.length < 3) G.potions.push(ui.reward.potion);
  ui.screen = 'reward'; save(); render();
  return true;
}
function cardRewards(n, elite = false) {
  const pool = Object.keys(CARDS).filter(id => CARDS[id].rarity !== 'starter');
  const out = [];
  while (out.length < n) {
    const roll = rng();
    const rarity = roll < (elite ? .22 : .08) ? 'rare' : roll < .48 ? 'uncommon' : 'common';
    const id = pick(pool.filter(x => CARDS[x].rarity === rarity));
    if (!out.some(c => c.id === id)) out.push({ id, up: rng() < .12 });
  }
  return out;
}
function randomRelic() { const left = Object.keys(RELICS).filter(id => !G.relics.includes(id)); return left.length ? pick(left) : null; }
function gainRelic(id) {
  if (!id || G.relics.includes(id)) return;
  G.relics.push(id);
  if (id === 'heart') { G.maxhp += 12; heal(12); }
  log(`Relic gained: ${RELICS[id].name}.`);
}
function gameOver(won) {
  ui.screen = 'end'; ui.won = won; G.combat = null;
  try { localStorage.removeItem('glass-orchard'); } catch {}
  render();
}
function toast(msg) { ui.toast = msg; render(); setTimeout(() => { if (ui.toast === msg) { ui.toast = ''; render(); } }, 2200); }
function floatText(text, who, cls) {
  requestAnimationFrame(() => {
    const el = document.querySelector(`[data-actor="${who}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect(), s = document.createElement('div');
    s.className = `float-num ${cls}`; s.textContent = text;
    s.style.left = `${r.left + r.width / 2 + (Math.random() * 50 - 25)}px`;
    s.style.top = `${r.top + 36}px`;
    fxLayer.appendChild(s); setTimeout(() => s.remove(), 1150);
  });
}

// ---------- rooms ----------
function enterNode(id) {
  const node = nodeById(id);
  if (!node || !reachable().includes(id)) return;
  G.nodeId = id; G.floor = node.row; G.visited.push(id); sfx.click();
  if (['battle', 'elite', 'boss'].includes(node.kind)) startCombat(node.kind);
  else if (node.kind === 'rest') ui.screen = 'rest';
  else if (node.kind === 'treasure') { ui.reward = { gold: 45, kind: 'treasure', cards: [], relic: randomRelic(), potion: pick(Object.keys(POTIONS)), taken: true }; G.gold += 45; gainRelic(ui.reward.relic); if (G.potions.length < 3) G.potions.push(ui.reward.potion); ui.screen = 'reward'; }
  else if (node.kind === 'event') { ui.event = pick(EVENTS); ui.screen = 'event'; }
  else if (node.kind === 'shop') { buildShop(); ui.screen = 'shop'; }
  save(); render();
}
function buildShop() {
  const discount = hasRelic('moth') ? .75 : 1;
  ui.shop = {
    cards: cardRewards(5).map(c => ({ ...c, price: Math.round(({common:48, uncommon:74, rare:128}[CARDS[c.id].rarity] + ri(16)) * discount), sold: false })),
    relic: randomRelic(), relicPrice: Math.round(165 * discount), relicSold: false,
    potion: pick(Object.keys(POTIONS)), potionPrice: Math.round(42 * discount), potionSold: false,
    removed: false, removePrice: Math.round(75 * discount),
  };
}
function applyEvent(fx) {
  if (fx.heal) heal(fx.heal);
  if (fx.gold) { G.gold += fx.gold; G.stats.goldEarned += fx.gold; }
  if (fx.hp) G.hp += fx.hp;
  if (fx.maxhp) G.maxhp += fx.maxhp;
  if (fx.relic) gainRelic(randomRelic());
  if (fx.upgrade) { const c = pick(G.deck.filter(x => !x.up)) || G.deck[0]; c.up = true; }
  if (fx.rare) G.deck.push({ id: pick(Object.keys(CARDS).filter(id => CARDS[id].rarity === 'rare')), up: false });
  if (fx.cards) for (let i = 0; i < fx.cards; i++) G.deck.push({ id: pick(Object.keys(CARDS).filter(id => CARDS[id].rarity === 'uncommon')), up: false });
  if (fx.shards) for (let i = 0; i < fx.shards; i++) G.deck.push({ id: 'shard', up: false });
  if (G.hp <= 0) return gameOver(false);
  ui.screen = 'map'; save(); render();
}

// ---------- rendering ----------
function topBar() {
  if (!G) return '';
  return `<header id="topbar">
    <div class="brand"><span class="brand-mark">✦</span> THE GLASS ORCHARD</div>
    <div class="vitals">
      <span class="vital hp" title="Health">♥ <b>${Math.max(0, G.hp)}</b><small>/${G.maxhp}</small></span>
      <span class="vital gold" title="Gold">◉ <b>${G.gold}</b></span>
      <span class="vital" title="Floor">Row <b>${Math.max(0, G.floor + 1)}</b><small>/13</small></span>
      <button class="chip" data-act="deck">Deck · ${G.deck.length}</button>
      <button class="chip" data-act="map-view">Map</button>
      <button class="chip" data-act="help">How to play</button>
      <button class="chip icon-chip" data-act="mute" title="Sound">${muted ? '♪̸' : '♪'}</button>
    </div>
    <div class="relic-row">${G.relics.map(id => `<span class="relic" title="${esc(RELICS[id].name)} — ${esc(RELICS[id].text)}">${iconSVG(RELICS[id].icon, 46)}</span>`).join('') || '<span class="relic-empty">no relics yet</span>'}</div>
  </header>`;
}
function cardHTML(inst, opts = {}) {
  const d = cardDef(inst);
  const playable = opts.playable !== false;
  return `<button class="card rarity-${d.rarity} type-${d.type.toLowerCase()} ${opts.selected ? 'selected' : ''} ${playable ? '' : 'unplayable'}"
      ${opts.act ? `data-act="${opts.act}" data-i="${opts.i}"` : ''} style="--hue:${d.hue}; ${opts.style || ''}"
      title="${esc(d.name)} — ${esc(d.text)}">
    <span class="cost">${d.cost}</span>
    <span class="card-name">${esc(d.name)}${inst.up ? '<i class="plus">+</i>' : ''}</span>
    ${cardArt(d)}
    <span class="card-type">${d.type} · ${rarityLabel(d.rarity)}</span>
    <span class="card-text">${esc(d.text)}</span>
    ${opts.key ? `<span class="card-key">${opts.key}</span>` : ''}
    ${opts.price ? `<span class="price ${G.gold < opts.price ? 'cant' : ''}">◉ ${opts.price}</span>` : ''}
  </button>`;
}
function statusPills(e) {
  const p = [];
  if (e.block) p.push(`<span class="pill block">⛨ ${e.block}</span>`);
  if (e.strength) p.push(`<span class="pill str">⚔ +${e.strength}</span>`);
  if (e.vuln) p.push(`<span class="pill vuln" title="Cracked: takes 50% more attack damage">◇ Cracked ${e.vuln}</span>`);
  if (e.weak) p.push(`<span class="pill weak" title="Drowsy: attacks deal 25% less">☾ Drowsy ${e.weak}</span>`);
  if (e.poison) p.push(`<span class="pill rot" title="Rot: damage each turn">❧ Rot ${e.poison}</span>`);
  if (e.thorns) p.push(`<span class="pill thorn">✜ Thorns ${e.thorns}</span>`);
  return p.length ? `<div class="pills">${p.join('')}</div>` : '';
}
function intentHTML(e) {
  const m = e.intent;
  if (m.k === 'atk') {
    let dmg = m.v + e.strength; if (e.weak) dmg = Math.floor(dmg * .75);
    return `<div class="intent atk" title="Intends to attack"><span class="intent-icon">⚔</span><b>${dmg}${m.hits ? `×${m.hits}` : ''}</b><small>${esc(m.label)}</small></div>`;
  }
  if (m.k === 'def') return `<div class="intent def"><span class="intent-icon">⛨</span><b>${m.v}</b><small>${esc(m.label)}</small></div>`;
  if (m.k === 'buff') return `<div class="intent buff"><span class="intent-icon">↑</span><b>+${m.v}</b><small>${esc(m.label)}</small></div>`;
  return `<div class="intent debuff"><span class="intent-icon">☾</span><b>${m.v}</b><small>${esc(m.label)}</small></div>`;
}
function hpBar(hp, max, block = 0) {
  const pct = Math.max(0, Math.min(100, hp / max * 100));
  return `<div class="hpbar"><i style="width:${pct}%"></i><span>${Math.max(0, hp)} / ${max}${block ? ` &nbsp;⛨ ${block}` : ''}</span></div>`;
}

function renderTitle() {
  const saved = loadSave();
  return `${orchardBackdrop()}
  <main class="title-screen">
    <div class="title-kicker">A ROGUELIKE DECKBUILDER · ONE ORCHARD · THIRTEEN ROWS</div>
    <h1>The Glass<br><em>Orchard</em></h1>
    <p class="title-sub">The fruit turned to glass. The trees learned your name.<br>
    You are the last pruner — build a deck of shears, sap and borrowed time, and cut your way to the First Tree.</p>
    <div class="title-actions">
      <button class="btn primary big" data-act="new">✦ &nbsp;Enter the orchard</button>
      ${saved?.G ? `<button class="btn big" data-act="continue">Continue · Row ${Math.max(1, saved.G.floor + 1)}</button>` : ''}
      <button class="btn big ghost" data-act="help">How to play</button>
    </div>
    <div class="title-cards">${['executioner','glassstorm','orchardheart'].map((id, i) =>
      cardHTML({ id, up: i === 1 }, { style: `transform:rotate(${(i - 1) * 7}deg) translateY(${Math.abs(i - 1) * 14}px)` })).join('')}</div>
    <div class="title-feats"><span>36 cards</span><i>✦</i><span>branching map</span><i>✦</i><span>elites &amp; relics</span><i>✦</i><span>shops · events · rest</span><i>✦</i><span>seeded runs</span></div>
  </main>`;
}

function nodePos(n) {
  const x = n.cols === 1 ? 620 : 320 + n.col * (600 / (n.cols - 1)) + n.jitter;
  const y = 716 - n.row * 54;
  return { x, y };
}
function renderMap() {
  const can = reachable();
  let edges = '';
  for (const n of allNodes()) for (const id of n.next) {
    const a = nodePos(n), b = nodePos(nodeById(id));
    const live = can.includes(id) && (G.nodeId === n.id || !G.nodeId);
    const done = G.visited.includes(n.id) && G.visited.includes(id);
    edges += `<path d="M${a.x} ${a.y} C ${a.x} ${a.y - 30}, ${b.x} ${b.y + 30}, ${b.x} ${b.y}" class="edge ${live ? 'live' : ''} ${done ? 'done' : ''}"/>`;
  }
  const nodes = allNodes().map(n => {
    const { x, y } = nodePos(n), meta = NODE_META[n.kind];
    const state = G.nodeId === n.id ? 'here' : G.visited.includes(n.id) ? 'visited' : can.includes(n.id) ? 'open' : 'far';
    return `<button class="map-node kind-${n.kind} ${state}" style="left:${x / 12.8}%;top:${y / 8}%"
      ${state === 'open' ? `data-act="node" data-id="${n.id}"` : 'disabled'} title="${meta.label} — row ${n.row + 1}">
      <span>${meta.icon}</span>${n.kind === 'boss' ? '<small>THE FIRST TREE</small>' : ''}</button>`;
  }).join('');
  return `${orchardBackdrop()}${topBar()}
  <main class="map-screen">
    <div class="map-head"><h2>Choose your row</h2><p>Every path prunes another. Elites guard relics; the orchard keeps the rest.</p></div>
    <div class="map-board"><svg class="map-edges" viewBox="0 0 1280 800" preserveAspectRatio="none">${edges}</svg>${nodes}</div>
    <aside class="map-legend">
      ${Object.entries(NODE_META).map(([k, m]) => `<span><i class="legend-dot kind-${k}">${m.icon}</i>${m.label}</span>`).join('')}
      <span class="seed">seed ${G.seed}</span>
    </aside>
  </main>`;
}

function renderCombat() {
  const C = G.combat;
  const enemies = C.enemies.map(e => e.hp <= 0
    ? `<div class="actor enemy dead" data-actor="${e.key}"><div class="shards">✦ ✧ ✦</div></div>`
    : `<div class="actor enemy ${ui.selected >= 0 ? 'targetable' : ''} ${e.id === 'boss' ? 'boss' : ''}" data-actor="${e.key}" data-act="target" data-i="${e.key}">
        ${intentHTML(e)}${creatureSVG(e.kindArt, e.hue)}
        <div class="actor-name">${esc(e.name)}</div>${hpBar(e.hp, e.maxhp, e.block)}${statusPills(e)}
      </div>`).join('');
  const hand = C.hand.map((inst, i) => {
    const d = cardDef(inst), mid = (C.hand.length - 1) / 2;
    return cardHTML(inst, { act: 'card', i, key: i + 1, selected: ui.selected === i, playable: d.cost <= C.energy,
      style: `--rot:${(i - mid) * 3.2}deg;--lift:${Math.abs(i - mid) * 7}px;z-index:${ui.selected === i ? 30 : i + 1}` });
  }).join('');
  return `${orchardBackdrop(C.kind === 'boss' ? 'boss' : 'night')}${topBar()}
  <main class="combat-screen">
    <div class="combat-banner">${C.kind === 'boss' ? '♛ &nbsp;THE FIRST TREE' : C.kind === 'elite' ? '♞ &nbsp;ELITE' : `Row ${G.floor + 1} · ${['The Outer Rows','Cider Hollow','The Glass Rows','The Deep Orchard'][Math.min(3, Math.floor(G.floor / 3))]}`}
      <small>turn ${C.turn}</small></div>
    <section class="battlefield">
      <div class="actor hero" data-actor="hero">
        ${C.block ? `<div class="block-badge">⛨ ${C.block}</div>` : ''}
        ${heroSVG()}<div class="actor-name">The Last Pruner</div>${hpBar(G.hp, G.maxhp, C.block)}
        ${statusPills({ block: 0, strength: C.strength, thorns: C.thorns, weak: C.weak })}
        ${C.powers.length ? `<div class="powers">${C.powers.map(p => `<span title="${esc(p.name)}">✦ ${esc(p.name)}</span>`).join('')}</div>` : ''}
      </div>
      <div class="enemies count-${C.enemies.length}">${enemies}</div>
    </section>
    <aside class="combat-log">${ui.log.slice(0, 5).map((l, i) => `<p style="opacity:${1 - i * .17}">${esc(l)}</p>`).join('')}</aside>
    <div class="potion-rail">${G.potions.map((id, i) => `<button class="potion" data-act="potion" data-i="${i}" title="${esc(POTIONS[id].name)} — ${esc(POTIONS[id].text)}">${iconSVG(POTIONS[id].icon, 20)}<small>${esc(POTIONS[id].name)}</small></button>`).join('')}</div>
    <section class="hand-zone">
      <div class="pile draw-pile" title="Draw pile"><div class="pile-card">✦</div><b>${C.drawPile.length}</b><small>deck</small></div>
      <div class="energy" title="Energy"><span class="energy-orb">${C.energy}</span><small>energy</small></div>
      <div class="hand">${hand || '<div class="empty-hand">No cards — end the turn and trust the roots.</div>'}</div>
      <div class="turn-controls">
        <button class="btn primary end-turn" data-act="end">End turn <kbd>E</kbd></button>
        <div class="pile-row"><span title="Discard">♻ ${C.discard.length}</span><span title="Exhausted">✧ ${C.exhaust.length}</span></div>
      </div>
    </section>
    ${ui.selected >= 0 ? '<div class="target-hint">Choose a target ✦ <small>Esc to cancel</small></div>' : ''}
  </main>`;
}

function renderReward() {
  const r = ui.reward;
  return `${orchardBackdrop()}${topBar()}
  <main class="panel-screen"><section class="panel wide">
    <div class="panel-kicker">${r.kind === 'treasure' ? '✦ A HOLLOW TRUNK' : r.kind === 'elite' ? '♞ ELITE FELLED' : 'THE ROW GOES QUIET'}</div>
    <h2>${r.kind === 'treasure' ? 'Someone hid a life in here' : 'The orchard pays its debts'}</h2>
    <div class="loot-row">
      <span class="loot gold-loot">◉ <b>+${r.gold}</b> gold</span>
      ${r.relic ? `<span class="loot relic-loot">${iconSVG(RELICS[r.relic].icon, 46)}<span><b>${esc(RELICS[r.relic].name)}</b><small>${esc(RELICS[r.relic].text)}</small></span></span>` : ''}
      ${r.potion ? `<span class="loot">${iconSVG(POTIONS[r.potion].icon, 20)}<span><b>${esc(POTIONS[r.potion].name)}</b><small>${esc(POTIONS[r.potion].text)}</small></span></span>` : ''}
    </div>
    ${r.cards.length && !r.taken ? `<p class="panel-sub">Graft one card onto your deck — or walk on lean.</p>
      <div class="card-row">${r.cards.map((c, i) => cardHTML(c, { act: 'reward-card', i })).join('')}</div>` : ''}
    <div class="panel-actions">
      ${r.cards.length && !r.taken ? '<button class="btn ghost" data-act="skip-reward">Skip the card</button>' : ''}
      <button class="btn primary" data-act="to-map">Back to the rows →</button>
    </div>
  </section></main>`;
}

function renderRest() {
  const upgradable = G.deck.map((c, i) => ({ c, i })).filter(x => !x.c.up);
  return `${orchardBackdrop()}${topBar()}
  <main class="panel-screen"><section class="panel wide">
    <div class="panel-kicker">☾ A CLEARING WITH A KETTLE</div><h2>Rest, or sharpen</h2>
    <p class="panel-sub">The fire is blue and polite. It will do exactly one thing for you.</p>
    <div class="choice-row">
      <button class="choice" data-act="rest-heal"><span class="choice-icon">☾</span><b>Sleep under glass</b><small>Heal ${Math.round(G.maxhp * .3)} HP (30% of max)</small></button>
      <button class="choice" data-act="rest-gold"><span class="choice-icon">◉</span><b>Shake the low branches</b><small>Gain 40 gold</small></button>
    </div>
    <p class="panel-sub">…or upgrade one card, forever:</p>
    <div class="card-row small-row">${upgradable.slice(0, 8).map(({ c, i }) => cardHTML({ ...c, up: true }, { act: 'rest-upgrade', i })).join('')}</div>
  </section></main>`;
}

function renderShop() {
  const s = ui.shop;
  return `${orchardBackdrop()}${topBar()}
  <main class="panel-screen"><section class="panel shop-panel">
    <div class="panel-kicker">◈ MADAME VESPER'S NIGHT STALL</div><h2>“Coin or memory, darling. I take both.”</h2>
    <div class="card-row shop-cards">${s.cards.map((c, i) => c.sold
      ? '<div class="card sold">sold</div>' : cardHTML(c, { act: 'buy-card', i, price: c.price, playable: G.gold >= c.price })).join('')}</div>
    <div class="shop-shelf">
      ${s.relic && !s.relicSold ? `<button class="shelf-item" data-act="buy-relic">${iconSVG(RELICS[s.relic].icon, 46)}<span><b>${esc(RELICS[s.relic].name)}</b><small>${esc(RELICS[s.relic].text)}</small></span><em>◉ ${s.relicPrice}</em></button>` : ''}
      ${!s.potionSold ? `<button class="shelf-item" data-act="buy-potion">${iconSVG(POTIONS[s.potion].icon, 20)}<span><b>${esc(POTIONS[s.potion].name)}</b><small>${esc(POTIONS[s.potion].text)}</small></span><em>◉ ${s.potionPrice}</em></button>` : ''}
      ${!s.removed ? `<button class="shelf-item" data-act="shop-remove">${iconSVG('shears', 350)}<span><b>Prune a card away</b><small>Remove a random starter card</small></span><em>◉ ${s.removePrice}</em></button>` : ''}
    </div>
    <div class="panel-actions"><button class="btn primary" data-act="to-map">Leave the stall →</button></div>
  </section></main>`;
}

function renderEvent() {
  const e = ui.event;
  return `${orchardBackdrop()}${topBar()}
  <main class="panel-screen"><section class="panel event-panel">
    <div class="event-art">${iconSVG(e.art, 190)}</div>
    <div class="panel-kicker">? &nbsp;A MYSTERY</div><h2>${esc(e.title)}</h2>
    <p class="event-body">${esc(e.body)}</p>
    <div class="event-choices">${e.choices.map((c, i) =>
      `<button class="choice wide-choice" data-act="event" data-i="${i}"><b>${esc(c.label)}</b><small>${esc(c.sub)}</small></button>`).join('')}</div>
  </section></main>`;
}

function renderEnd() {
  const won = ui.won, s = G.stats;
  const score = Math.max(0, (G.floor + 1) * 120 + s.kills * 45 + G.relics.length * 80 + (won ? 1500 + G.hp * 12 : 0) + G.gold);
  return `${orchardBackdrop(won ? 'night' : 'boss')}${topBar()}
  <main class="panel-screen"><section class="panel end-panel">
    <div class="panel-kicker">${won ? '♛ THE FIRST TREE FALLS' : 'THE ORCHARD KEEPS YOU'}</div>
    <h2 class="end-title">${won ? 'Spring, at last.' : 'Composted.'}</h2>
    <p class="event-body">${won
      ? 'The glass fruit softens all at once, thirteen rows of it, and the sound is almost like rain deciding to be kind. You hang up the shears. Something small and green is already arguing with the soil.'
      : `Row ${G.floor + 1} was as far as this pruner got. The trees are patient, the deck reshuffles itself, and somewhere a ladder is already leaning where you will need it.`}</p>
    <div class="stat-grid">
      <span><b>${score}</b><small>score</small></span><span><b>${G.floor + 1}/13</b><small>rows</small></span>
      <span><b>${s.kills}</b><small>shattered</small></span><span><b>${G.deck.length}</b><small>cards</small></span>
      <span><b>${G.relics.length}</b><small>relics</small></span><span><b>${s.cardsPlayed}</b><small>cards played</small></span>
      <span><b>${s.damage}</b><small>damage</small></span><span><b>${G.seed}</b><small>seed</small></span>
    </div>
    <div class="panel-actions"><button class="btn primary big" data-act="new">✦ &nbsp;Another run</button>
    <button class="btn big ghost" data-act="title">Title</button></div>
  </section></main>`;
}

function renderModal() {
  if (!ui.modal) return '';
  if (ui.modal === 'help') return `<div class="modal-shade" data-act="close-modal"><section class="modal" onclick="event.stopPropagation()">
    <h2>How to prune</h2>
    <div class="help-grid">
      <p><b>⚔ Read the intent.</b> The badge over each enemy is exactly what it will do. Block the big numbers, punish the buffs.</p>
      <p><b>✦ Spend 3 Energy a turn.</b> Click a card (or press 1–9), then click a target if it asks. <kbd>E</kbd> ends the turn.</p>
      <p><b>◇ Cracked</b> enemies take 50% more attack damage. <b>☾ Drowsy</b> attacks deal 25% less. <b>❧ Rot</b> ticks every turn, through Block.</p>
      <p><b>♞ Elites</b> guard relics. <b>☾ Rest</b> heals or upgrades. <b>◈ Madame Vesper</b> sells cards — and prunes the weak ones out.</p>
      <p><b>Lean decks win.</b> Skipping a reward is a real strategy; so is a 30-card glass storm. The orchard respects both.</p>
      <p><b>♛ Row 13</b> is the First Tree. Arrive with a plan for 22 damage turns.</p>
    </div><button class="btn primary" data-act="close-modal">Back to it</button></section></div>`;
  if (ui.modal === 'deck') {
    const sorted = [...G.deck].sort((a, b) => CARDS[a.id].name.localeCompare(CARDS[b.id].name));
    return `<div class="modal-shade" data-act="close-modal"><section class="modal deck-modal" onclick="event.stopPropagation()">
      <h2>Your deck <small>${G.deck.length} cards · ${G.deck.filter(c => c.up).length} upgraded</small></h2>
      <div class="deck-grid">${sorted.map(c => cardHTML(c)).join('')}</div>
      <button class="btn primary" data-act="close-modal">Close</button></section></div>`;
  }
  return '';
}

function render() {
  const screens = { title: renderTitle, map: renderMap, combat: renderCombat, reward: renderReward,
    rest: renderRest, shop: renderShop, event: renderEvent, end: renderEnd };
  app.innerHTML = (screens[ui.screen] || renderTitle)() + renderModal() +
    (ui.toast ? `<div class="toast">${esc(ui.toast)}</div>` : '');
}

// ---------- input ----------
app.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, i = Number(el.dataset.i);
  if (act === 'new') { newRun(Number(params.get('seed')) || Math.floor(Math.random() * 900000 + 100000)); render(); }
  else if (act === 'continue') { const s = loadSave(); if (s?.G) { G = s.G; rng = mulberry32(G.seed + G.floor * 7919 + G.deck.length); ui.screen = G.combat ? 'map' : (s.screen || 'map'); G.combat = null; if (ui.screen !== 'map') ui.screen = 'map'; } render(); }
  else if (act === 'title') { ui.screen = 'title'; render(); }
  else if (act === 'help') { ui.modal = 'help'; render(); }
  else if (act === 'deck') { ui.modal = 'deck'; render(); }
  else if (act === 'close-modal') { ui.modal = null; render(); }
  else if (act === 'mute') { muted = !muted; render(); }
  else if (act === 'map-view') { if (ui.screen !== 'combat') { ui.screen = 'map'; render(); } else toast('The map can wait — something is trying to eat you.'); }
  else if (act === 'node') enterNode(el.dataset.id);
  else if (act === 'card') playCard(i);
  else if (act === 'target') { if (ui.selected >= 0) playCard(ui.selected, i); }
  else if (act === 'end') endTurn();
  else if (act === 'potion') usePotion(i);
  else if (act === 'reward-card') { G.deck.push(ui.reward.cards[i]); ui.reward.taken = true; sfx.gold(); ui.screen = 'map'; save(); render(); }
  else if (act === 'skip-reward' || act === 'to-map') { ui.screen = 'map'; save(); render(); }
  else if (act === 'rest-heal') { heal(Math.round(G.maxhp * .3)); ui.screen = 'map'; save(); render(); }
  else if (act === 'rest-gold') { G.gold += 40; ui.screen = 'map'; save(); render(); }
  else if (act === 'rest-upgrade') { G.deck[i].up = true; sfx.win(); ui.screen = 'map'; save(); render(); }
  else if (act === 'event') applyEvent(ui.event.choices[i].fx);
  else if (act === 'buy-card') { const c = ui.shop.cards[i]; if (G.gold >= c.price) { G.gold -= c.price; c.sold = true; G.deck.push({ id: c.id, up: c.up }); sfx.gold(); } render(); }
  else if (act === 'buy-relic') { if (G.gold >= ui.shop.relicPrice) { G.gold -= ui.shop.relicPrice; ui.shop.relicSold = true; gainRelic(ui.shop.relic); sfx.gold(); } render(); }
  else if (act === 'buy-potion') { if (G.gold >= ui.shop.potionPrice && G.potions.length < 3) { G.gold -= ui.shop.potionPrice; ui.shop.potionSold = true; G.potions.push(ui.shop.potion); sfx.gold(); } render(); }
  else if (act === 'shop-remove') {
    if (G.gold >= ui.shop.removePrice) {
      G.gold -= ui.shop.removePrice; ui.shop.removed = true;
      const idx = G.deck.findIndex(c => CARDS[c.id].rarity === 'starter' && !c.up);
      if (idx >= 0) G.deck.splice(idx, 1);
    } render();
  }
});
function usePotion(i) {
  const id = G.potions[i], C = G.combat;
  if (!id || !C) return;
  G.potions.splice(i, 1);
  if (id === 'fire') { const e = C.enemies.find(x => x.hp > 0); if (e) { hurtEnemy(e, 14); floatText(14, e.key, 'dmg'); } sfx.hit(); }
  if (id === 'block') C.block += 14;
  if (id === 'draw') drawCards(3);
  if (id === 'heal') heal(12);
  if (id === 'energy') C.energy += 2;
  log(`You uncork ${POTIONS[id].name}.`);
  if (!checkCombatEnd()) render();
}
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') { ui.selected = -1; ui.modal = null; render(); return; }
  if (ui.screen !== 'combat' || ui.modal) return;
  if (ev.key.toLowerCase() === 'e') endTurn();
  const n = Number(ev.key);
  if (n >= 1 && n <= 9) playCard(n - 1);
});

// ---------- screenshot scenes: real states of the real game ----------
function setupShot(name) {
  newRun(20261213);
  G.relics = ['bell', 'kettle', 'shears', 'seed'];
  G.deck.push({id:'glassstorm',up:true},{id:'greenhouse',up:false},{id:'rotbloom',up:false},{id:'moonprune',up:true},{id:'timefruit',up:false},{id:'swarm',up:false});
  G.gold = 214; G.hp = 58;
  if (name === 'map') {
    G.visited = [G.map[0][1].id]; G.nodeId = G.map[0][1].id; G.floor = 0;
    let cur = G.map[0][1];
    for (let r = 0; r < 4; r++) { const nxt = nodeById(cur.next[0]); G.visited.push(nxt.id); G.nodeId = nxt.id; G.floor = nxt.row; cur = nxt; }
    ui.screen = 'map';
  } else if (name === 'reward') {
    G.floor = 6;
    ui.reward = { gold: 52, kind: 'elite', taken: false, relic: 'sun', potion: 'heal',
      cards: [{id:'executioner',up:false},{id:'cathedral',up:true},{id:'secondSpring',up:false},{id:'nightsoil',up:false}] };
    ui.screen = 'reward';
  } else {
    G.floor = name === 'boss' ? 12 : 7;
    startCombat(name === 'boss' ? 'boss' : 'elite');
    const C = G.combat;
    if (name !== 'boss') {
      C.enemies = [
        { id:'scare', key:0, name:'The Foreman', hue:36, kindArt:'scare', hp:44, maxhp:68, block:0, vuln:2, weak:0, poison:6, strength:3, moveIdx:1, intent:ENEMIES.scare.moves[0] },
        { id:'moth', key:1, name:'Lantern Moth', hue:44, kindArt:'moth', hp:21, maxhp:30, block:0, vuln:1, weak:1, poison:0, strength:0, moveIdx:2, intent:ENEMIES.moth.moves[1] },
      ];
    } else { C.enemies[0].hp = 121; C.enemies[0].vuln = 2; C.enemies[0].poison = 9; C.enemies[0].intent = ENEMIES.boss.moves[1]; G.hp = 41; }
    C.turn = 4; C.block = 13; C.strength = 2; C.thorns = 3; C.energy = 3;
    C.powers = [{ kind:'greenhouse', amount:4, name:'Greenhouse' }];
    C.hand = [{id:'glassstorm',up:true},{id:'moonprune',up:true},{id:'trellis',up:false},{id:'timefruit',up:false},{id:'executioner',up:false}];
    C.drawPile = G.deck.slice(0, 9); C.discard = G.deck.slice(0, 6);
    G.potions = ['fire', 'heal'];
    ui.log = name === 'boss'
      ? ['The First Tree: Falling Glass is coming.', 'You play Rotbloom.', 'Rot ticks for 9 through its bark.', 'Greenhouse gains 4 Block.']
      : ['The Foreman: Quota! — your Block holds.', 'You play Rotbloom.', 'Lantern Moth shivers with Rot.', 'Greenhouse gains 4 Block.'];
    ui.screen = 'combat';
  }
  render();
}

const shot = params.get('shot');
if (shot && shot !== 'title') setupShot(shot); else render();
