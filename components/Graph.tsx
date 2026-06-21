"use client";
import { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  NodeProps,
  Handle,
  Position,
  ReactFlowProvider
} from "reactflow";
import "reactflow/dist/style.css";
import type { AtlasNode, AtlasEdge } from "@/lib/types";

const layerColor: Record<string, string> = {
  foundation: "#7fd1a8",
  capability: "#f5c66a",
  credential: "#c08af0",
  career: "#ff8b6b"
};

function AtlasNodeView({ data, selected }: NodeProps<AtlasNode>) {
  const color = layerColor[data.layer];
  return (
    <div
      className="rounded-lg border bg-atlas-surface px-3 py-2 text-sm shadow-md transition"
      style={{
        borderColor: selected ? color : "#2a2e36",
        boxShadow: selected ? `0 0 0 2px ${color}40` : undefined,
        minWidth: 140
      }}
    >
      <Handle type="target" position={Position.Left} style={{ background: "#2a2e36" }} />
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        <span className="text-[10px] uppercase tracking-wider text-atlas-dim">{data.layer}</span>
      </div>
      <div className="mt-1 font-medium text-atlas-text">{data.name}</div>
      <Handle type="source" position={Position.Right} style={{ background: "#2a2e36" }} />
    </div>
  );
}

const nodeTypes = { atlas: AtlasNodeView };

export default function Graph({
  initialNodes,
  initialEdges
}: {
  initialNodes: AtlasNode[];
  initialEdges: AtlasEdge[];
}) {
  const [selected, setSelected] = useState<AtlasNode | null>(null);

  // Layout: columns by layer, rows by index within layer
  const flowNodes = useMemo<Node<AtlasNode>[]>(() => {
    const layerOrder = ["foundation", "capability", "credential", "career"];
    const byLayer: Record<string, AtlasNode[]> = {};
    initialNodes.forEach((n) => {
      byLayer[n.layer] ??= [];
      byLayer[n.layer].push(n);
    });
    const columnX: Record<string, number> = {
      foundation: 0,
      capability: 320,
      credential: 640,
      career: 960
    };
    const out: Node<AtlasNode>[] = [];
    layerOrder.forEach((layer) => {
      const list = byLayer[layer] ?? [];
      const total = list.length;
      list.forEach((n, i) => {
        out.push({
          id: n.id,
          type: "atlas",
          position: { x: columnX[layer], y: i * 90 - (total * 90) / 2 + 400 },
          data: n
        });
      });
    });
    return out;
  }, [initialNodes]);

  const flowEdges = useMemo<Edge[]>(
    () =>
      initialEdges.map((e, i) => ({
        id: `e${i}-${e.from}-${e.to}`,
        source: e.from,
        target: e.to,
        animated: e.kind === "unlocks",
        style: { strokeWidth: 1 + e.weight * 1.5 },
        label: e.kind === "requires" ? "requires" : undefined,
        labelStyle: { fill: "#7a8190", fontSize: 10 },
        labelBgStyle: { fill: "#16181d" },
        data: e
      })),
    [initialEdges]
  );

  const onNodeClick = useCallback(
    (_: unknown, node: Node<AtlasNode>) => setSelected(node.data ?? null),
    []
  );

  return (
    <ReactFlowProvider>
      <div className="relative h-full w-full">
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onPaneClick={() => setSelected(null)}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          maxZoom={2}
          proOptions={{ hideAttribution: false }}
        >
          <Background color="#1c1f26" gap={24} size={1} />
          <Controls position="bottom-right" />
          <MiniMap
            pannable
            zoomable
            nodeColor={(n) => layerColor[(n.data as AtlasNode).layer]}
            maskColor="rgba(14,15,18,0.7)"
            position="bottom-left"
          />
        </ReactFlow>
        {selected && <DetailPanel node={selected} onClose={() => setSelected(null)} />}
      </div>
    </ReactFlowProvider>
  );
}

function DetailPanel({ node, onClose }: { node: AtlasNode; onClose: () => void }) {
  return (
    <aside className="absolute right-4 top-4 bottom-4 w-[380px] overflow-y-auto rounded-lg border border-atlas-line bg-atlas-panel shadow-xl">
      <div className="sticky top-0 flex items-center justify-between border-b border-atlas-line bg-atlas-panel px-4 py-3">
        <span
          className="text-[10px] uppercase tracking-wider"
          style={{ color: layerColor[node.layer] }}
        >
          {node.layer}
        </span>
        <button onClick={onClose} className="text-atlas-dim hover:text-atlas-text">
          ✕
        </button>
      </div>
      <div className="space-y-4 p-4 text-sm">
        <h2 className="text-xl font-semibold text-atlas-text">{node.name}</h2>
        <p className="text-atlas-text/85 leading-relaxed">{node.description}</p>

        {node.country?.length ? (
          <Row label="Country context">{node.country.join(", ").toUpperCase()}</Row>
        ) : null}

        {node.career_details && (
          <>
            {node.career_details.day_in_life && (
              <Block label="Day in the life">
                <p className="whitespace-pre-line">{node.career_details.day_in_life}</p>
              </Block>
            )}
            {node.career_details.salary_ranges?.length ? (
              <Block label="Salary ranges">
                <ul className="space-y-1">
                  {node.career_details.salary_ranges.map((s, i) => (
                    <li key={i} className="text-atlas-text/90">
                      <span className="text-atlas-dim">{s.country} · {s.level}: </span>
                      {s.currency} {s.min.toLocaleString()} – {s.max.toLocaleString()}
                      <span className="text-atlas-dim"> · as of {s.as_of}</span>
                    </li>
                  ))}
                </ul>
              </Block>
            ) : null}
            {node.career_details.demand_trend && (
              <Row label="Demand trend">{node.career_details.demand_trend}</Row>
            )}
            {node.career_details.mental_health_notes && (
              <Block label="Mental health note">
                <p className="text-atlas-text/85">{node.career_details.mental_health_notes}</p>
              </Block>
            )}
          </>
        )}

        {node.verified_mentor && (
          <Block label="Verified by">
            <p>
              <span className="text-atlas-text">{node.verified_mentor.name}</span>
              <span className="text-atlas-dim"> · last reviewed {node.verified_mentor.last_reviewed}</span>
            </p>
            {node.verified_mentor.bio && (
              <p className="mt-1 text-atlas-dim">{node.verified_mentor.bio}</p>
            )}
            {node.verified_mentor.linkedin && (
              <a
                className="mt-1 inline-block text-atlas-accent hover:underline"
                href={node.verified_mentor.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            )}
          </Block>
        )}

        {node.sources?.length ? (
          <Block label="Sources">
            <ul className="space-y-1">
              {node.sources.map((s, i) => (
                <li key={i}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-atlas-accent hover:underline"
                  >
                    {s.title}
                  </a>
                  <span className="text-atlas-dim"> · fetched {s.fetched_on}</span>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
      </div>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-3 border-b border-atlas-line/50 pb-1">
      <span className="text-atlas-dim text-xs uppercase tracking-wider">{label}</span>
      <span className="text-atlas-text text-right">{children}</span>
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-atlas-dim text-xs uppercase tracking-wider mb-1">{label}</div>
      <div className="text-atlas-text/85 leading-relaxed">{children}</div>
    </div>
  );
}
