// Makes new puzzles for a stage that already exists in index.html.
// Run: node generate.js [stage-id] [how-many] [seed]
//      node generate.js high-noon 10 1
// It keeps the stage (scenes, scenery, cast) and invents the rest: where everyone stands,
// and one clue per actor. Every puzzle it writes has exactly one solution, and each is
// graded by a second solver that only uses step-by-step deductions.
// Output: puzzles-generated.js, which index.html and verify.js both load.
const fs = require("fs"), path = require("path"), os = require("os");

function loadCore() {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const m = html.match(/\/\*CORE-START\*\/([\s\S]*?)\/\*CORE-END\*\//);
  if (!m) { console.error("CORE block not found"); process.exit(2); }
  const tmp = path.join(os.tmpdir(), "castdoku-core-gen-" + process.pid + ".js");
  fs.writeFileSync(tmp, m[1]);
  const core = require(tmp);
  fs.unlinkSync(tmp);
  return core;
}
const core = loadCore();
const stageId = process.argv[2] || "high-noon", WANT = +(process.argv[3] || 10), SEED = +(process.argv[4] || 1);
const STAGE = core.PUZZLES.find(p => p.id === stageId);
if (!STAGE) { console.error("No stage called " + stageId); process.exit(2); }
const N = STAGE.size, LEAD = STAGE.lead;

// A scratch copy of the stage. The search rewrites its clues over and over.
const work = { ...STAGE, actors: STAGE.actors.map(a => ({ ...a, tests: [] })) };
core.PUZZLES.push(work); core.usePuzzle(core.PUZZLES.length - 1);
const others = work.actors.filter(a => a.id !== LEAD);
work.actors.find(a => a.id === LEAD).tests = [{ t: "sceneCount", n: 2 }];

// ----- repeatable randomness -----
let seedState = SEED >>> 0;
function rnd() { seedState = (seedState + 0x6D2B79F5) >>> 0; let t = seedState;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ----- step 1: a random legal arrangement where the Lead shares a scene with exactly one actor -----
function randomSolution() {
  for (let tries = 0; tries < 5000; tries++) {
    const cols = shuffle([...Array(N).keys()]);
    if (cols.some((c, r) => core.isBlocked(r, c))) continue;
    const sol = {}; shuffle(work.actors.map(a => a.id)).forEach((id, r) => sol[id] = [r, cols[r]]);
    if (core.sceneStealer(sol)) return sol;
  }
  return null;
}

// ----- step 2: every simple statement that is true of one actor in that arrangement -----
const KINDS = [...new Set(STAGE.objects.filter(o => o.label).map(o => o.kind))];
const STAND_ON = [...new Set(STAGE.objects.filter(o => o.occupiable && !o.sit).map(o => o.kind))];
const FAMILY = { sitting: "spot", on: "spot", beside: "beside", inScene: "scene", colOffset: "rel", upstageOf: "rel", downstageOf: "rel", sameScene: "rel", sceneCount: "alone" };
const WEIGHT = { sitting: 2, on: 2, beside: 3, inScene: 3, colOffset: 2, upstageOf: 2, downstageOf: 2, sameScene: 1, sceneCount: 2 };
function trueTests(id, sol) {
  const out = [], add = t => { if (core.evalTest(t, id, sol)) out.push(t); };
  add({ t: "sitting" });
  for (const kind of STAND_ON) add({ t: "on", kind });
  for (const kind of KINDS) add({ t: "beside", kind });
  add({ t: "inScene", scene: core.sceneOf(...sol[id]) });
  for (const b of work.actors) {
    if (b.id === id) continue;
    add({ t: "colOffset", of: b.id, d: 1 }); add({ t: "colOffset", of: b.id, d: -1 });
    add({ t: "upstageOf", of: b.id }); add({ t: "downstageOf", of: b.id });
    if (b.id !== LEAD) add({ t: "sameScene", of: b.id });      // "with the Lead" would give the answer away
  }
  add({ t: "sceneCount", n: 1 });
  return out;
}
function weightedPick(list) {
  let total = list.reduce((s, t) => s + WEIGHT[t.t], 0), x = rnd() * total;
  for (const t of list) { x -= WEIGHT[t.t]; if (x <= 0) return t; }
  return list[list.length - 1];
}
function randomClue(pool) {
  const first = weightedPick(pool), tests = [first];
  if (rnd() < 0.35) { const rest = pool.filter(t => FAMILY[t.t] !== FAMILY[first.t]); if (rest.length) tests.push(weightedPick(rest)); }
  return tests;
}

// ----- step 3: choose clues until only one arrangement fits, then strip anything unneeded -----
const count = () => core.solveAll().length;
function buildClues(sol) {
  const pools = {}; for (const a of others) { pools[a.id] = trueTests(a.id, sol); a.tests = randomClue(pools[a.id]); }
  let n = count();
  for (let i = 0; i < 80 && n > 1; i++) {
    const a = others[Math.floor(rnd() * others.length)], old = a.tests;
    a.tests = randomClue(pools[a.id]);
    const m = count(); if (m <= n) n = m; else a.tests = old;
  }
  if (n !== 1) return false;
  for (const a of shuffle(others)) for (const t of [...a.tests]) {
    if (a.tests.length < 2) break;
    const old = a.tests; a.tests = old.filter(x => x !== t);
    if (count() !== 1) a.tests = old;
  }
  return true;
}

// ----- grading: can it be solved one deduction at a time? -----
const CELLS = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!core.isBlocked(r, c)) CELLS.push([r, c]);
const SOLO = ["sitting", "on", "beside", "inScene"], PAIR = ["colOffset", "upstageOf", "downstageOf", "sameScene"];
const apart = (x, y) => x[0] !== y[0] && x[1] !== y[1];
const sc = x => core.sceneOf(x[0], x[1]);
function startCands() {
  const cand = {};
  for (const a of work.actors) cand[a.id] = CELLS.filter(x => a.tests.filter(t => SOLO.includes(t.t)).every(t => core.evalTest(t, a.id, { [a.id]: x })));
  return cand;
}
// Removes squares that cannot work. Returns false if somebody runs out of squares.
function propagate(cand) {
  const ids = work.actors.map(a => a.id);
  let changed = true;
  const keep = (id, fn) => { const next = cand[id].filter(fn); if (next.length !== cand[id].length) { cand[id] = next; changed = true; } };
  while (changed) {
    changed = false;
    for (const a of ids) for (const b of ids) if (a !== b) keep(a, x => cand[b].some(y => apart(x, y)));   // one per row and column
    for (const line of [0, 1]) for (let i = 0; i < N; i++) {                                              // a row or column only one actor can still reach
      const who = ids.filter(id => cand[id].some(x => x[line] === i));
      if (!who.length) return false;
      if (who.length === 1) keep(who[0], x => x[line] === i);
    }
    for (const a of work.actors) for (const t of a.tests) {
      if (PAIR.includes(t.t)) {
        keep(a.id, x => cand[t.of].some(y => apart(x, y) && core.evalTest(t, a.id, { [a.id]: x, [t.of]: y })));
        keep(t.of, y => cand[a.id].some(x => apart(x, y) && core.evalTest(t, a.id, { [a.id]: x, [t.of]: y })));
      } else if (t.t === "sceneCount" && t.n === 1) {
        for (const b of ids) if (b !== a.id) {
          keep(a.id, x => cand[b].some(y => apart(x, y) && sc(y) !== sc(x)));
          keep(b, y => cand[a.id].some(x => apart(x, y) && sc(y) !== sc(x)));
        }
      } else if (t.t === "sceneCount") {
        const rest = ids.filter(b => b !== a.id), need = t.n - 1;
        keep(a.id, x => { const S = sc(x);
          return rest.filter(b => cand[b].length && cand[b].every(y => sc(y) === S)).length <= need &&
                 rest.filter(b => cand[b].some(y => sc(y) === S && apart(x, y))).length >= need; });
        const scenes = new Set(cand[a.id].map(sc));
        if (scenes.size === 1) { const S = [...scenes][0];
          const forced = rest.filter(b => cand[b].length && cand[b].every(y => sc(y) === S)), possible = rest.filter(b => cand[b].some(y => sc(y) === S));
          if (forced.length === need) for (const b of rest) if (!forced.includes(b)) keep(b, y => sc(y) !== S);
          if (possible.length === need) for (const b of possible) keep(b, y => sc(y) === S);
        }
      }
    }
    if (ids.some(id => !cand[id].length)) return false;
  }
  return true;
}
const done = cand => Object.values(cand).every(l => l.length === 1);
// Easy: plain deductions finish it. Medium: needs "suppose she stood here... no, that breaks" at least once. Hard: needs more than that.
function grade() {
  const cand = startCands();
  if (!propagate(cand)) return null;
  if (done(cand)) return { level: "Easy", trials: 0 };
  let trials = 0, progress = true;
  while (progress) {
    progress = false;
    for (const id of Object.keys(cand)) for (const x of [...cand[id]]) {
      if (cand[id].length < 2) break;
      const copy = {}; for (const k in cand) copy[k] = k === id ? [x] : [...cand[k]];
      if (!propagate(copy)) {
        cand[id] = cand[id].filter(y => y !== x); trials++; progress = true;
        if (!propagate(cand)) return null;
        if (done(cand)) return { level: "Medium", trials };
      }
    }
  }
  return { level: "Hard", trials };
}

// ----- wording -----
const actor = id => work.actors.find(a => a.id === id);
const scenery = kind => STAGE.objects.find(o => o.kind === kind);
function phrase(t, a) {
  switch (t.t) {
    case "sitting":     return "<b>sitting down</b>";
    case "on":          return `standing in the <b>${scenery(t.kind).label.toLowerCase() || t.kind}</b>`;
    case "beside": {    const many = STAGE.objects.filter(o => o.kind === t.kind).reduce((n, o) => n + o.cells.length, 0) > 1;
                        return `<b>beside ${many ? "a" : "the"} ${scenery(t.kind).label.toLowerCase()}</b>`; }
    case "inScene": {   const s = STAGE.scenes[t.scene], the = s.name.startsWith("The ");
                        return `${s.prep || "in"} ${the ? "the " : ""}<b>${the ? s.name.slice(4) : s.name}</b>`; }
    case "colOffset":   return `exactly <b>one column stage ${t.d > 0 ? "left" : "right"}</b> of ${actor(t.of).name}`;
    case "upstageOf":   return `<b>further upstage</b> than ${actor(t.of).name}`;
    case "downstageOf": return `<b>closer to the audience</b> than ${actor(t.of).name}`;
    case "sameScene":   return `in the <b>same scene</b> as ${actor(t.of).name}`;
    case "sceneCount":  return `<b>alone</b> in ${a.pron === "He" ? "his" : "her"} scene`;
  }
}
const ORDER = ["sitting", "on", "inScene", "beside", "colOffset", "upstageOf", "downstageOf", "sameScene", "sceneCount"];
function sentence(a) {
  if (a.id === LEAD) return `${a.pron} was <b>alone with the scene-stealer</b>.`;
  const tests = [...a.tests].sort((x, y) => ORDER.indexOf(x.t) - ORDER.indexOf(y.t));
  return `${a.pron} was ${tests.map(t => phrase(t, a)).join(" and ")}.`;
}

// ----- run -----
const wantHarder = Math.floor(WANT * 0.4), made = [], seen = new Set();
for (let attempt = 0; attempt < 6000 && made.length < WANT; attempt++) {
  const sol = randomSolution(); if (!sol) break;
  if (!buildClues(sol)) continue;
  const g = grade(); if (!g) continue;
  // No more than one clue that names a single square outright.
  const pins = others.filter(a => CELLS.filter(x => a.tests.filter(t => SOLO.includes(t.t)).every(t => core.evalTest(t, a.id, { [a.id]: x })) &&
    a.tests.some(t => SOLO.includes(t.t))).length === 1).length;
  if (pins > 1) continue;
  const key = JSON.stringify(sol), sig = JSON.stringify(others.map(a => a.tests));
  if (seen.has(key) || seen.has(sig)) continue;
  const harder = made.filter(p => p.level !== "Easy").length, easy = made.length - harder;
  if (g.level === "Easy" ? easy >= WANT - wantHarder : harder >= wantHarder) continue;
  seen.add(key); seen.add(sig);
  made.push({ level: g.level, trials: g.trials, sol, actors: work.actors.map(a => ({ ...a, tests: a.tests.map(t => ({ ...t })), clue: sentence(a) })) });
}
made.sort((a, b) => ["Easy", "Medium", "Hard"].indexOf(a.level) - ["Easy", "Medium", "Hard"].indexOf(b.level));
const puzzles = made.map((p, i) => ({
  id: `${STAGE.id}-take-${i + 1}`, title: `${STAGE.title}: Take ${i + 1}`, genre: STAGE.genre, level: p.level, generated: true,
  size: N, sceneMap: STAGE.sceneMap, scenes: STAGE.scenes, objects: STAGE.objects, lead: LEAD, actors: p.actors
}));
fs.writeFileSync(path.join(__dirname, "puzzles-generated.js"),
  "// Written by generate.js (stage: " + STAGE.id + ", seed: " + SEED + "). Do not edit by hand; run the generator again.\n" +
  "var EXTRA_PUZZLES = " + JSON.stringify(puzzles, null, 1) + ";\n" +
  "if (typeof module !== \"undefined\") module.exports = EXTRA_PUZZLES;\n");
made.forEach((p, i) => {
  console.log(`\nTake ${i + 1} [${p.level}${p.trials ? ", " + p.trials + " what-if step" + (p.trials > 1 ? "s" : "") : ""}]  scene-stealer: ${core.sceneStealer(p.sol)}`);
  for (const a of p.actors) console.log(`  ${a.name.padEnd(6)} r${p.sol[a.id][0] + 1} c${p.sol[a.id][1] + 1}  ${a.clue.replace(/<\/?b>/g, "")}`);
});
console.log(`\nWrote ${puzzles.length} puzzle${puzzles.length === 1 ? "" : "s"} to puzzles-generated.js`);
