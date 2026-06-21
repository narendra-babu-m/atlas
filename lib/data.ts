import fs from "node:fs";
import path from "node:path";
import type { AtlasNode, AtlasEdge, Layer } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const NODE_DIRS: Layer[] = ["foundation", "capability", "credential", "career"];

function readJsonDir(layer: Layer): AtlasNode[] {
  const dir = path.join(DATA_DIR, `${layer}s`);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf-8");
      const parsed = JSON.parse(raw) as AtlasNode;
      return { ...parsed, layer };
    });
}

export function loadGraph(): { nodes: AtlasNode[]; edges: AtlasEdge[] } {
  const nodes = NODE_DIRS.flatMap((l) => readJsonDir(l));
  const edgesPath = path.join(DATA_DIR, "edges", "edges.json");
  const edges: AtlasEdge[] = fs.existsSync(edgesPath)
    ? JSON.parse(fs.readFileSync(edgesPath, "utf-8"))
    : [];
  return { nodes, edges };
}
