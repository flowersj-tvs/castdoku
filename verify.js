// Checks every puzzle: the ones in index.html and the ones in puzzles-generated.js.
// Run: node verify.js
// Each puzzle must have exactly one solution, and every actor in it must have a different initial.
// It pulls the block between CORE-START and CORE-END out of the page, so the page and
// this check always use the same puzzle data and the same rules.
const fs = require("fs"), path = require("path"), os = require("os");
const html = fs.readFileSync(path.join(__dirname, process.argv[2] || "index.html"), "utf8");
const m = html.match(/\/\*CORE-START\*\/([\s\S]*?)\/\*CORE-END\*\//);
if (!m) { console.error("CORE block not found"); process.exit(2); }
const extra = path.join(__dirname, "puzzles-generated.js");
if (fs.existsSync(extra)) global.EXTRA_PUZZLES = require(extra);
const tmp = path.join(os.tmpdir(), "castdoku-core-" + process.pid + ".js");
fs.writeFileSync(tmp, m[1]);
const core = require(tmp);
fs.unlinkSync(tmp);

let failed = 0;
core.PUZZLES.forEach((p, i) => {
  core.usePuzzle(i);
  const sols = core.solveAll();
  const initials = p.actors.map(a => a.name[0].toUpperCase());
  const clash = initials.length !== new Set(initials).size;
  const ok = sols.length === 1 && !clash;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${p.title} (${p.size}x${p.size}, ${p.level}): ${sols.length} solution${sols.length === 1 ? "" : "s"}` +
    (sols.length === 1 ? `, scene-stealer: ${core.sceneStealer(sols[0])}` : "") + (clash ? ", two actors share an initial" : ""));
});
console.log(`${core.PUZZLES.length} puzzles checked, ${failed} failed`);
process.exit(failed ? 1 : 0);
