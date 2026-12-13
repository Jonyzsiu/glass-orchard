// The Glass Orchard — all of its cards, creatures, relics and strange little events.
// An original deckbuilder: you are the last pruner of an orchard whose fruit turned to glass,
// and every card is a tool, a seed, or a memory you refused to compost.

export const CARDS = {
  prune:      {name:'Pruning Cut', cost:1, type:'Attack', rarity:'starter', icon:'shears', hue:158, dmg:6, text:'Deal 6 damage.', up:{dmg:9, text:'Deal 9 damage.'}},
  bark:       {name:'Bark Guard', cost:1, type:'Skill', rarity:'starter', icon:'shield', hue:96, block:5, text:'Gain 5 Block.', up:{block:8, text:'Gain 8 Block.'}},
  lantern:    {name:'Moth Lantern', cost:1, type:'Skill', rarity:'starter', icon:'lantern', hue:42, draw:2, text:'Draw 2 cards.', up:{draw:3, text:'Draw 3 cards.'}},
  graft:      {name:'Wild Graft', cost:2, type:'Attack', rarity:'starter', icon:'branch', hue:128, dmg:8, vuln:2, text:'Deal 8 damage. Apply 2 Cracked.', up:{dmg:11, vuln:3, text:'Deal 11 damage. Apply 3 Cracked.'}},

  shard:      {name:'Glass Shard', cost:0, type:'Attack', rarity:'common', icon:'shard', hue:190, dmg:4, text:'Deal 4 damage.', up:{dmg:6, text:'Deal 6 damage.'}},
  hail:       {name:'Orchard Hail', cost:1, type:'Attack', rarity:'common', icon:'hail', hue:205, dmg:5, all:true, text:'Deal 5 damage to ALL enemies.', up:{dmg:8, text:'Deal 8 damage to ALL enemies.'}},
  trellis:    {name:'Iron Trellis', cost:1, type:'Skill', rarity:'common', icon:'trellis', hue:220, block:8, text:'Gain 8 Block.', up:{block:11, text:'Gain 11 Block.'}},
  sap:        {name:'Bitter Sap', cost:1, type:'Skill', rarity:'common', icon:'drop', hue:74, poison:5, text:'Apply 5 Rot.', up:{poison:8, text:'Apply 8 Rot.'}},
  snip:       {name:'Double Snip', cost:1, type:'Attack', rarity:'common', icon:'shears', hue:170, dmg:4, hits:2, text:'Deal 4 damage twice.', up:{dmg:6, text:'Deal 6 damage twice.'}},
  compost:    {name:'Compost', cost:0, type:'Skill', rarity:'common', icon:'leaf', hue:64, draw:1, energy:1, exhaust:true, text:'Gain 1 Energy. Draw 1. Exhaust.', up:{draw:2, text:'Gain 1 Energy. Draw 2. Exhaust.'}},
  thorns:     {name:'Thorn Coat', cost:1, type:'Skill', rarity:'common', icon:'thorn', hue:330, block:6, thorns:3, text:'Gain 6 Block and 3 Thorns.', up:{block:9, thorns:4, text:'Gain 9 Block and 4 Thorns.'}},
  lullaby:    {name:'Bee Lullaby', cost:1, type:'Skill', rarity:'common', icon:'bee', hue:48, weak:2, block:4, text:'Apply 2 Drowsy. Gain 4 Block.', up:{weak:3, block:7, text:'Apply 3 Drowsy. Gain 7 Block.'}},
  ladder:     {name:'Kick the Ladder', cost:1, type:'Attack', rarity:'common', icon:'ladder', hue:28, dmg:7, block:4, text:'Deal 7 damage. Gain 4 Block.', up:{dmg:10, block:6, text:'Deal 10 damage. Gain 6 Block.'}},
  cider:      {name:'Sour Cider', cost:1, type:'Skill', rarity:'common', icon:'flask', hue:18, heal:5, exhaust:true, text:'Heal 5 HP. Exhaust.', up:{heal:9, text:'Heal 9 HP. Exhaust.'}},
  scarecrow:  {name:'Scarecrow Stance', cost:2, type:'Skill', rarity:'common', icon:'scare', hue:36, block:14, text:'Gain 14 Block.', up:{block:19, text:'Gain 19 Block.'}},
  pippin:     {name:'Exploding Pippin', cost:1, type:'Attack', rarity:'common', icon:'apple', hue:8, dmg:10, self:2, text:'Deal 10 damage. Take 2 damage.', up:{dmg:15, text:'Deal 15 damage. Take 2 damage.'}},

  moonprune:  {name:'Moonlight Pruning', cost:2, type:'Attack', rarity:'uncommon', icon:'moon', hue:248, dmg:14, draw:1, text:'Deal 14 damage. Draw 1.', up:{dmg:19, draw:2, text:'Deal 19 damage. Draw 2.'}},
  greenhouse: {name:'Greenhouse', cost:2, type:'Power', rarity:'uncommon', icon:'glass', hue:176, power:'blockTurn', amount:4, text:'At the start of your turn, gain 4 Block.', up:{amount:6, text:'At the start of your turn, gain 6 Block.'}},
  swarm:      {name:'Paper Wasp Swarm', cost:2, type:'Attack', rarity:'uncommon', icon:'bee', hue:54, dmg:3, hits:4, text:'Deal 3 damage 4 times.', up:{dmg:4, text:'Deal 4 damage 4 times.'}},
  roots:      {name:'Remember Roots', cost:1, type:'Power', rarity:'uncommon', icon:'roots', hue:110, power:'strength', amount:2, text:'Gain 2 Strength.', up:{amount:3, text:'Gain 3 Strength.'}},
  rotbloom:   {name:'Rotbloom', cost:2, type:'Skill', rarity:'uncommon', icon:'flower', hue:286, poison:6, all:true, text:'Apply 6 Rot to ALL enemies.', up:{poison:9, text:'Apply 9 Rot to ALL enemies.'}},
  mirror:     {name:'Mirror Fruit', cost:1, type:'Skill', rarity:'uncommon', icon:'mirror', hue:198, blockFromHand:3, text:'Gain 3 Block for each card in hand.', up:{blockFromHand:4, text:'Gain 4 Block for each card in hand.'}},
  harvest:    {name:'Early Harvest', cost:0, type:'Skill', rarity:'uncommon', icon:'basket', hue:32, draw:2, exhaust:true, text:'Draw 2 cards. Exhaust.', up:{draw:3, text:'Draw 3 cards. Exhaust.'}},
  bell:       {name:'Frost Bell', cost:2, type:'Attack', rarity:'uncommon', icon:'bell', hue:212, dmg:9, all:true, weak:1, text:'Deal 9 to ALL. Apply 1 Drowsy.', up:{dmg:13, weak:2, text:'Deal 13 to ALL. Apply 2 Drowsy.'}},
  graftheart: {name:'Graft a Heart', cost:1, type:'Skill', rarity:'uncommon', icon:'heart', hue:348, heal:4, block:6, text:'Heal 4 HP. Gain 6 Block.', up:{heal:7, block:9, text:'Heal 7 HP. Gain 9 Block.'}},
  saw:        {name:'Singing Saw', cost:2, type:'Attack', rarity:'uncommon', icon:'saw', hue:186, dmg:12, vuln:2, text:'Deal 12 damage. Apply 2 Cracked.', up:{dmg:16, vuln:3, text:'Deal 16 damage. Apply 3 Cracked.'}},
  photosynthesis:{name:'Photosynthesis', cost:1, type:'Power', rarity:'uncommon', icon:'sun', hue:52, power:'energyTurn', amount:1, text:'At the start of your turn, gain 1 Energy.', up:{cost:0, text:'At the start of your turn, gain 1 Energy.'}},
  seedvault:  {name:'Seed Vault', cost:1, type:'Skill', rarity:'uncommon', icon:'seed', hue:88, draw:2, block:5, text:'Draw 2. Gain 5 Block.', up:{draw:3, block:7, text:'Draw 3. Gain 7 Block.'}},

  winter:     {name:'First Winter', cost:3, type:'Attack', rarity:'rare', icon:'snow', hue:220, dmg:18, all:true, text:'Deal 18 damage to ALL enemies.', up:{dmg:26, text:'Deal 26 damage to ALL enemies.'}},
  orchardheart:{name:'Heart of the Orchard', cost:2, type:'Power', rarity:'rare', icon:'tree', hue:142, power:'heart', amount:2, text:'Gain 2 Strength. Heal 3 each turn.', up:{amount:3, text:'Gain 3 Strength. Heal 3 each turn.'}},
  glassstorm: {name:'Glass Storm', cost:2, type:'Attack', rarity:'rare', icon:'storm', hue:268, dmg:5, hits:3, all:true, text:'Deal 5 damage to ALL, 3 times.', up:{dmg:7, text:'Deal 7 damage to ALL, 3 times.'}},
  secondSpring:{name:'Second Spring', cost:2, type:'Skill', rarity:'rare', icon:'flower', hue:318, heal:12, draw:2, exhaust:true, text:'Heal 12 HP. Draw 2. Exhaust.', up:{heal:18, draw:3, text:'Heal 18 HP. Draw 3. Exhaust.'}},
  executioner:{name:"Pruner's Verdict", cost:3, type:'Attack', rarity:'rare', icon:'shears', hue:356, dmg:28, text:'Deal 28 damage.', up:{dmg:40, text:'Deal 40 damage.'}},
  timefruit:  {name:'Fruit of Borrowed Time', cost:0, type:'Skill', rarity:'rare', icon:'clock', hue:44, energy:2, draw:2, exhaust:true, text:'Gain 2 Energy. Draw 2. Exhaust.', up:{energy:3, text:'Gain 3 Energy. Draw 2. Exhaust.'}},
  cathedral:  {name:'Glass Cathedral', cost:3, type:'Power', rarity:'rare', icon:'glass', hue:190, power:'cathedral', amount:8, text:'Gain 8 Block each turn. Draw 1 extra.', up:{cost:2, text:'Gain 8 Block each turn. Draw 1 extra.'}},
  nightsoil:  {name:'Night Soil Alchemy', cost:1, type:'Skill', rarity:'rare', icon:'flask', hue:276, poisonDouble:true, text:'Double an enemy\'s Rot.', up:{cost:0, text:'Double an enemy\'s Rot.'}},
};

export const STARTER_DECK = ['prune','prune','prune','prune','prune','bark','bark','bark','bark','lantern','graft'];

export const ENEMIES = {
  moth:    {name:'Lantern Moth', hp:26, hue:44, kind:'moth', moves:[{k:'atk',v:7,label:'Dust Dive'},{k:'atk',v:5,hits:2,label:'Wingbeat'},{k:'debuff',v:1,label:'Powder'}]},
  imp:     {name:'Cider Imp', hp:34, hue:16, kind:'imp', moves:[{k:'atk',v:9,label:'Bottle Swing'},{k:'buff',v:2,label:'Another Sip'},{k:'atk',v:12,label:'Drunken Lunge'}]},
  hound:   {name:'Thorn Hound', hp:42, hue:330, kind:'hound', moves:[{k:'atk',v:11,label:'Briar Bite'},{k:'atk',v:6,hits:2,label:'Double Snap'},{k:'def',v:10,label:'Curl in Thorns'}]},
  wisp:    {name:'Frost Wisp', hp:30, hue:205, kind:'wisp', moves:[{k:'atk',v:8,label:'Cold Kiss'},{k:'debuff',v:2,label:'Numb Fingers'},{k:'atk',v:13,label:'Shatter'}]},
  scare:   {name:'The Foreman', hp:58, hue:36, kind:'scare', moves:[{k:'atk',v:13,label:'Quota!'},{k:'def',v:14,label:'Straw Wall'},{k:'buff',v:3,label:'Overtime'},{k:'atk',v:7,hits:3,label:'Flail'}]},
  snail:   {name:'Cathedral Snail', hp:66, hue:176, kind:'snail', moves:[{k:'def',v:16,label:'Withdraw'},{k:'atk',v:14,label:'Slow Verdict'},{k:'atk',v:10,label:'Glass Slime'}]},
  widow:   {name:'Orchard Widow', hp:52, hue:282, kind:'widow', moves:[{k:'atk',v:10,label:'Veil Cut'},{k:'debuff',v:2,label:'Grief'},{k:'atk',v:6,hits:3,label:'Eight Hands'}]},
  knight:  {name:'Sir Pippin', hp:74, hue:8, kind:'knight', moves:[{k:'atk',v:15,label:'Lance of Peel'},{k:'def',v:15,label:'Core Shield'},{k:'buff',v:2,label:'Ripen'}]},
  boss:    {name:'THE FIRST TREE', hp:178, hue:150, kind:'tree', moves:[{k:'atk',v:16,label:'Root Slam'},{k:'atk',v:7,hits:3,label:'Falling Glass'},{k:'buff',v:3,label:'Deepen'},{k:'def',v:20,label:'Bark of Ages'},{k:'atk',v:22,label:'Harvest You'}]},
};

export const ENCOUNTERS = {
  early: [['moth'],['imp'],['moth','wisp'],['hound'],['wisp','moth']],
  mid:   [['hound','moth'],['widow'],['snail'],['imp','imp'],['wisp','hound']],
  late:  [['knight'],['widow','wisp'],['snail','moth'],['hound','hound']],
  elite: [['scare'],['knight','moth'],['widow','hound']],
};

export const RELICS = {
  bell:   {name:'Frost Bell', icon:'bell', text:'Enemies start combat with 1 Cracked.'},
  gloves: {name:'Pruner\'s Gloves', icon:'leaf', text:'Draw 1 extra card on turn 1.'},
  kettle: {name:'Singing Kettle', icon:'flask', text:'Heal 4 HP after every combat.'},
  coin:   {name:'Glass Coin', icon:'coin', text:'Gain 35% more gold.'},
  root:   {name:'Pocket Root', icon:'roots', text:'Start combat with 8 Block.'},
  sun:    {name:'Bottled Noon', icon:'sun', text:'+1 Energy on turn 1.'},
  thorn:  {name:'Thorn Rosary', icon:'thorn', text:'Start combat with 3 Thorns.'},
  heart:  {name:'Spare Heart', icon:'heart', text:'+12 Max HP. Heal 12 now.'},
  shears: {name:'Silver Shears', icon:'shears', text:'Your first Attack each combat deals +6.'},
  seed:   {name:'Lucky Seed', icon:'seed', text:'Card rewards offer a 4th card.'},
  mirror: {name:'Pocket Mirror', icon:'mirror', text:'Start combat with 1 Strength.'},
  moth:   {name:'Tame Moth', icon:'lantern', text:'Shops are 25% cheaper.'},
};

export const POTIONS = {
  fire:  {name:'Ember Seed', icon:'apple', text:'Deal 14 damage to an enemy.'},
  block: {name:'Bark Tonic', icon:'shield', text:'Gain 14 Block.'},
  draw:  {name:'Moth Dust', icon:'lantern', text:'Draw 3 cards.'},
  heal:  {name:'Golden Cider', icon:'flask', text:'Heal 12 HP.'},
  energy:{name:'Noon Drop', icon:'sun', text:'Gain 2 Energy.'},
};

export const EVENTS = [
  {title:'The Talking Well', art:'well', body:'A well with no rope asks what you buried here. The water is perfectly still, and perfectly listening.',
   choices:[{label:'Tell the truth', sub:'Heal 14 HP', fx:{heal:14}},{label:'Lie beautifully', sub:'Gain 70 gold, lose 6 HP', fx:{gold:70, hp:-6}},{label:'Drop a glass apple in', sub:'Gain a random relic', fx:{relic:true}}]},
  {title:'A Wedding of Bees', art:'bee', body:'Ten thousand bees are marrying the orchard. You are, apparently, the witness. The cake is moving.',
   choices:[{label:'Dance until dusk', sub:'Upgrade a random card', fx:{upgrade:true}},{label:'Accept the dowry', sub:'Gain 55 gold', fx:{gold:55}},{label:'Catch the bouquet', sub:'Gain a rare card, lose 5 HP', fx:{rare:true, hp:-5}}]},
  {title:'The Pruner Before You', art:'scare', body:'Her ladder still leans on the tree. Her notebook is open to a page that says only: “It prunes back.”',
   choices:[{label:'Read the notebook', sub:'Gain 2 uncommon cards', fx:{cards:2}},{label:'Take her tools', sub:'Gain a random relic', fx:{relic:true}},{label:'Leave flowers', sub:'Heal 10 HP', fx:{heal:10}}]},
  {title:'Glass Rain', art:'storm', body:'It rains gently, in shards. Every drop shows a different year of your life, most of them unwritten.',
   choices:[{label:'Stand in it', sub:'+8 Max HP, lose 8 HP', fx:{maxhp:8, hp:-8}},{label:'Collect the shards', sub:'Gain 3 Glass Shards', fx:{shards:3}},{label:'Shelter and rest', sub:'Heal 12 HP', fx:{heal:12}}]},
];

export const NODE_META = {
  battle:{icon:'⚔', label:'Battle'}, elite:{icon:'♞', label:'Elite'}, rest:{icon:'☾', label:'Rest'},
  shop:{icon:'◈', label:'Shop'}, event:{icon:'?', label:'Mystery'}, boss:{icon:'♛', label:'The First Tree'},
  treasure:{icon:'✦', label:'Treasure'},
};

export function cardDef(inst) {
  const base = CARDS[inst.id];
  return inst.up ? {...base, ...base.up, up:base.up} : base;
}
export function rarityLabel(r) { return {starter:'Starter', common:'Common', uncommon:'Uncommon', rare:'Rare'}[r] || r; }
