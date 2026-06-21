import fs from "node:fs";
import path from "node:path";
import type { AtlasNode, AtlasEdge, Layer } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const NODE_DIRS: { layer: Layer; dir: string }[] = [
  { layer: "foundation", dir: "foundations" },
  { layer: "capability", dir: "capabilities" },
  { layer: "credential", dir: "credentials" },
  { layer: "career", dir: "careers" }
];

function readJsonDir(layer: Layer, dir: string): AtlasNode[] {
  const full = path.join(DATA_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf-8");
      const parsed = JSON.parse(raw) as AtlasNode;
      return { ...parsed, layer };
    });
}

export function loadGraph(): { nodes: AtlasNode[]; edges: AtlasEdge[] } {
  const nodes = NODE_DIRS.flatMap((d) => readJsonDir(d.layer, d.dir));
  const edgesPath = path.join(DATA_DIR, "edges", "edges.json");
  const edges: AtlasEdge[] = fs.existsSync(edgesPath)
    ? JSON.parse(fs.readFileSync(edgesPath, "utf-8"))
    : [];
  return { nodes, edges };
}
