// Checks that every puzzle embedded in index.html has exactly one solution.
// Run: node verify.js
// It pulls the block between CORE-START and CORE-END out of the page, so the page and
// this check always use the same puzzle data and the same rules.
const fs = require("fs"), path = require("path"), os = require("os");
const html = fs.readFileSync(path.join(__dirname, process.argv[2] || "index.html"), "utf8");
const m = html.match(/\/\*CORE-START\*\/([\s\S]*?)\/\*CORE-END\*\//);
if (!m) { console.error("CORE block not found"); process.exit(2); }
const tmp = path.join(os.tmpdir(), "castdoku-core-" + process.pid + ".js");
fs.writeFileSync(tmp, m[1]);
const core = require(tmp);
fs.unlinkSync(tmp);

let failed = 0;
core.PUZZLES.forEach((p, i) => {
  core.usePuzzle(i);
  const sols = core.solveAll();
  const ok = sols.length === 1;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${p.title} (${p.size}x${p.size}): ${sols.length} solution${sols.length === 1 ? "" : "s"}` +
    (ok ? `, scene-stealer: ${core.sceneStealer(sols[0])}` : ""));
});
process.exit(failed ? 1 : 0);
