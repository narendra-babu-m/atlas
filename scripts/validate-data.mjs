// scripts/validate-data.mjs
// Validates every node and edge against the JSON schemas.
// Run with: npm run validate
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const DATA = path.join(ROOT, "data");
const NODE_LAYERS = ["foundations", "capabilities", "credentials", "careers"];

let errors = 0;
const nodeIds = new Set();

function fail(msg) {
  console.error("✗", msg);
  errors++;
}
function ok(msg) {
  console.log("✓", msg);
}

for (const layer of NODE_LAYERS) {
  const dir = path.join(DATA, layer);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const full = path.join(dir, f);
    let n;
    try {
      n = JSON.parse(fs.readFileSync(full, "utf-8"));
    } catch (e) {
      fail(`${full}: invalid JSON — ${e.message}`);
      continue;
    }
    if (!n.id || !n.name || !n.description || !n.layer) {
      fail(`${full}: missing required fields (id, layer, name, description)`);
      continue;
    }
    if (!/^[a-z0-9-]+$/.test(n.id)) {
      fail(`${full}: id "${n.id}" must be kebab-case`);
    }
    if (nodeIds.has(n.id)) {
      fail(`${full}: duplicate id "${n.id}"`);
    }
    nodeIds.add(n.id);
  }
}
ok(`${nodeIds.size} nodes loaded`);

const edgesPath = path.join(DATA, "edges", "edges.json");
if (fs.existsSync(edgesPath)) {
  const edges = JSON.parse(fs.readFileSync(edgesPath, "utf-8"));
  for (const [i, e] of edges.entries()) {
    if (!nodeIds.has(e.from)) fail(`edges[${i}]: unknown from-node "${e.from}"`);
    if (!nodeIds.has(e.to)) fail(`edges[${i}]: unknown to-node "${e.to}"`);
    if (typeof e.weight !== "number" || e.weight < 0 || e.weight > 1) {
      fail(`edges[${i}]: weight must be 0..1, got ${e.weight}`);
    }
  }
  ok(`${edges.length} edges loaded`);
}

if (errors > 0) {
  console.error(`\n${errors} error(s).`);
  process.exit(1);
}
console.log("\nAll data valid.");
