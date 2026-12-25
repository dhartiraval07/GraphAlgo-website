"use client";

import {
  Info,
  Link2,
  MousePointer2,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import {
  SAMPLE_GRAPHS,
  cloneGraph,
  computeGraphProperties,
  getMatrixByKey,
} from "@/lib/graph-math";
import type { ExplorerGraph } from "@/lib/types";
import { cn, formatNumber } from "@/lib/utils";

type Mode = "drag" | "add-vertex" | "add-edge" | "remove-vertex" | "remove-edge";
type MatrixKey = "adjacency" | "degree" | "incidence" | "laplacian" | "signless" | "normalized" | "seidel";

const MATRIX_OPTIONS: { key: MatrixKey; label: string }[] = [
  { key: "adjacency", label: "Adjacency (A)" },
  { key: "degree", label: "Degree (D)" },
  { key: "incidence", label: "Incidence (B)" },
  { key: "laplacian", label: "Laplacian (L)" },
  { key: "signless", label: "Signless (Q)" },
  { key: "normalized", label: "Normalized (ℒ)" },
  { key: "seidel", label: "Seidel (S)" },
];

export function GraphExplorer({ defaultSampleId = "petersen" }: { defaultSampleId?: string }) {
  const initialSample =
    SAMPLE_GRAPHS.find((s) => s.id === defaultSampleId) ?? SAMPLE_GRAPHS[0];

  const [sampleId, setSampleId] = useState(initialSample.id);
  const [graph, setGraph] = useState<ExplorerGraph>(() => cloneGraph(initialSample));
  const [mode, setMode] = useState<Mode>("drag");
  const [pendingEdgeSource, setPendingEdgeSource] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [showWeights, setShowWeights] = useState(false);
  const [edgeWeightInput, setEdgeWeightInput] = useState("1");
  const [matrixKey, setMatrixKey] = useState<MatrixKey>("adjacency");
  const svgRef = useRef<SVGSVGElement>(null);

  const props = useMemo(
    () => computeGraphProperties(graph.vertices, graph.edges),
    [graph.vertices, graph.edges]
  );

  const activeMatrix = useMemo(
    () => getMatrixByKey(graph.vertices, graph.edges, matrixKey),
    [graph.vertices, graph.edges, matrixKey]
  );

  function loadSample(id: string) {
    const sample = SAMPLE_GRAPHS.find((s) => s.id === id);
    if (!sample) return;
    setSampleId(id);
    setGraph(cloneGraph(sample));
    setPendingEdgeSource(null);
    setDraggingId(null);
  }

  function handleReset() {
    loadSample(sampleId);
  }

  function nextVertexLabel(): string {
    const used = new Set(graph.vertices.map((v) => v.id));
    for (let i = 0; i < 1000; i++) {
      const label = `V${i}`;
      if (!used.has(label)) return label;
    }
    return `N${Date.now()}`;
  }

  function getSvgCoords(e: React.PointerEvent<SVGSVGElement>): { x: number; y: number } {
    const svg = svgRef.current;
    if (!svg) return { x: 280, y: 195 };
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 560;
    const y = ((e.clientY - rect.top) / rect.height) * 390;
    return {
      x: Math.max(24, Math.min(536, Math.round(x))),
      y: Math.max(24, Math.min(366, Math.round(y))),
    };
  }

  function handleSvgClick(e: React.PointerEvent<SVGSVGElement>) {
    if (mode !== "add-vertex") return;
    if ((e.target as Element).getAttribute("data-role") === "vertex") return;
    const { x, y } = getSvgCoords(e);
    const id = nextVertexLabel();
    setGraph((prev) => ({
      ...prev,
      vertices: [...prev.vertices, { id, x, y }],
    }));
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!draggingId || mode !== "drag") return;
    const { x, y } = getSvgCoords(e);
    setGraph((prev) => ({
      ...prev,
      vertices: prev.vertices.map((v) => (v.id === draggingId ? { ...v, x, y } : v)),
    }));
  }

  function handlePointerUp() {
    setDraggingId(null);
  }

  function handleVertexClick(id: string) {
    if (mode === "remove-vertex") {
      setGraph((prev) => ({
        ...prev,
        vertices: prev.vertices.filter((v) => v.id !== id),
        edges: prev.edges.filter((edge) => edge.source !== id && edge.target !== id),
      }));
      if (pendingEdgeSource === id) setPendingEdgeSource(null);
      return;
    }

    if (mode === "add-edge") {
      if (!pendingEdgeSource) {
        setPendingEdgeSource(id);
        return;
      }
      const parsedWeight = Number(edgeWeightInput);
      const weight = Number.isFinite(parsedWeight) ? parsedWeight : 1;
      const newEdgeId = `e-${pendingEdgeSource}-${id}-${Date.now()}`;
      setGraph((prev) => ({
        ...prev,
        edges: [
          ...prev.edges,
          { id: newEdgeId, source: pendingEdgeSource, target: id, weight },
        ],
      }));
      setPendingEdgeSource(null);
    }
  }

  function handleEdgeClick(edgeId: string) {
    if (mode !== "remove-edge") return;
    setGraph((prev) => ({
      ...prev,
      edges: prev.edges.filter((e) => e.id !== edgeId),
    }));
  }

  const vertexMap = useMemo(
    () => new Map(graph.vertices.map((v) => [v.id, v])),
    [graph.vertices]
  );

  // Track parallel edge offsets for readable curves.
  const edgeOffsets = useMemo(() => {
    const counts = new Map<string, number>();
    const map = new Map<string, number>();
    for (const e of graph.edges) {
      const k = e.source < e.target ? `${e.source}\0${e.target}` : `${e.target}\0${e.source}`;
      const idx = counts.get(k) ?? 0;
      counts.set(k, idx + 1);
      map.set(e.id, idx);
    }
    return { map, counts };
  }, [graph.edges]);

  const modes: { id: Mode; label: string; icon: React.ElementType }[] = [
    { id: "drag", label: "Drag", icon: MousePointer2 },
    { id: "add-vertex", label: "Add Vertex", icon: Plus },
    { id: "add-edge", label: "Add Edge", icon: Link2 },
    { id: "remove-vertex", label: "Remove Vertex", icon: Trash2 },
    { id: "remove-edge", label: "Remove Edge", icon: Trash2 },
  ];

  return (
    <div className="space-y-4">
      {/* Honest browser simulation disclosure */}
      <div className="flex items-start gap-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-900 dark:text-sky-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
        <p>
          <strong>Client-Side Browser Simulation:</strong> All vertex/edge edits, graph properties, and matrices below are computed live in TypeScript inside your browser following GraphAlgo&apos;s documented mathematical conventions (undirected multiplicity, <code className="font-mono">loop_convention=&quot;two&quot;</code>). This explorer does not execute the Python library directly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls & SVG canvas */}
        <div className="surface-card rounded-2xl p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Sample graphs">
              {SAMPLE_GRAPHS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => loadSample(s.id)}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                    sampleId === s.id
                      ? "border-accent bg-accent-soft text-accent-bright"
                      : "border-border bg-subtle/60 text-muted hover:text-fg"
                  )}
                >
                  {s.name.split(" (")[0]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-subtle px-2.5 py-1 text-xs font-medium text-muted hover:text-fg"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {/* Mode toolbar */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {modes.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMode(m.id);
                    setPendingEdgeSource(null);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
                    mode === m.id
                      ? "border-accent-purple/70 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                      : "border-border bg-bg text-muted hover:text-fg"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
            {mode === "add-edge" && (
              <label className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
                Weight:
                <input
                  type="number"
                  step="any"
                  value={edgeWeightInput}
                  onChange={(e) => setEdgeWeightInput(e.target.value)}
                  className="w-16 rounded-md border border-border bg-bg px-2 py-1 font-mono text-xs text-fg"
                />
              </label>
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              {mode === "drag" && "Drag any vertex to reposition the layout."}
              {mode === "add-vertex" && "Click empty space on the canvas to place a new vertex."}
              {mode === "add-edge" &&
                (pendingEdgeSource
                  ? `Select a target vertex to connect from ${pendingEdgeSource} (click same vertex for a self-loop).`
                  : "Click a source vertex to start a new edge.")}
              {mode === "remove-vertex" && "Click a vertex to delete it and its incident edges."}
              {mode === "remove-edge" && "Click an edge line to remove it."}
            </span>
            <div className="flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showLabels}
                  onChange={(e) => setShowLabels(e.target.checked)}
                  className="accent-blue-500"
                />
                Labels
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showWeights}
                  onChange={(e) => setShowWeights(e.target.checked)}
                  className="accent-blue-500"
                />
                Weights
              </label>
            </div>
          </div>

          {/* Interactive SVG Canvas */}
          <div className="mt-3 overflow-hidden rounded-xl border border-border bg-bg/90">
            <svg
              ref={svgRef}
              viewBox="0 0 560 390"
              className={cn(
                "h-auto w-full select-none touch-none",
                mode === "add-vertex" && "cursor-crosshair"
              )}
              onPointerDown={handleSvgClick}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              role="application"
              aria-label="Interactive graph canvas"
            >
              {graph.edges.map((edge) => {
                const u = vertexMap.get(edge.source);
                const v = vertexMap.get(edge.target);
                if (!u || !v) return null;

                const pairKey = edge.source < edge.target ? `${edge.source}\0${edge.target}` : `${edge.target}\0${edge.source}`;
                const total = edgeOffsets.counts.get(pairKey) ?? 1;
                const offsetIdx = edgeOffsets.map.get(edge.id) ?? 0;

                if (edge.source === edge.target) {
                  const r = 18 + offsetIdx * 8;
                  const cx = u.x;
                  const cy = u.y - r;
                  return (
                    <g
                      key={edge.id}
                      onClick={(ev) => {
                        ev.stopPropagation();
                        handleEdgeClick(edge.id);
                      }}
                      className={mode === "remove-edge" ? "cursor-pointer" : undefined}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill="none"
                        stroke="#60A5FA"
                        strokeWidth={mode === "remove-edge" ? 3 : 2}
                        strokeOpacity="0.8"
                      />
                      {showWeights && (
                        <text
                          x={cx}
                          y={cy - r - 4}
                          textAnchor="middle"
                          className="fill-accent-cyan font-mono text-[10px] font-medium"
                        >
                          {edge.weight}
                        </text>
                      )}
                    </g>
                  );
                }

                const dx = v.x - u.x;
                const dy = v.y - u.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = -dy / len;
                const ny = dx / len;
                const curveOffset = total > 1 ? (offsetIdx - (total - 1) / 2) * 26 : 0;
                const mx = (u.x + v.x) / 2 + nx * curveOffset;
                const my = (u.y + v.y) / 2 + ny * curveOffset;

                return (
                  <g
                    key={edge.id}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      handleEdgeClick(edge.id);
                    }}
                    className={mode === "remove-edge" ? "cursor-pointer" : undefined}
                  >
                    <path
                      d={`M ${u.x} ${u.y} Q ${mx} ${my} ${v.x} ${v.y}`}
                      fill="none"
                      stroke="transparent"
                      strokeWidth="12"
                    />
                    <path
                      d={`M ${u.x} ${u.y} Q ${mx} ${my} ${v.x} ${v.y}`}
                      fill="none"
                      stroke={mode === "remove-edge" ? "#f87171" : "#3b82f6"}
                      strokeOpacity={mode === "remove-edge" ? 0.85 : 0.65}
                      strokeWidth={2}
                      className="transition-colors"
                    />
                    {showWeights && (
                      <g>
                        <rect
                          x={mx - 11}
                          y={my - 8}
                          width="22"
                          height="16"
                          rx="4"
                          className="fill-surface stroke-border"
                          strokeWidth="1"
                        />
                        <text
                          x={mx}
                          y={my + 3.5}
                          textAnchor="middle"
                          className="fill-accent-cyan font-mono text-[10px] font-semibold"
                        >
                          {edge.weight}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {graph.vertices.map((vertex) => {
                const isSelected = pendingEdgeSource === vertex.id;
                return (
                  <g
                    key={vertex.id}
                    data-role="vertex"
                    className={cn(
                      mode === "drag" && "cursor-grab active:cursor-grabbing",
                      mode !== "drag" && "cursor-pointer"
                    )}
                    onPointerDown={(ev) => {
                      ev.stopPropagation();
                      if (mode === "drag") setDraggingId(vertex.id);
                      else handleVertexClick(vertex.id);
                    }}
                  >
                    <circle
                      data-role="vertex"
                      cx={vertex.x}
                      cy={vertex.y}
                      r={isSelected ? 18 : 15}
                      className="fill-surface"
                      stroke={
                        isSelected
                          ? "#22d3ee"
                          : mode === "remove-vertex"
                            ? "#f87171"
                            : "#60a5fa"
                      }
                      strokeWidth={isSelected ? 3 : 2.2}
                    />
                    {showLabels && (
                      <text
                        data-role="vertex"
                        x={vertex.x}
                        y={vertex.y + 4}
                        textAnchor="middle"
                        className="pointer-events-none fill-fg font-mono text-[11px] font-semibold"
                      >
                        {vertex.id}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-2 text-xs text-muted">{graph.description}</p>
        </div>

        {/* Right: Calculated Properties & Live Matrices */}
        <div className="space-y-4 lg:col-span-5">
          <div className="surface-card rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-fg">Calculated Graph Properties</h3>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <StatTile label="Vertices |V|" value={String(props.vertexCount)} />
              <StatTile label="Edges |E|" value={String(props.edgeCount)} />
              <StatTile label="Components" value={String(props.componentCount)} />
              <StatTile label="Connected" value={props.connected ? "Yes" : "No"} />
              <StatTile label="Bipartite" value={props.isBipartite ? "Yes" : "No"} />
              <StatTile label="Regular" value={props.isRegular ? `${props.regularityDegree}-reg` : "No"} />
              <StatTile label="Complete" value={props.isComplete ? "Yes" : "No"} />
              <StatTile label="Simple" value={props.isSimple ? "Yes" : "No"} />
              <StatTile label="Density" value={formatNumber(props.density, 3)} />
            </div>

            <div className="mt-4 space-y-2.5 border-t border-border pt-3 text-xs">
              <div>
                <span className="font-medium text-muted">Degree sequence: </span>
                <code className="font-mono text-fg">
                  ({props.degreeSequence.join(", ")})
                </code>
              </div>
              <div>
                <span className="font-medium text-muted">Degree of each vertex:</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {graph.vertices.map((v) => (
                    <span
                      key={v.id}
                      className="rounded-md border border-border bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg"
                    >
                      {v.id}: {props.degrees[v.id]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-fg">
                Live {activeMatrix.name} ({activeMatrix.symbol})
              </h3>
              <select
                aria-label="Select matrix type"
                value={matrixKey}
                onChange={(e) => setMatrixKey(e.target.value as MatrixKey)}
                className="rounded-lg border border-border bg-bg px-2.5 py-1 text-xs font-medium text-fg"
              >
                {MATRIX_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-[11px] text-muted">{activeMatrix.note}</p>

            {!activeMatrix.valid ? (
              <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
                {activeMatrix.reason}
              </div>
            ) : activeMatrix.values.length === 0 ? (
              <p className="mt-3 text-xs text-muted">Add at least one vertex to generate a matrix.</p>
            ) : (
              <div className="mt-3 max-h-[270px] overflow-auto rounded-lg border border-border bg-bg">
                <table className="w-full border-collapse text-center font-mono text-[11px]">
                  <thead className="sticky top-0 bg-subtle">
                    <tr>
                      <th className="border-b border-r border-border px-2 py-1 text-muted">
                        {activeMatrix.symbol}
                      </th>
                      {activeMatrix.colLabels.map((c) => (
                        <th key={c} className="border-b border-border px-2 py-1 font-semibold text-muted">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeMatrix.values.map((row, i) => (
                      <tr key={activeMatrix.rowLabels[i]}>
                        <th className="sticky left-0 border-r border-b border-border bg-subtle px-2 py-1 font-semibold text-muted">
                          {activeMatrix.rowLabels[i]}
                        </th>
                        {row.map((val, j) => {
                          const num = val ?? 0;
                          const nonZero = num !== 0;
                          return (
                            <td
                              key={j}
                              className={cn(
                                "border-b border-border/60 px-2 py-1",
                                nonZero ? "bg-accent-soft font-semibold text-accent-bright" : "text-muted/70"
                              )}
                            >
                              {val === null ? "∅" : formatNumber(val, 2)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-subtle/60 px-3 py-2">
      <div className="text-[10px] font-medium uppercase tracking-wider text-muted">{label}</div>
      <div className="mt-0.5 font-mono text-sm font-semibold text-fg">{value}</div>
    </div>
  );
}
