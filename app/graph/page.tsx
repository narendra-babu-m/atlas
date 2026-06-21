import Graph from "@/components/Graph";
import { loadGraph } from "@/lib/data";

export const dynamic = "force-static";

export default async function GraphPage() {
  const { nodes, edges } = loadGraph();
  return (
    <main className="h-screen w-screen flex flex-col">
      <header className="flex items-center justify-between border-b border-atlas-line bg-atlas-surface px-6 py-3">
        <div>
          <a href="/" className="text-sm text-atlas-dim hover:text-atlas-text">
            ← back to home
          </a>
        </div>
        <h1 className="text-sm font-medium text-atlas-text">
          Atlas · v0.1 · {nodes.length} nodes · {edges.length} edges
        </h1>
        <Legend />
      </header>
      <div className="flex-1">
        <Graph initialNodes={nodes} initialEdges={edges} />
      </div>
    </main>
  );
}

function Legend() {
  const items = [
    { label: "Foundation", color: "#7fd1a8" },
    { label: "Capability", color: "#f5c66a" },
    { label: "Credential", color: "#c08af0" },
    { label: "Career", color: "#ff8b6b" }
  ];
  return (
    <div className="flex items-center gap-3 text-xs text-atlas-dim">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: i.color }}
          />
          {i.label}
        </span>
      ))}
    </div>
  );
}
