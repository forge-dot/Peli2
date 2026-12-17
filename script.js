const SAVE_KEY = "dig_and_forge_openworld_v5";

const AREAS = [
  {
    id: "mossy",
    name: "Mossy Cave",
    unlockCost: 0,
    floorType: "grass_rock",
    ground: "#2f5732",
    accent: "#3d6b3d",
    dirtColor: "#6e5239",
    moneyMin: 3,
    moneyMax: 8,
    drops: [
      { id: "moss_stone", weight: 50 },
      { id: "copper_ore", weight: 35 },
      { id: "spore_gem", weight: 15 }
    ],
    enemies: [
      { id: "slime", name: "Cave Slime", color: "#5cd65c", hp: 35, dmg: 5, reward: 12, speed: 36 },
      { id: "bat", name: "Moss Bat", color: "#9c7ae8", hp: 50, dmg: 7, reward: 18, speed: 52 },
      { id: "golem", name: "Root Golem", color: "#8c6d46", hp: 85, dmg: 10, reward: 28, speed: 28 }
    ]
  },
  {
    id: "blazing",
    name: "Blazing Cove",
    unlockCost: 120,
    floorType: "volcanic",
    ground: "#2b1d1c",
    accent: "#3d2624",
    dirtColor: "#784122",
    moneyMin: 12,
    moneyMax: 25,
    drops: [
      { id: "obsidian", weight: 45 },
      { id: "ember_core", weight: 35 },
      { id: "magma_shard", weight: 20 }
    ],
    enemies: [
      { id: "crab", name: "Cinder Crab", color: "#ff6b4a", hp: 140, dmg: 14, reward: 45, speed: 40 },
      { id: "imp", name: "Flame Imp", color: "#ff9d2e", hp: 180, dmg: 18, reward: 60, speed: 56 },
      { id: "serpent", name: "Lava Serpent", color: "#d93829", hp: 260, dmg: 22, reward: 90, speed: 44 }
    ]
  },
  {
    id: "celestial",
    name: "Celestial Highlands",
    unlockCost: 450,
    floorType: "moon",
    ground: "#6c7385",
    accent: "#838ba0",
    dirtColor: "#48526e",
    moneyMin: 35,
    moneyMax: 70,
    drops: [
      { id: "star_iron", weight: 45 },
      { id: "aether_quartz", weight: 35 },
      { id: "solar_relic", weight: 20 }
    ],
    enemies: [
      { id: "wisp", name: "Sky Wisp", color: "#6be5ff", hp: 380, dmg: 28, reward: 130, speed: 60 },
      { id: "knight", name: "Cloud Knight", color: "#d8e4ff", hp: 520, dmg: 34, reward: 180, speed: 42 },
      { id: "titan", name: "Astral Titan", color: "#ffd166", hp: 780, dmg: 42, reward: 260, speed: 32 }
    ]
  }
];

const MATERIALS = {
  moss_stone: { name: "Moss Stone", area: "Mossy Cave", mult: 1.15, defMult: 1.1, trait: null, color: "#6ca673" },
  copper_ore: { name: "Copper Ore", area: "Mossy Cave", mult: 1.3, defMult: 1.25, trait: null, color: "#d9824c" },
  spore_gem: { name: "Spore Gem", area: "Mossy Cave", mult: 1.25, defMult: 1.2, trait: "POISON", color: "#a46be8" },
  obsidian: { name: "Obsidian", area: "Blazing Cove", mult: 1.7, defMult: 1.65, trait: null, color: "#524a63" },
  ember_core: { name: "Ember Core", area: "Blazing Cove", mult: 1.65, defMult: 1.5, trait: "AOE", color: "#ff7f36" },
  magma_shard: { name: "Magma Shard", area: "Blazing Cove", mult: 1.9, defMult: 1.75, trait: "BURN", color: "#ff422e" },
  star_iron: { name: "Star Iron", area: "Celestial Highlands", mult: 2.4, defMult: 2.3, trait: null, color: "#b8d0ff" },
  aether_quartz: { name: "Aether Quartz", area: "Celestial Highlands", mult: 2.35, defMult: 2.2, trait: "CRIT", color: "#5ce6ff" },
  solar_relic: { name: "Solar Relic", area: "Celestial Highlands", mult: 2.75, defMult: 2.6, trait: "VAMP", color: "#ffd166" }
};

function getOreIconSVG(id, locked = false) {
  const m = MATERIALS[id];
  const c = m ? m.color : "#888";
  const cls = locked ? "ore-icon locked-icon" : "ore-icon";
  const icons = {
    moss_stone: `<polygon points="6,24 10,10 22,8 28,20 20,27" fill="#5e6368" stroke="#3a3d40" stroke-width="1.5"/><path d="M9,11 Q15,6 23,10 Q20,16 14,13 Q10,15 9,11Z" fill="${c}"/><circle cx="14" cy="20" r="2.2" fill="#4f8255"/>`,
    copper_ore: `<polygon points="5,22 12,8 25,11 27,24 15,28" fill="#59504a" stroke="#332c28" stroke-width="1.5"/><polygon points="11,14 16,12 18,18 12,19" fill="${c}"/><polygon points="19,17 24,15 24,22 19,23" fill="#ffad78"/><circle cx="13" cy="23" r="2" fill="${c}"/>`,
    spore_gem: `<polygon points="16,3 26,12 22,27 10,27 6,12" fill="${c}" stroke="#4e2b7a" stroke-width="1.5"/><polygon points="16,3 22,12 16,20 10,12" fill="#d3a6ff"/><circle cx="16" cy="14" r="2.5" fill="#fff"/>`,
    obsidian: `<polygon points="16,3 27,15 21,28 8,26 5,13" fill="${c}" stroke="#221e2b" stroke-width="1.5"/><polygon points="16,3 22,15 15,16 10,10" fill="#7d7299"/><line x1="12" y1="20" x2="20" y2="14" stroke="#a69cc2" stroke-width="1.5"/>`,
    ember_core: `<circle cx="16" cy="16" r="11" fill="#8f2d14" stroke="#ffae42" stroke-width="1.5"/><circle cx="16" cy="16" r="7" fill="${c}"/><path d="M16,6 L19,13 L16,11 L13,13Z" fill="#ffe066"/><circle cx="16" cy="17" r="3.5" fill="#fff2a6"/>`,
    magma_shard: `<polygon points="18,2 25,14 19,29 9,25 7,12" fill="${c}" stroke="#7a150b" stroke-width="1.5"/><path d="M16,6 L18,16 L13,22 L15,13Z" fill="#ffe066"/><line x1="11" y1="12" x2="21" y2="20" stroke="#ff9d2e" stroke-width="1.5"/>`,
    star_iron: `<polygon points="16,3 20,11 29,12 22,18 24,27 16,22 8,27 10,18 3,12 12,11" fill="${c}" stroke="#5470a8" stroke-width="1.4"/><polygon points="16,7 19,13 24,14 19,18 16,16" fill="#eef4ff"/>`,
    aether_quartz: `<polygon points="11,26 7,14 13,5 17,15 15,27" fill="${c}" stroke="#1b7d94" stroke-width="1.4"/><polygon points="18,27 15,14 21,6 26,15 23,27" fill="#9cf2ff" stroke="#1b7d94" stroke-width="1.4"/><line x1="13" y1="7" x2="13" y2="20" stroke="#fff" stroke-width="1.3"/>`,
    solar_relic: `<circle cx="16" cy="16" r="10" fill="${c}" stroke="#b87600" stroke-width="1.5"/><path d="M16,1 L18,7 L14,7Z M16,31 L18,25 L14,25Z M1,16 L7,14 L7,18Z M31,16 L25,14 L25,18Z" fill="#ffae00"/><circle cx="16" cy="16" r="5" fill="#fff7c2"/>`
  };
  return `<svg class="${cls}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${icons[id] || ""}</svg>`;
}

const WEAPON_TYPES = [
  { id: "stick", name: "Stick", baseDmg: 5, atkSpeed: 1.4, range: 75, orePerSlot: 1 },
  { id: "dagger", name: "Dagger", baseDmg: 8, atkSpeed: 2.2, range: 65, orePerSlot: 2 },
  { id: "sword", name: "Sword", baseDmg: 14, atkSpeed: 1.3, range: 90, orePerSlot: 3 },
  { id: "spear", name: "Spear", baseDmg: 16, atkSpeed: 1.15, range: 125, orePerSlot: 3 },
  { id: "bow", name: "Bow", baseDmg: 13, atkSpeed: 1.35, range: 190, orePerSlot: 3 },
  { id: "halberd", name: "Halberd", baseDmg: 22, atkSpeed: 0.9, range: 135, orePerSlot: 4 },
  { id: "greatsword", name: "Great Sword", baseDmg: 30, atkSpeed: 0.72, range: 115, orePerSlot: 5 },
  { id: "colossal_hammer", name: "Colossal Hammer", baseDmg: 42, atkSpeed: 0.52, range: 110, orePerSlot: 6 },
  { id: "excalibur", name: "Excalibur", baseDmg: 55, atkSpeed: 1.45, range: 140, orePerSlot: 8 }
];

const ARMOR_TYPES = [
  { id: "tunic", name: "Tunic", baseDef: 2, baseHp: 15, orePerSlot: 2 },
  { id: "chainmail", name: "Chainmail", baseDef: 5, baseHp: 40, orePerSlot: 3 },
  { id: "plate", name: "Plate Armor", baseDef: 9, baseHp: 75, orePerSlot: 4 },
  { id: "aegis", name: "Aegis Mail", baseDef: 14, baseHp: 120, orePerSlot: 6 }
];

const TRAIT_DESC = {
  AOE: "AOE (hits all nearby enemies)",
  BURN: "Burn (+30% fire dmg)",
  POISON: "Poison (+20% toxic dmg)",
  CRIT: "Crit (25% chance for 2x dmg)",
  VAMP: "Vamp (heals 15% of dmg)"
};

const WORLD_W = 1400;
const WORLD_H = 900;
const ANVIL_POS = { x: WORLD_W / 2, y: WORLD_H / 2, r: 34 };

const DEFAULT_STATE = {
  money: 0,
  playerHp: 100,
  baseMaxHp: 100,
  shovelLvl: 1,
  currentArea: "mossy",
  unlockedAreas: ["mossy"],
  inventory: {},
  discoveredOres: [],
  discoveredEnemies: [],
  weapon: { id: "stick", name: "Stick", dmg: 5, atkSpeed: 1.4, range: 75, traits: [], color: "#9c6b43", color2: "#6e4d30" },
  armor: { name: "Cloth Tunic", def: 0, bonusHp: 0 }
};

let state = loadState();
let player = { x: WORLD_W / 2, y: WORLD_H / 2 + 80, r: 15, speed: 190, angle: 0 };
let swingTimer = 0;
let animTime = 0;
let enemies = [];
let dirtSpots = [];
let obstacles = []; // walls, trees, rocks
let pools = [];     // water, lava
let floorDetails = []; // grass tufts, stone patches, moon craters
let floatingTexts = [];
let attackEffects = [];
let playerCooldown = 0;
let hazardCooldown = 0;
let keys = {};
let moveTarget = null;
let dpadDir = null;
let isCrafting = false;
let craftMode = "weapon";
let lastTick = performance.now();

const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

function getMaxHp() {
  return state.baseMaxHp + (state.armor.bonusHp || 0);
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      weapon: { ...structuredClone(DEFAULT_STATE.weapon), ...(parsed.weapon || {}) },
      armor: { ...structuredClone(DEFAULT_STATE.armor), ...(parsed.armor || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function getArea(id = state.currentArea) {
  return AREAS.find(a => a.id === id) || AREAS[0];
}

function shovelCost() {
  return Math.floor(20 * Math.pow(1.65, state.shovelLvl - 1));
}

function pickWeighted(list) {
  const total = list.reduce((s, i) => s + i.weight, 0);
  let r = Math.random() * total;
  for (const i of list) {
    if (r < i.weight) return i.id;
    r -= i.weight;
  }
  return list[0].id;
}

function addLog(msg) {
  document.getElementById("world-log").textContent = msg;
}

function addFloat(x, y, text, color = "#fff") {
  floatingTexts.push({ x, y, text, color, life: 1.0 });
}

function discoverOre(id) {
  if (!state.discoveredOres.includes(id)) state.discoveredOres.push(id);
}

function discoverEnemy(name) {
  if (!state.discoveredEnemies.includes(name)) state.discoveredEnemies.push(name);
}

function isNearAnvil() {
  return Math.hypot(player.x - ANVIL_POS.x, player.y - ANVIL_POS.y) <= 95;
}

function isBlocked(x, y, r) {
  for (const o of obstacles) {
    if (o.kind === "wall") {
      const closestX = Math.max(o.x, Math.min(x, o.x + o.w));
      const closestY = Math.max(o.y, Math.min(y, o.y + o.h));
      if (Math.hypot(x - closestX, y - closestY) < r) return true;
    } else {
      if (Math.hypot(x - o.x, y - o.y) < r + o.r) return true;
    }
  }
  return false;
}

function populateArea() {
  const area = getArea();
  enemies = [];
  dirtSpots = [];
  obstacles = [];
  pools = [];
  floorDetails = [];
  player.x = ANVIL_POS.x;
  player.y = ANVIL_POS.y + 85;
  moveTarget = null;

  // Floor details based on map type
  if (area.floorType === "grass_rock") {
    for (let i = 0; i < 45; i++) {
      floorDetails.push({
        kind: i % 3 === 0 ? "rock_patch" : "grass_tuft",
        x: 40 + Math.random() * (WORLD_W - 80),
        y: 40 + Math.random() * (WORLD_H - 80),
        r: 16 + Math.random() * 24
      });
    }
  } else if (area.floorType === "volcanic") {
    for (let i = 0; i < 40; i++) {
      floorDetails.push({
        kind: "volcanic_crack",
        x: 40 + Math.random() * (WORLD_W - 80),
        y: 40 + Math.random() * (WORLD_H - 80),
        r: 18 + Math.random() * 26,
        angle: Math.random() * Math.PI
      });
    }
  } else {
    for (let i = 0; i < 36; i++) {
      floorDetails.push({
        kind: "crater",
        x: 40 + Math.random() * (WORLD_W - 80),
        y: 40 + Math.random() * (WORLD_H - 80),
        r: 14 + Math.random() * 28
      });
    }
  }

  // Stone walls around the area (with clear center safe zone)
  const wallList = [
    { kind: "wall", x: 180, y: 150, w: 140, h: 36 },
    { kind: "wall", x: 1080, y: 150, w: 140, h: 36 },
    { kind: "wall", x: 180, y: 710, w: 140, h: 36 },
    { kind: "wall", x: 1080, y: 710, w: 140, h: 36 }
  ];
  obstacles.push(...wallList);

  // Water (map 1 & 3) and Lava (map 2)
  if (area.id === "mossy") {
    pools.push({ kind: "water", x: 300, y: 450, rx: 95, ry: 55 });
    pools.push({ kind: "water", x: 1080, y: 440, rx: 85, ry: 60 });
  } else if (area.id === "blazing") {
    pools.push({ kind: "lava", x: 300, y: 440, rx: 95, ry: 55 });
    pools.push({ kind: "lava", x: 1100, y: 460, rx: 90, ry: 55 });
    pools.push({ kind: "lava", x: 700, y: 150, rx: 110, ry: 42 });
  } else {
    pools.push({ kind: "water", x: 320, y: 450, rx: 80, ry: 50 });
    pools.push({ kind: "water", x: 1090, y: 450, rx: 80, ry: 50 });
  }

  // Trees (mostly in Mossy Cave, dead trees in Blazing Cove)
  const treeCount = area.id === "mossy" ? 16 : area.id === "blazing" ? 8 : 0;
  for (let i = 0; i < treeCount; i++) {
    let x, y;
    for (let tries = 0; tries < 25; tries++) {
      x = 80 + Math.random() * (WORLD_W - 160);
      y = 80 + Math.random() * (WORLD_H - 160);
      if (Math.hypot(x - ANVIL_POS.x, y - ANVIL_POS.y) > 170 && !isBlocked(x, y, 42)) {
        obstacles.push({ kind: "tree", style: area.id, x, y, r: 22 });
        break;
      }
    }
  }

  // Boulders / Rocks in all 3 maps
  for (let i = 0; i < 14; i++) {
    let x, y;
    for (let tries = 0; tries < 25; tries++) {
      x = 80 + Math.random() * (WORLD_W - 160);
      y = 80 + Math.random() * (WORLD_H - 160);
      if (Math.hypot(x - ANVIL_POS.x, y - ANVIL_POS.y) > 160 && !isBlocked(x, y, 36)) {
        obstacles.push({ kind: "rock", style: area.id, x, y, r: 20 + Math.random() * 6 });
        break;
      }
    }
  }

  for (let i = 0; i < 8; i++) spawnEnemyEntity(area);
  for (let i = 0; i < 12; i++) spawnDirtSpot();

  document.getElementById("area-label").textContent = area.name;
}

function spawnEnemyEntity(area = getArea()) {
  const tpl = area.enemies[Math.floor(Math.random() * area.enemies.length)];
  let x, y;
  for (let tries = 0; tries < 40; tries++) {
    x = 60 + Math.random() * (WORLD_W - 120);
    y = 60 + Math.random() * (WORLD_H - 120);
    if (Math.hypot(x - ANVIL_POS.x, y - ANVIL_POS.y) > 190 && !isBlocked(x, y, 24)) break;
  }

  enemies.push({
    ...tpl,
    x,
    y,
    r: tpl.id === "titan" || tpl.id === "golem" ? 20 : 17,
    maxHp: tpl.hp,
    atkCd: 1.0 + Math.random(),
    phase: Math.random() * Math.PI * 2
  });
}

function spawnDirtSpot() {
  let x, y;
  for (let tries = 0; tries < 40; tries++) {
    x = 60 + Math.random() * (WORLD_W - 120);
    y = 60 + Math.random() * (WORLD_H - 120);
    if (Math.hypot(x - ANVIL_POS.x, y - ANVIL_POS.y) > 115 && !isBlocked(x, y, 28)) break;
  }

  dirtSpots.push({ x, y, r: 20, ready: true, respawn: 0 });
}

function digNearby() {
  if (isCrafting) return;
  let closest = null;
  let bestDist = 75;
  for (const spot of dirtSpots) {
    if (!spot.ready) continue;
    const d = Math.hypot(spot.x - player.x, spot.y - player.y);
    if (d < bestDist) {
      bestDist = d;
      closest = spot;
    }
  }

  if (!closest) {
    addLog("Move closer to a glowing dirt pile to dig!");
    addFloat(player.x, player.y - 24, "No dirt nearby", "#ffd166");
    return;
  }

  closest.ready = false;
  closest.respawn = 8;

  const area = getArea();
  const bonus = 1 + (state.shovelLvl - 1) * 0.4;
  const coins = Math.round((area.moneyMin + Math.random() * (area.moneyMax - area.moneyMin)) * bonus);
  state.money += coins;

  let msg = `Dug +${coins} 💰`;
  addFloat(closest.x, closest.y - 16, `+${coins} 💰`, "#ffd166");

  const dropChance = Math.min(0.95, 0.6 + (state.shovelLvl - 1) * 0.05);
  if (Math.random() < dropChance) {
    const matId = pickWeighted(area.drops);
    const amount = Math.random() < 0.15 * (state.shovelLvl * 0.4) ? 2 : 1;
    state.inventory[matId] = (state.inventory[matId] || 0) + amount;
    discoverOre(matId);
    msg += ` & ${amount}x ${MATERIALS[matId].name}!`;
    addFloat(closest.x, closest.y - 34, `+${amount} ${MATERIALS[matId].name}`, "#8ef5a7");
  }

  addLog(msg);
  saveState();
  renderHeader();
  renderInventory();
}

function attackNearby() {
  if (isCrafting || playerCooldown > 0) return;

  const w = state.weapon;
  const range = w.range || 85;
  playerCooldown = 1 / w.atkSpeed;
  swingTimer = 0.22;

  attackEffects.push({
    x: player.x,
    y: player.y,
    r: range,
    color: w.color || (w.traits.includes("AOE") ? "#ff8c42" : "#fff5cc"),
    life: 0.22
  });

  const hits = enemies.filter(e => Math.hypot(e.x - player.x, e.y - player.y) <= range + e.r);
  if (!hits.length) {
    addLog("Swung weapon — move closer to an enemy!");
    return;
  }

  hits.sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y));
  player.angle = Math.atan2(hits[0].y - player.y, hits[0].x - player.x);

  const targets = w.traits.includes("AOE") ? hits : [hits[0]];

  let killedCount = 0;
  for (const e of targets) {
    discoverEnemy(e.name);
    let dmg = w.dmg;
    let label = "";
    if (w.traits.includes("CRIT") && Math.random() < 0.25) {
      dmg *= 2;
      label = " CRIT!";
    }
    if (w.traits.includes("BURN")) dmg += w.dmg * 0.3;
    if (w.traits.includes("POISON")) dmg += w.dmg * 0.2;
    dmg = Math.round(dmg);

    e.hp -= dmg;
    addFloat(e.x, e.y - 20, `-${dmg}${label}`, label ? "#ffd166" : "#ff6b6b");

    if (w.traits.includes("VAMP")) {
      const heal = Math.max(1, Math.round(dmg * 0.15));
      state.playerHp = Math.min(getMaxHp(), state.playerHp + heal);
    }

    if (e.hp <= 0) {
      killedCount++;
      state.money += e.reward;
      const area = getArea();
      let rMsg = `Defeated ${e.name}! +${e.reward} 💰`;
      if (Math.random() < 0.65) {
        const matId = pickWeighted(area.drops);
        state.inventory[matId] = (state.inventory[matId] || 0) + 1;
        discoverOre(matId);
        rMsg += ` +1 ${MATERIALS[matId].name}`;
        addFloat(e.x, e.y - 36, `+1 ${MATERIALS[matId].name}`, "#8ef5a7");
      }
      addLog(rMsg);
    }
  }

  enemies = enemies.filter(e => e.hp > 0);
  for (let i = 0; i < killedCount; i++) spawnEnemyEntity();

  saveState();
  renderHeader();
  renderInventory();
}

function openAnvil() {
  if (!isNearAnvil()) {
    addLog("Walk to the 🔨 Anvil in the center of the map to craft!");
    addFloat(player.x, player.y - 24, "Go to center Anvil!", "#ffd166");
    return;
  }
  isCrafting = true;
  document.getElementById("anvil-modal").classList.remove("hidden");
  renderInventory();
}

function closeAnvil() {
  isCrafting = false;
  document.getElementById("anvil-modal").classList.add("hidden");
}

function openIndex() {
  renderIndex();
  document.getElementById("index-modal").classList.remove("hidden");
}

function closeIndex() {
  document.getElementById("index-modal").classList.add("hidden");
}

function calculateCraftPreview() {
  const m1 = document.getElementById("mat-slot-1").value;
  const m2 = document.getElementById("mat-slot-2").value;
  if (!m1 || !m2) return null;
  const mat1 = MATERIALS[m1];
  const mat2 = MATERIALS[m2];

  if (craftMode === "weapon") {
    const typeId = document.getElementById("weapon-type").value;
    const base = WEAPON_TYPES.find(t => t.id === typeId);
    if (!base) return null;
    const dmg = Math.round(base.baseDmg * mat1.mult * mat2.mult);
    const traits = [...new Set([mat1.trait, mat2.trait].filter(Boolean))];
    return {
      mode: "weapon",
      id: base.id,
      name: `${mat1.name} ${base.name}`,
      dmg,
      atkSpeed: base.atkSpeed,
      range: base.range,
      traits,
      color: mat1.color,
      color2: mat2.color,
      m1,
      m2,
      costPerSlot: base.orePerSlot
    };
  } else {
    const typeId = document.getElementById("armor-type").value;
    const base = ARMOR_TYPES.find(t => t.id === typeId);
    if (!base) return null;
    const def = Math.round(base.baseDef * mat1.defMult * mat2.defMult);
    const bonusHp = Math.round(base.baseHp * ((mat1.defMult + mat2.defMult) / 2));
    return {
      mode: "armor",
      name: `${mat1.name} ${base.name}`,
      def,
      bonusHp,
      m1,
      m2,
      costPerSlot: base.orePerSlot
    };
  }
}

function canAffordCraft(p) {
  const cost = p.costPerSlot;
  if (p.m1 === p.m2) {
    return (state.inventory[p.m1] || 0) >= cost * 2;
  }
  return (state.inventory[p.m1] || 0) >= cost && (state.inventory[p.m2] || 0) >= cost;
}

function craftItem() {
  const p = calculateCraftPreview();
  if (!p) return;
  if (!canAffordCraft(p)) {
    document.getElementById("craft-preview").textContent = "Not enough ores!";
    return;
  }
  const cost = p.costPerSlot;
  state.inventory[p.m1] -= cost;
  state.inventory[p.m2] -= cost;
  if (state.inventory[p.m1] <= 0) delete state.inventory[p.m1];
  if (state.inventory[p.m2] <= 0) delete state.inventory[p.m2];

  if (p.mode === "weapon") {
    state.weapon = {
      id: p.id,
      name: p.name,
      dmg: p.dmg,
      atkSpeed: p.atkSpeed,
      range: p.range,
      traits: p.traits,
      color: p.color,
      color2: p.color2
    };
    addLog(`Forged & equipped weapon: ${p.name}!`);
  } else {
    state.armor = {
      name: p.name,
      def: p.def,
      bonusHp: p.bonusHp
    };
    state.playerHp = Math.min(getMaxHp(), state.playerHp + 20);
    addLog(`Forged & equipped armor: ${p.name}!`);
  }

  saveState();
  renderAll();
}

function renderHeader() {
  document.getElementById("money").textContent = state.money;
  document.getElementById("player-hp").textContent = state.playerHp;
  document.getElementById("player-max-hp").textContent = getMaxHp();
  document.getElementById("player-def").textContent = state.armor.def || 0;
  document.getElementById("shovel-lvl").textContent = state.shovelLvl;
  const cost = shovelCost();
  document.getElementById("shovel-cost").textContent = cost;
  document.getElementById("upgrade-shovel-btn").disabled = state.money < cost;
  document.getElementById("heal-btn").disabled = state.money < 10 || state.playerHp >= getMaxHp();

  const w = state.weapon;
  document.getElementById("equipped-weapon").textContent = w.name;
  const traitText = w.traits.length ? w.traits.join(", ") : "None";
  document.getElementById("equipped-stats").textContent = `DMG: ${w.dmg} | SPD: ${w.atkSpeed.toFixed(2)}/s | RNG: ${w.range} | Trait: ${traitText}`;

  const a = state.armor;
  document.getElementById("equipped-armor").textContent = a.name;
  document.getElementById("equipped-armor-stats").textContent = `DEF: ${a.def} | +MaxHP: ${a.bonusHp}`;
}

function renderAreas() {
  const container = document.getElementById("areas");
  container.innerHTML = "";
  for (const area of AREAS) {
    const unlocked = state.unlockedAreas.includes(area.id);
    const btn = document.createElement("button");
    if (unlocked) {
      btn.textContent = area.name;
      if (state.currentArea === area.id) btn.classList.add("active-area");
      btn.onclick = () => {
        state.currentArea = area.id;
        populateArea();
        saveState();
        renderAll();
      };
    } else {
      btn.textContent = `Unlock ${area.name} (💰 ${area.unlockCost})`;
      btn.disabled = state.money < area.unlockCost;
      btn.onclick = () => {
        if (state.money < area.unlockCost) return;
        state.money -= area.unlockCost;
        state.unlockedAreas.push(area.id);
        state.currentArea = area.id;
        populateArea();
        saveState();
        renderAll();
      };
    }
    container.appendChild(btn);
  }
}

function renderInventory() {
  const inv = document.getElementById("inventory");
  const keys = Object.keys(state.inventory);
  if (!keys.length) {
    inv.innerHTML = `<span class="small">No materials yet. Dig dirt piles!</span>`;
  } else {
    inv.innerHTML = keys.map(id => {
      const m = MATERIALS[id];
      const t = m.trait ? ` [${m.trait}]` : "";
      return `<div class="inv-item">${getOreIconSVG(id)}<div><strong>${m.name}</strong> x${state.inventory[id]}<br><span class="small">${m.mult}x${t}</span></div></div>`;
    }).join("");
  }

  const s1 = document.getElementById("mat-slot-1");
  const s2 = document.getElementById("mat-slot-2");
  const p1 = s1.value, p2 = s2.value;
  const opts = keys.length
    ? keys.map(id => {
        const m = MATERIALS[id];
        return `<option value="${id}">${m.name} (x${state.inventory[id]}, ${m.mult}x${m.trait ? " +" + m.trait : ""})</option>`;
      }).join("")
    : `<option value="">-- empty --</option>`;
  s1.innerHTML = opts;
  s2.innerHTML = opts;
  if (keys.includes(p1)) s1.value = p1;
  if (keys.includes(p2)) s2.value = p2;
  renderCraftPreview();
}

function renderCraftPreview() {
  const p = calculateCraftPreview();
  const box = document.getElementById("craft-preview");
  const btn = document.getElementById("craft-btn");
  if (!p) {
    box.textContent = "Dig up materials to craft on the anvil.";
    btn.disabled = true;
    return;
  }
  const c = p.costPerSlot;
  const costText = p.m1 === p.m2
    ? `${c * 2}x ${MATERIALS[p.m1].name}`
    : `${c}x ${MATERIALS[p.m1].name} + ${c}x ${MATERIALS[p.m2].name}`;

  if (p.mode === "weapon") {
    const traits = p.traits.length ? p.traits.map(t => TRAIT_DESC[t]).join(" | ") : "None";
    box.innerHTML = `Preview: <strong style="color:${p.color}">${p.name}</strong>
      <span style="display:inline-block;width:12px;height:12px;background:${p.color};border:1px solid #fff;border-radius:3px;vertical-align:middle;margin-left:4px;"></span>
      <span style="display:inline-block;width:12px;height:12px;background:${p.color2};border:1px solid #fff;border-radius:3px;vertical-align:middle;margin-right:4px;"></span>
      — DMG: ${p.dmg} | SPD: ${p.atkSpeed}/s | RNG: ${p.range} | Traits: ${traits} | Cost: ${costText}`;
  } else {
    box.textContent = `Preview: ${p.name} — DEF: ${p.def} | +MaxHP: ${p.bonusHp} | Cost: ${costText}`;
  }
  btn.disabled = !canAffordCraft(p);
}

function renderIndex() {
  const oresEl = document.getElementById("ores-index");
  oresEl.innerHTML = Object.entries(MATERIALS).map(([id, m]) => {
    const found = state.discoveredOres.includes(id);
    return `<div class="index-card ${found ? "" : "locked"}">
      ${getOreIconSVG(id, !found)}
      <div>
        <strong style="color:${found ? m.color : "#e8ecf2"}">${found ? m.name : "???"}</strong><br>
        Area: ${m.area}<br>
        ${found ? `Weapon: ${m.mult}x | Armor: ${m.defMult}x${m.trait ? `<br>Trait: ${m.trait}` : ""}` : "Dig to discover"}
      </div>
    </div>`;
  }).join("");

  const enemiesEl = document.getElementById("enemies-index");
  const allEnemies = [];
  for (const a of AREAS) {
    for (const e of a.enemies) allEnemies.push({ ...e, area: a.name });
  }
  enemiesEl.innerHTML = allEnemies.map(e => {
    const found = state.discoveredEnemies.includes(e.name);
    return `<div class="index-card ${found ? "" : "locked"}">
      <div>
        <strong>${found ? e.name : "???"}</strong><br>
        Area: ${e.area}<br>
        ${found ? `HP: ${e.hp} | DMG: ${e.dmg} | Reward: 💰 ${e.reward}` : "Fight to discover"}
      </div>
    </div>`;
  }).join("");
}

function renderAll() {
  renderHeader();
  renderAreas();
  renderInventory();
}

function update(dt) {
  animTime += dt;
  if (hazardCooldown > 0) hazardCooldown = Math.max(0, hazardCooldown - dt);

  if (!isCrafting) {
    let vx = 0, vy = 0;
    if (keys["w"] || keys["arrowup"] || dpadDir === "up") vy -= 1;
    if (keys["s"] || keys["arrowdown"] || dpadDir === "down") vy += 1;
    if (keys["a"] || keys["arrowleft"] || dpadDir === "left") vx -= 1;
    if (keys["d"] || keys["arrowright"] || dpadDir === "right") vx += 1;

    let moveX = 0, moveY = 0;
    if (vx !== 0 || vy !== 0) {
      moveTarget = null;
      const len = Math.hypot(vx, vy);
      moveX = (vx / len) * player.speed * dt;
      moveY = (vy / len) * player.speed * dt;
      player.angle = Math.atan2(vy, vx);
    } else if (moveTarget) {
      const dx = moveTarget.x - player.x;
      const dy = moveTarget.y - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        moveX = (dx / dist) * player.speed * dt;
        moveY = (dy / dist) * player.speed * dt;
        player.angle = Math.atan2(dy, dx);
      } else {
        moveTarget = null;
      }
    }

    // Separate X/Y collision against walls, trees, and rocks
    const nextX = Math.max(player.r, Math.min(WORLD_W - player.r, player.x + moveX));
    if (!isBlocked(nextX, player.y, player.r)) player.x = nextX;
    const nextY = Math.max(player.r, Math.min(WORLD_H - player.r, player.y + moveY));
    if (!isBlocked(player.x, nextY, player.r)) player.y = nextY;

    // Lava pool damage
    if (hazardCooldown <= 0) {
      for (const p of pools) {
        if (p.kind !== "lava") continue;
        const norm = Math.pow((player.x - p.x) / p.rx, 2) + Math.pow((player.y - p.y) / p.ry, 2);
        if (norm < 0.92) {
          hazardCooldown = 0.7;
          state.playerHp = Math.max(0, state.playerHp - 6);
          addFloat(player.x, player.y - 24, "-6 LAVA", "#ff8c42");
          if (state.playerHp <= 0) {
            state.playerHp = getMaxHp();
            state.money = Math.max(0, state.money - 10);
            player.x = ANVIL_POS.x;
            player.y = ANVIL_POS.y + 85;
            addLog("You melted in lava! Respawned at Anvil (-10 💰).");
          }
          renderHeader();
          break;
        }
      }
    }
  }

  document.getElementById("anvil-btn").disabled = !isNearAnvil() && !isCrafting;

  if (swingTimer > 0) swingTimer = Math.max(0, swingTimer - dt);
  if (playerCooldown > 0) playerCooldown = Math.max(0, playerCooldown - dt);
  const maxCd = 1 / state.weapon.atkSpeed;
  document.getElementById("atk-cd-fill").style.width = `${((maxCd - playerCooldown) / maxCd) * 100}%`;

  for (const spot of dirtSpots) {
    if (!spot.ready) {
      spot.respawn -= dt;
      if (spot.respawn <= 0) spot.ready = true;
    }
  }

  for (const e of enemies) {
    const dx = player.x - e.x;
    const dy = player.y - e.y;
    const dist = Math.hypot(dx, dy);

    if (!isCrafting && dist < 220 && dist > e.r + player.r + 4) {
      const ex = e.x + (dx / dist) * e.speed * dt;
      const ey = e.y + (dy / dist) * e.speed * dt;
      if (!isBlocked(ex, e.y, e.r)) e.x = ex;
      if (!isBlocked(e.x, ey, e.r)) e.y = ey;
    }

    e.atkCd -= dt;
    if (!isCrafting && dist < e.r + player.r + 12 && e.atkCd <= 0) {
      e.atkCd = 1.6;
      const reducedDmg = Math.max(1, e.dmg - (state.armor.def || 0));
      state.playerHp = Math.max(0, state.playerHp - reducedDmg);
      addFloat(player.x, player.y - 22, `-${reducedDmg}`, "#ff595e");
      if (state.playerHp <= 0) {
        state.playerHp = getMaxHp();
        state.money = Math.max(0, state.money - 10);
        player.x = ANVIL_POS.x;
        player.y = ANVIL_POS.y + 85;
        addLog("You fainted! Respawned at Anvil (-10 💰).");
      }
      renderHeader();
    }
  }

  floatingTexts.forEach(f => { f.y -= 28 * dt; f.life -= dt; });
  floatingTexts = floatingTexts.filter(f => f.life > 0);

  attackEffects.forEach(a => a.life -= dt);
  attackEffects = attackEffects.filter(a => a.life > 0);
}

function drawFloor() {
  const area = getArea();
  ctx.fillStyle = area.ground;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  // Floor details
  for (const d of floorDetails) {
    if (d.kind === "rock_patch") {
      ctx.fillStyle = "#5c6166";
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r * 1.2, d.r * 0.75, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (d.kind === "grass_tuft") {
      ctx.fillStyle = "#487f47";
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#6bb569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(d.x - 5, d.y + 2); ctx.lineTo(d.x - 7, d.y - 6);
      ctx.moveTo(d.x, d.y + 2); ctx.lineTo(d.x, d.y - 8);
      ctx.moveTo(d.x + 5, d.y + 2); ctx.lineTo(d.x + 7, d.y - 6);
      ctx.stroke();
    } else if (d.kind === "volcanic_crack") {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.angle);
      ctx.fillStyle = "#1f1414";
      ctx.beginPath();
      ctx.ellipse(0, 0, d.r * 1.1, d.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ff5a1f";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-d.r * 0.7, 0); ctx.lineTo(0, 3); ctx.lineTo(d.r * 0.7, -2);
      ctx.stroke();
      ctx.restore();
    } else if (d.kind === "crater") {
      ctx.fillStyle = "#555b6b";
      ctx.beginPath();
      ctx.ellipse(d.x, d.y, d.r, d.r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#8f97ad";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Subtle tile grid
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= WORLD_W; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD_H); ctx.stroke();
  }
  for (let y = 0; y <= WORLD_H; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_W, y); ctx.stroke();
  }
}

function drawPools() {
  const pulse = Math.sin(animTime * 3) * 0.12;
  for (const p of pools) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
    if (p.kind === "lava") {
      ctx.fillStyle = `rgba(255, 75, 20, ${0.85 + pulse})`;
      ctx.fill();
      ctx.strokeStyle = "#ffae42";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#ffe066";
      ctx.beginPath();
      ctx.ellipse(p.x - 16, p.y - 6, p.rx * 0.25, p.ry * 0.22, 0, 0, Math.PI * 2);
      ctx.ellipse(p.x + 22, p.y + 8, p.rx * 0.18, p.ry * 0.15, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "rgba(52, 148, 235, 0.78)";
      ctx.fill();
      ctx.strokeStyle = "#8fd3ff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(p.x - 10 + pulse * 20, p.y - 6, p.rx * 0.4, p.ry * 0.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawObstacles() {
  for (const o of obstacles) {
    if (o.kind === "wall") {
      ctx.fillStyle = "#4c5363";
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.strokeStyle = "#2b303a";
      ctx.lineWidth = 2;
      ctx.strokeRect(o.x, o.y, o.w, o.h);
      ctx.fillStyle = "#6c7487";
      ctx.fillRect(o.x + 4, o.y + 4, o.w - 8, 8);
    } else if (o.kind === "rock") {
      ctx.fillStyle = o.style === "blazing" ? "#473b3a" : o.style === "celestial" ? "#8c93a8" : "#6c7378";
      ctx.beginPath();
      ctx.ellipse(o.x, o.y, o.r, o.r * 0.82, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#2a2e33";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath();
      ctx.ellipse(o.x - o.r * 0.25, o.y - o.r * 0.25, o.r * 0.35, o.r * 0.22, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (o.kind === "tree") {
      // Trunk
      ctx.fillStyle = o.style === "blazing" ? "#3b2420" : "#5c4028";
      ctx.fillRect(o.x - 6, o.y, 12, 16);
      // Canopy
      ctx.fillStyle = o.style === "blazing" ? "#593026" : "#2d7a36";
      ctx.beginPath();
      ctx.arc(o.x, o.y - 6, o.r + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = o.style === "blazing" ? "#8c3d23" : "#44a64d";
      ctx.beginPath();
      ctx.arc(o.x - 4, o.y - 11, o.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawEnemy(e) {
  const t = animTime * 4 + (e.phase || 0);
  const bob = Math.sin(t) * 2.5;
  ctx.save();
  ctx.translate(e.x, e.y + bob);

  switch (e.id) {
    case "slime": {
      const squish = 1 + Math.sin(t * 1.2) * 0.1;
      ctx.fillStyle = e.color;
      ctx.beginPath();
      ctx.ellipse(0, 4, 17 * squish, 13 / squish, 0, Math.PI, 0);
      ctx.lineTo(17 * squish, 8);
      ctx.quadraticCurveTo(0, 13, -17 * squish, 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#2b7a2b";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#111";
      ctx.fillRect(-6, -1, 3, 4);
      ctx.fillRect(4, -1, 3, 4);
      break;
    }
    case "bat": {
      const flap = Math.sin(t * 2.8) * 7;
      ctx.fillStyle = "#5b3b8c";
      ctx.beginPath();
      ctx.moveTo(-4, 0); ctx.lineTo(-22, -10 + flap); ctx.lineTo(-14, 7 + flap * 0.4); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(4, 0); ctx.lineTo(22, -10 + flap); ctx.lineTo(14, 7 + flap * 0.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.ellipse(0, 2, 10, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-7, -4); ctx.lineTo(-9, -14); ctx.lineTo(-2, -7);
      ctx.moveTo(7, -4); ctx.lineTo(9, -14); ctx.lineTo(2, -7);
      ctx.fill();
      ctx.fillStyle = "#ff5e7a";
      ctx.fillRect(-4, 0, 2.5, 2.5);
      ctx.fillRect(2, 0, 2.5, 2.5);
      break;
    }
    case "golem": {
      ctx.fillStyle = e.color;
      ctx.fillRect(-14, -14, 28, 28);
      ctx.strokeStyle = "#4d3822"; ctx.lineWidth = 2; ctx.strokeRect(-14, -14, 28, 28);
      ctx.fillStyle = "#55994e"; ctx.fillRect(-15, -16, 30, 7);
      ctx.fillStyle = "#6e5234"; ctx.fillRect(-21, -8, 6, 18); ctx.fillRect(15, -8, 6, 18);
      ctx.fillStyle = "#a8ff78"; ctx.fillRect(-7, -4, 4, 4); ctx.fillRect(3, -4, 4, 4);
      break;
    }
    case "crab": {
      ctx.strokeStyle = "#a3331d"; ctx.lineWidth = 3;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 10, 4); ctx.lineTo(s * 20, 9);
        ctx.moveTo(s * 12, 0); ctx.lineTo(s * 21, 1);
        ctx.stroke();
      }
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff3d2e";
      ctx.beginPath(); ctx.arc(-15, -10, 6, 0.3, Math.PI * 1.8); ctx.arc(15, -10, 6, 1.2, Math.PI * 2.7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillRect(-6, -4, 3, 4); ctx.fillRect(3, -4, 3, 4);
      break;
    }
    case "imp": {
      ctx.fillStyle = "#3d1a14";
      ctx.beginPath();
      ctx.moveTo(-8, -8); ctx.lineTo(-14, -20); ctx.lineTo(-2, -12);
      ctx.moveTo(8, -8); ctx.lineTo(14, -20); ctx.lineTo(2, -12);
      ctx.fill();
      ctx.fillStyle = e.color;
      ctx.beginPath();
      ctx.moveTo(0, -14); ctx.lineTo(14, 2); ctx.lineTo(8, 14); ctx.lineTo(-8, 14); ctx.lineTo(-14, 2);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffe066";
      ctx.beginPath(); ctx.moveTo(-5, -11); ctx.lineTo(0, -21 - Math.abs(bob)); ctx.lineTo(5, -11); ctx.fill();
      ctx.fillStyle = "#2b0d0d"; ctx.fillRect(-6, -2, 4, 3); ctx.fillRect(2, -2, 4, 3);
      break;
    }
    case "serpent": {
      const wave = Math.sin(t * 1.8) * 5;
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.arc(-10, 9 - wave * 0.5, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 3 + wave * 0.3, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(8, -6, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.beginPath(); ctx.moveTo(4, -14); ctx.lineTo(12, -22); ctx.lineTo(14, -12); ctx.fill();
      ctx.fillStyle = "#111"; ctx.fillRect(10, -9, 3, 3);
      break;
    }
    case "wisp": {
      ctx.fillStyle = "rgba(107, 229, 255, 0.25)";
      ctx.beginPath(); ctx.arc(0, 0, 19 + Math.sin(t * 2) * 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(11, 0); ctx.lineTo(0, 16); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case "knight": {
      ctx.fillStyle = "#5c85d6";
      ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(10, -6); ctx.lineTo(14, 15); ctx.lineTo(-14, 15); ctx.closePath(); ctx.fill();
      ctx.fillStyle = e.color; ctx.fillRect(-10, -15, 20, 20);
      ctx.fillStyle = "#ffd166"; ctx.fillRect(-3, -20, 6, 6);
      ctx.fillStyle = "#1b263b"; ctx.fillRect(-8, -7, 16, 4);
      ctx.fillStyle = "#b8d0ff"; ctx.fillRect(11, -10, 4, 18);
      break;
    }
    case "titan": {
      ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, -18, 16, 5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#3a4d7a";
      ctx.beginPath();
      ctx.moveTo(0, -18); ctx.lineTo(20, -4); ctx.lineTo(14, 16); ctx.lineTo(-14, 16); ctx.lineTo(-20, -4);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = e.color; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(7, 2); ctx.lineTo(0, 11); ctx.lineTo(-7, 2); ctx.closePath(); ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = e.color;
      ctx.beginPath(); ctx.arc(0, 0, e.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  ctx.restore();

  const bw = 36;
  ctx.fillStyle = "#111";
  ctx.fillRect(e.x - bw / 2, e.y - e.r - 16, bw, 5);
  ctx.fillStyle = "#ff4d5a";
  ctx.fillRect(e.x - bw / 2, e.y - e.r - 16, bw * Math.max(0, e.hp / e.maxHp), 5);
}

function drawHeldWeapon() {
  const w = state.weapon;
  const swingProgress = swingTimer > 0 ? Math.sin((1 - swingTimer / 0.22) * Math.PI) : 0;
  const swingOffset = swingProgress * 1.15 - (swingTimer > 0 ? 0.55 : 0);
  const c1 = w.color || "#d0d8e8";
  const c2 = w.color2 || "#6e4d30";

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.angle + swingOffset);
  ctx.translate(player.r + 2, 6);

  switch (w.id) {
    case "stick":
      ctx.fillStyle = c1; ctx.fillRect(0, -2.5, 22, 5);
      ctx.fillStyle = c2; ctx.fillRect(0, -2.5, 6, 5);
      break;
    case "dagger":
      ctx.fillStyle = c2; ctx.fillRect(0, -2, 6, 4);
      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.moveTo(6, -3); ctx.lineTo(18, 0); ctx.lineTo(6, 3); ctx.closePath(); ctx.fill();
      break;
    case "sword":
    case "excalibur":
      ctx.fillStyle = c2; ctx.fillRect(0, -2.5, 8, 5); ctx.fillRect(7, -7, 3.5, 14);
      ctx.fillStyle = c1; ctx.fillRect(10.5, -3.5, w.id === "excalibur" ? 28 : 22, 7);
      if (w.id === "excalibur") {
        ctx.strokeStyle = c2; ctx.lineWidth = 1.6; ctx.strokeRect(10.5, -3.5, 28, 7);
      }
      break;
    case "spear":
      ctx.fillStyle = c2; ctx.fillRect(-4, -2, 34, 4);
      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.moveTo(30, -5); ctx.lineTo(42, 0); ctx.lineTo(30, 5); ctx.closePath(); ctx.fill();
      break;
    case "bow":
      ctx.strokeStyle = c1; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, 14, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
      ctx.strokeStyle = c2; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(2, -13); ctx.lineTo(2, 13); ctx.stroke();
      break;
    case "halberd":
      ctx.fillStyle = c2; ctx.fillRect(-4, -2, 34, 4);
      ctx.fillStyle = c1; ctx.fillRect(24, -10, 8, 12);
      ctx.beginPath(); ctx.moveTo(30, -4); ctx.lineTo(41, 0); ctx.lineTo(30, 4); ctx.closePath(); ctx.fill();
      break;
    case "greatsword":
      ctx.fillStyle = c2; ctx.fillRect(0, -2.5, 10, 5); ctx.fillRect(9, -9, 4, 18);
      ctx.fillStyle = c1; ctx.fillRect(13, -5, 32, 10);
      ctx.fillStyle = c2; ctx.fillRect(13, -1.5, 22, 3);
      break;
    case "colossal_hammer":
      ctx.fillStyle = c2; ctx.fillRect(-2, -2.5, 28, 5);
      ctx.fillStyle = c1; ctx.fillRect(22, -12, 16, 24);
      ctx.strokeStyle = c2; ctx.lineWidth = 2; ctx.strokeRect(22, -12, 16, 24);
      break;
    default:
      ctx.fillStyle = c1; ctx.fillRect(0, -3, 22, 6);
  }
  ctx.restore();
}

function draw() {
  const area = getArea();
  const camX = Math.max(0, Math.min(WORLD_W - canvas.width, player.x - canvas.width / 2));
  const camY = Math.max(0, Math.min(WORLD_H - canvas.height, player.y - canvas.height / 2));

  ctx.save();
  ctx.translate(-camX, -camY);

  drawFloor();
  drawPools();

  ctx.strokeStyle = "#8899bb";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, WORLD_W - 6, WORLD_H - 6);

  // Center Safe Zone & Anvil
  ctx.fillStyle = "rgba(255, 209, 102, 0.14)";
  ctx.beginPath();
  ctx.arc(ANVIL_POS.x, ANVIL_POS.y, 90, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isNearAnvil() ? "#ffd166" : "rgba(255,209,102,0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#485063";
  ctx.beginPath();
  ctx.arc(ANVIL_POS.x, ANVIL_POS.y, ANVIL_POS.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "28px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🔨", ANVIL_POS.x, ANVIL_POS.y + 10);
  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 12px sans-serif";
  ctx.fillText("ANVIL", ANVIL_POS.x, ANVIL_POS.y - 40);

  // Dirt piles
  for (const spot of dirtSpots) {
    if (!spot.ready) continue;
    ctx.fillStyle = area.dirtColor;
    ctx.beginPath();
    ctx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f0d27a";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.font = "14px sans-serif";
    ctx.fillText("⛏️", spot.x, spot.y + 5);
  }

  // Obstacles (walls, rocks, trees)
  drawObstacles();

  // Attack rings
  for (const a of attackEffects) {
    ctx.strokeStyle = a.color;
    ctx.globalAlpha = Math.max(0, a.life / 0.22);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Unique enemies
  for (const e of enemies) {
    drawEnemy(e);
  }

  // Held Weapon + Player
  drawHeldWeapon();

  ctx.fillStyle = isCrafting ? "#42b57f" : "#4da6ff";
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isCrafting ? "#ffd166" : "#ffffff";
  ctx.lineWidth = isCrafting ? 4 : 2;
  ctx.stroke();

  // Floating texts
  ctx.font = "bold 13px sans-serif";
  for (const f of floatingTexts) {
    ctx.globalAlpha = Math.min(1, f.life * 1.4);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

function loop(now) {
  const dt = Math.min(0.05, (now - lastTick) / 1000);
  lastTick = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

// Event Listeners
window.addEventListener("keydown", e => {
  const k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
  keys[k] = true;
  if (k === "e") digNearby();
  if (k === " ") attackNearby();
  if (k === "escape") { closeAnvil(); closeIndex(); }
});
window.addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });

canvas.addEventListener("pointerdown", e => {
  if (isCrafting) return;
  const rect = canvas.getBoundingClientRect();
  const cx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const cy = (e.clientY - rect.top) * (canvas.height / rect.height);
  const camX = Math.max(0, Math.min(WORLD_W - canvas.width, player.x - canvas.width / 2));
  const camY = Math.max(0, Math.min(WORLD_H - canvas.height, player.y - canvas.height / 2));
  moveTarget = { x: cx + camX, y: cy + camY };
});

document.querySelectorAll(".dpad-btn").forEach(btn => {
  const dir = btn.dataset.dir;
  btn.addEventListener("pointerdown", e => { e.preventDefault(); dpadDir = dir; });
  btn.addEventListener("pointerup", () => { if (dpadDir === dir) dpadDir = null; });
  btn.addEventListener("pointerleave", () => { if (dpadDir === dir) dpadDir = null; });
  btn.addEventListener("pointercancel", () => { if (dpadDir === dir) dpadDir = null; });
});

document.getElementById("dig-btn").onclick = digNearby;
document.getElementById("attack-btn").onclick = attackNearby;
document.getElementById("anvil-btn").onclick = openAnvil;
document.getElementById("close-anvil-btn").onclick = closeAnvil;
document.getElementById("index-btn").onclick = openIndex;
document.getElementById("close-index-btn").onclick = closeIndex;

document.getElementById("tab-weapon").onclick = () => {
  craftMode = "weapon";
  document.getElementById("tab-weapon").classList.add("active-tab");
  document.getElementById("tab-armor").classList.remove("active-tab");
  document.getElementById("base-label").classList.remove("hidden");
  document.getElementById("armor-label").classList.add("hidden");
  renderCraftPreview();
};

document.getElementById("tab-armor").onclick = () => {
  craftMode = "armor";
  document.getElementById("tab-armor").classList.add("active-tab");
  document.getElementById("tab-weapon").classList.remove("active-tab");
  document.getElementById("base-label").classList.add("hidden");
  document.getElementById("armor-label").classList.remove("hidden");
  renderCraftPreview();
};

document.getElementById("upgrade-shovel-btn").onclick = () => {
  const cost = shovelCost();
  if (state.money < cost) return;
  state.money -= cost;
  state.shovelLvl += 1;
  addLog(`Shovel upgraded to Lv.${state.shovelLvl}!`);
  saveState();
  renderAll();
};

document.getElementById("heal-btn").onclick = () => {
  if (state.money < 10 || state.playerHp >= getMaxHp()) return;
  state.money -= 10;
  state.playerHp = getMaxHp();
  saveState();
  renderAll();
};

document.getElementById("craft-btn").onclick = craftItem;
document.getElementById("reset-btn").onclick = () => {
  if (confirm("Reset all progress?")) {
    localStorage.removeItem(SAVE_KEY);
    state = structuredClone(DEFAULT_STATE);
    populateArea();
    renderAll();
  }
};

function initSelectors() {
  const wType = document.getElementById("weapon-type");
  wType.innerHTML = WEAPON_TYPES
    .map(t => `<option value="${t.id}">${t.name} (DMG ${t.baseDmg}, SPD ${t.atkSpeed}/s, Cost ${t.orePerSlot}x2)</option>`)
    .join("");
  const aType = document.getElementById("armor-type");
  aType.innerHTML = ARMOR_TYPES
    .map(t => `<option value="${t.id}">${t.name} (DEF ${t.baseDef}, +${t.baseHp} HP, Cost ${t.orePerSlot}x2)</option>`)
    .join("");
  wType.onchange = renderCraftPreview;
  aType.onchange = renderCraftPreview;
  document.getElementById("mat-slot-1").onchange = renderCraftPreview;
  document.getElementById("mat-slot-2").onchange = renderCraftPreview;
}

initSelectors();
populateArea();
renderAll();
requestAnimationFrame(loop);