export type DemoAlgorithmId =
  | "bfs"
  | "dfs"
  | "dijkstra"
  | "bellman-ford"
  | "prim"
  | "kruskal"
  | "kahn"
  | "greedy-coloring"
  | "dsatur";

export interface DemoVertex {
  id: string;
  x: number;
  y: number;
}

export interface DemoEdge {
  id: string;
  source: string;
  target: string;
  weight?: number;
}

export interface DemoStep {
  title: string;
  description: string;
  activeVertex?: string;
  visitedVertices: string[];
  frontierVertices?: string[];
  activeEdges?: string[];
  selectedEdges?: string[];
  vertexLabels?: Record<string, string>;
  vertexColors?: Record<string, number>;
  stateSummary: string;
}

export interface AlgorithmDemo {
  id: DemoAlgorithmId;
  title: string;
  directed: boolean;
  weighted: boolean;
  vertices: DemoVertex[];
  edges: DemoEdge[];
  steps: DemoStep[];
}

export function edgeKey(a: string, b: string, directed = false): string {
  if (directed) return `${a}->${b}`;
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

const UNDIRECTED_SAMPLE_VERTICES: DemoVertex[] = [
  { id: "A", x: 78, y: 150 },
  { id: "B", x: 185, y: 68 },
  { id: "C", x: 185, y: 232 },
  { id: "D", x: 325, y: 68 },
  { id: "E", x: 325, y: 232 },
  { id: "F", x: 432, y: 150 },
];

const UNDIRECTED_WEIGHTED_EDGES: DemoEdge[] = [
  { id: edgeKey("A", "B"), source: "A", target: "B", weight: 2 },
  { id: edgeKey("A", "C"), source: "A", target: "C", weight: 5 },
  { id: edgeKey("B", "C"), source: "B", target: "C", weight: 2 },
  { id: edgeKey("B", "D"), source: "B", target: "D", weight: 4 },
  { id: edgeKey("C", "E"), source: "C", target: "E", weight: 3 },
  { id: edgeKey("D", "E"), source: "D", target: "E", weight: 1 },
  { id: edgeKey("D", "F"), source: "D", target: "F", weight: 3 },
  { id: edgeKey("E", "F"), source: "E", target: "F", weight: 2 },
];

const DIRECTED_NEG_VERTICES: DemoVertex[] = [
  { id: "S", x: 76, y: 150 },
  { id: "A", x: 196, y: 68 },
  { id: "B", x: 196, y: 232 },
  { id: "C", x: 334, y: 68 },
  { id: "D", x: 334, y: 232 },
  { id: "T", x: 438, y: 150 },
];

const DIRECTED_NEG_EDGES: DemoEdge[] = [
  { id: edgeKey("S", "A", true), source: "S", target: "A", weight: 4 },
  { id: edgeKey("S", "B", true), source: "S", target: "B", weight: 5 },
  { id: edgeKey("A", "C", true), source: "A", target: "C", weight: 2 },
  { id: edgeKey("B", "A", true), source: "B", target: "A", weight: -3 },
  { id: edgeKey("C", "D", true), source: "C", target: "D", weight: 1 },
  { id: edgeKey("D", "T", true), source: "D", target: "T", weight: 2 },
  { id: edgeKey("B", "D", true), source: "B", target: "D", weight: 4 },
];

const DAG_VERTICES: DemoVertex[] = [
  { id: "V0", x: 76, y: 92 },
  { id: "V1", x: 76, y: 210 },
  { id: "V2", x: 205, y: 150 },
  { id: "V3", x: 325, y: 88 },
  { id: "V4", x: 325, y: 214 },
  { id: "V5", x: 438, y: 150 },
];

const DAG_EDGES: DemoEdge[] = [
  { id: edgeKey("V0", "V2", true), source: "V0", target: "V2" },
  { id: edgeKey("V1", "V2", true), source: "V1", target: "V2" },
  { id: edgeKey("V0", "V3", true), source: "V0", target: "V3" },
  { id: edgeKey("V2", "V3", true), source: "V2", target: "V3" },
  { id: edgeKey("V2", "V4", true), source: "V2", target: "V4" },
  { id: edgeKey("V3", "V5", true), source: "V3", target: "V5" },
  { id: edgeKey("V4", "V5", true), source: "V4", target: "V5" },
];

function buildUndirectedAdj(vertices: DemoVertex[], edges: DemoEdge[]): Map<string, { v: string; w: number; eid: string }[]> {
  const adj = new Map<string, { v: string; w: number; eid: string }[]>();
  for (const v of vertices) adj.set(v.id, []);
  for (const e of edges) {
    adj.get(e.source)!.push({ v: e.target, w: e.weight ?? 1, eid: e.id });
    adj.get(e.target)!.push({ v: e.source, w: e.weight ?? 1, eid: e.id });
  }
  return adj;
}

function generateBfsDemo(): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES.map(({ id, source, target }) => ({ id, source, target }));
  const adj = buildUndirectedAdj(vertices, edges);
  const steps: DemoStep[] = [];
  const start = "A";
  const dist: Record<string, number> = { [start]: 0 };
  const visited: string[] = [];
  const queue: string[] = [start];
  const treeEdges: string[] = [];

  steps.push({
    title: "Initialize Queue",
    description: `Enqueue start vertex ${start} with hop distance 0.`,
    frontierVertices: [...queue],
    visitedVertices: [],
    vertexLabels: { A: "d=0" },
    stateSummary: `Queue: [${queue.join(", ")}]`,
  });

  while (queue.length > 0) {
    const u = queue.shift()!;
    visited.push(u);
    const newlyFound: string[] = [];
    const activeEdges: string[] = [];
    for (const nbr of adj.get(u) ?? []) {
      if (!(nbr.v in dist)) {
        dist[nbr.v] = dist[u] + 1;
        queue.push(nbr.v);
        treeEdges.push(nbr.eid);
        activeEdges.push(nbr.eid);
        newlyFound.push(nbr.v);
      }
    }
    const labels: Record<string, string> = {};
    for (const [k, d] of Object.entries(dist)) labels[k] = `d=${d}`;
    steps.push({
      title: `Visit ${u}`,
      description:
        newlyFound.length > 0
          ? `Dequeue ${u} and discover ${newlyFound.join(", ")} at distance ${dist[u] + 1}.`
          : `Dequeue ${u}; all neighbors were already discovered.`,
      activeVertex: u,
      visitedVertices: [...visited],
      frontierVertices: [...queue],
      activeEdges,
      selectedEdges: [...treeEdges],
      vertexLabels: labels,
      stateSummary: `Order: [${visited.join(", ")}] | Queue: [${queue.join(", ")}]`,
    });
  }

  return { id: "bfs", title: "Breadth-First Search (from A)", directed: false, weighted: false, vertices, edges, steps };
}

function generateDfsDemo(): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES.map(({ id, source, target }) => ({ id, source, target }));
  const adj = buildUndirectedAdj(vertices, edges);
  const steps: DemoStep[] = [];
  const visited: string[] = [];
  const seen = new Set<string>(["A"]);
  const treeEdges: string[] = [];
  const stack: { u: string; viaEdge?: string }[] = [{ u: "A" }];

  steps.push({
    title: "Initialize Stack",
    description: "Push start vertex A onto the DFS stack.",
    frontierVertices: ["A"],
    visitedVertices: [],
    stateSummary: "Stack: [A]",
  });

  while (stack.length > 0) {
    const top = stack.pop()!;
    const u = top.u;
    visited.push(u);
    if (top.viaEdge) treeEdges.push(top.viaEdge);
    const neighbors = [...(adj.get(u) ?? [])].reverse();
    for (const nbr of neighbors) {
      if (!seen.has(nbr.v)) {
        seen.add(nbr.v);
        stack.push({ u: nbr.v, viaEdge: nbr.eid });
      }
    }
    const labels: Record<string, string> = {};
    visited.forEach((v, i) => (labels[v] = `#${i + 1}`));
    steps.push({
      title: `Discover ${u}`,
      description: `Pop ${u} (discovery #${visited.length}) and schedule unvisited neighbors in insertion order.`,
      activeVertex: u,
      visitedVertices: [...visited],
      frontierVertices: stack.map((item) => item.u),
      activeEdges: top.viaEdge ? [top.viaEdge] : [],
      selectedEdges: [...treeEdges],
      vertexLabels: labels,
      stateSummary: `Order: [${visited.join(", ")}] | Stack: [${stack.map((i) => i.u).join(", ")}]`,
    });
  }

  return { id: "dfs", title: "Depth-First Search (from A)", directed: false, weighted: false, vertices, edges, steps };
}

function generateDijkstraDemo(): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES;
  const adj = buildUndirectedAdj(vertices, edges);
  const dist: Record<string, number> = {};
  const parentEdge: Record<string, string> = {};
  for (const v of vertices) dist[v.id] = Infinity;
  dist.A = 0;
  const settled: string[] = [];
  const steps: DemoStep[] = [];

  const fmtLabels = () => {
    const out: Record<string, string> = {};
    for (const v of vertices) out[v.id] = Number.isFinite(dist[v.id]) ? String(dist[v.id]) : "∞";
    return out;
  };

  steps.push({
    title: "Initialize Distances",
    description: "Set dist(A) = 0 and all other vertex distances to ∞.",
    visitedVertices: [],
    frontierVertices: ["A"],
    vertexLabels: fmtLabels(),
    stateSummary: "dist = {A:0, B:∞, C:∞, D:∞, E:∞, F:∞}",
  });

  while (settled.length < vertices.length) {
    const remaining = vertices.map((v) => v.id).filter((id) => !settled.includes(id));
    remaining.sort((a, b) => dist[a] - dist[b]);
    const u = remaining[0];
    settled.push(u);
    const relaxedEdges: string[] = [];
    const notes: string[] = [];

    for (const nbr of adj.get(u) ?? []) {
      if (settled.includes(nbr.v)) continue;
      const cand = dist[u] + nbr.w;
      if (cand < dist[nbr.v]) {
        dist[nbr.v] = cand;
        parentEdge[nbr.v] = nbr.eid;
        relaxedEdges.push(nbr.eid);
        notes.push(`${nbr.v}→${cand}`);
      }
    }

    steps.push({
      title: `Settle ${u} (dist = ${dist[u]})`,
      description:
        notes.length > 0
          ? `Extract minimum-distance vertex ${u} and relax edges: ${notes.join(", ")}.`
          : `Extract minimum-distance vertex ${u}; no shorter paths found.`,
      activeVertex: u,
      visitedVertices: [...settled],
      activeEdges: relaxedEdges,
      selectedEdges: Object.values(parentEdge),
      vertexLabels: fmtLabels(),
      stateSummary: `dist = {${vertices.map((v) => `${v.id}:${Number.isFinite(dist[v.id]) ? dist[v.id] : "∞"}`).join(", ")}}`,
    });
  }

  return { id: "dijkstra", title: "Dijkstra Shortest Paths (from A)", directed: false, weighted: true, vertices, edges, steps };
}

function generateBellmanFordDemo(): AlgorithmDemo {
  const vertices = DIRECTED_NEG_VERTICES;
  const edges = DIRECTED_NEG_EDGES;
  const dist: Record<string, number> = {};
  const parentEdge: Record<string, string> = {};
  for (const v of vertices) dist[v.id] = Infinity;
  dist.S = 0;
  const steps: DemoStep[] = [];

  const fmtLabels = () => {
    const out: Record<string, string> = {};
    for (const v of vertices) out[v.id] = Number.isFinite(dist[v.id]) ? String(dist[v.id]) : "∞";
    return out;
  };

  steps.push({
    title: "Initialize Distances",
    description: "Directed graph with negative arc B → A (-3). Set dist(S) = 0, others = ∞.",
    visitedVertices: ["S"],
    vertexLabels: fmtLabels(),
    stateSummary: "Pass 0 of 5",
  });

  for (let pass = 1; pass <= vertices.length - 1; pass++) {
    let updated = false;
    const relaxed: string[] = [];
    const changes: string[] = [];
    for (const e of edges) {
      if (Number.isFinite(dist[e.source]) && dist[e.source] + (e.weight ?? 0) < dist[e.target]) {
        dist[e.target] = dist[e.source] + (e.weight ?? 0);
        parentEdge[e.target] = e.id;
        relaxed.push(e.id);
        changes.push(`${e.source}→${e.target} (${dist[e.target]})`);
        updated = true;
      }
    }
    const reached = vertices.map((v) => v.id).filter((id) => Number.isFinite(dist[id]));
    steps.push({
      title: `Relaxation Pass ${pass}`,
      description: updated
        ? `Updated distances: ${changes.join(", ")}.`
        : "No edge relaxed during this pass; early termination triggered.",
      visitedVertices: reached,
      activeEdges: relaxed,
      selectedEdges: Object.values(parentEdge),
      vertexLabels: fmtLabels(),
      stateSummary: `Pass ${pass}: ${updated ? changes.length + " updates" : "converged"}`,
    });
    if (!updated) break;
  }

  return {
    id: "bellman-ford",
    title: "Bellman-Ford (with negative edge B → A = -3)",
    directed: true,
    weighted: true,
    vertices,
    edges,
    steps,
  };
}

function generatePrimDemo(): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES;
  const adj = buildUndirectedAdj(vertices, edges);
  const inTree = new Set<string>(["A"]);
  const chosen: string[] = [];
  let totalWeight = 0;
  const steps: DemoStep[] = [
    {
      title: "Start at Root A",
      description: "Seed the MST with vertex A.",
      activeVertex: "A",
      visitedVertices: ["A"],
      stateSummary: "Total MST weight: 0",
    },
  ];

  while (inTree.size < vertices.length) {
    let best: { from: string; to: string; w: number; eid: string } | null = null;
    for (const u of inTree) {
      for (const nbr of adj.get(u) ?? []) {
        if (!inTree.has(nbr.v)) {
          if (!best || nbr.w < best.w) {
            best = { from: u, to: nbr.v, w: nbr.w, eid: nbr.eid };
          }
        }
      }
    }
    if (!best) break;
    inTree.add(best.to);
    chosen.push(best.eid);
    totalWeight += best.w;
    steps.push({
      title: `Add Edge ${best.from}–${best.to} (w=${best.w})`,
      description: `Select minimum-weight crossing edge connecting the tree to ${best.to}.`,
      activeVertex: best.to,
      visitedVertices: [...inTree],
      activeEdges: [best.eid],
      selectedEdges: [...chosen],
      stateSummary: `Edges: ${chosen.length}/${vertices.length - 1} | Total weight: ${totalWeight}`,
    });
  }

  return { id: "prim", title: "Prim's Minimum Spanning Tree", directed: false, weighted: true, vertices, edges, steps };
}

function generateKruskalDemo(): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES;
  const sorted = [...edges].sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0));
  const parent: Record<string, string> = {};
  for (const v of vertices) parent[v.id] = v.id;
  const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  const chosen: string[] = [];
  const connectedVerts = new Set<string>();
  let totalWeight = 0;
  const steps: DemoStep[] = [
    {
      title: "Sort Edges by Weight",
      description: `Edges sorted ascending: ${sorted.map((e) => `${e.source}${e.target}(${e.weight})`).join(", ")}.`,
      visitedVertices: [],
      stateSummary: "Disjoint sets: 6 components | Weight: 0",
    },
  ];

  for (const e of sorted) {
    const ru = find(e.source);
    const rv = find(e.target);
    if (ru !== rv) {
      parent[rv] = ru;
      chosen.push(e.id);
      connectedVerts.add(e.source);
      connectedVerts.add(e.target);
      totalWeight += e.weight ?? 0;
      const comps = new Set(vertices.map((v) => find(v.id))).size;
      steps.push({
        title: `Accept ${e.source}–${e.target} (w=${e.weight})`,
        description: `Different components merged via DisjointSet. Total weight is now ${totalWeight}.`,
        visitedVertices: [...connectedVerts],
        activeEdges: [e.id],
        selectedEdges: [...chosen],
        stateSummary: `Components: ${comps} | Weight: ${totalWeight}`,
      });
      if (comps === 1) break;
    } else {
      steps.push({
        title: `Skip ${e.source}–${e.target} (w=${e.weight})`,
        description: `Both endpoints are already in the same component; adding this edge would form a cycle.`,
        visitedVertices: [...connectedVerts],
        activeEdges: [e.id],
        selectedEdges: [...chosen],
        stateSummary: `Skipped cycle edge | Weight: ${totalWeight}`,
      });
    }
  }

  return { id: "kruskal", title: "Kruskal's Minimum Spanning Tree", directed: false, weighted: true, vertices, edges, steps };
}

function generateKahnDemo(): AlgorithmDemo {
  const vertices = DAG_VERTICES;
  const edges = DAG_EDGES;
  const inDeg: Record<string, number> = {};
  const outAdj = new Map<string, { v: string; eid: string }[]>();
  for (const v of vertices) {
    inDeg[v.id] = 0;
    outAdj.set(v.id, []);
  }
  for (const e of edges) {
    inDeg[e.target] += 1;
    outAdj.get(e.source)!.push({ v: e.target, eid: e.id });
  }
  const queue = vertices.map((v) => v.id).filter((id) => inDeg[id] === 0);
  const order: string[] = [];
  const removedEdges: string[] = [];
  const steps: DemoStep[] = [];

  const degLabels = () => {
    const out: Record<string, string> = {};
    for (const v of vertices) out[v.id] = order.includes(v.id) ? `#${order.indexOf(v.id) + 1}` : `in=${inDeg[v.id]}`;
    return out;
  };

  steps.push({
    title: "Initialize Zero In-Degree Queue",
    description: `Vertices with in-degree 0: ${queue.join(", ")}.`,
    visitedVertices: [],
    frontierVertices: [...queue],
    vertexLabels: degLabels(),
    stateSummary: `Queue: [${queue.join(", ")}]`,
  });

  while (queue.length > 0) {
    const u = queue.shift()!;
    order.push(u);
    const activeEdges: string[] = [];
    const unlocked: string[] = [];
    for (const nbr of outAdj.get(u) ?? []) {
      inDeg[nbr.v] -= 1;
      removedEdges.push(nbr.eid);
      activeEdges.push(nbr.eid);
      if (inDeg[nbr.v] === 0) {
        queue.push(nbr.v);
        unlocked.push(nbr.v);
      }
    }
    steps.push({
      title: `Emit ${u}`,
      description:
        unlocked.length > 0
          ? `Append ${u} to topological order; decrementing outgoing arcs unlocks ${unlocked.join(", ")}.`
          : `Append ${u} to topological order and decrement outgoing in-degrees.`,
      activeVertex: u,
      visitedVertices: [...order],
      frontierVertices: [...queue],
      activeEdges,
      selectedEdges: [...removedEdges],
      vertexLabels: degLabels(),
      stateSummary: `Order: [${order.join(", ")}]`,
    });
  }

  return { id: "kahn", title: "Kahn's Topological Sort (DAG)", directed: true, weighted: false, vertices, edges, steps };
}

function generateColoringDemo(id: "greedy-coloring" | "dsatur"): AlgorithmDemo {
  const vertices = UNDIRECTED_SAMPLE_VERTICES;
  const edges = UNDIRECTED_WEIGHTED_EDGES.map(({ id: eid, source, target }) => ({ id: eid, source, target }));
  const adj = buildUndirectedAdj(vertices, edges);
  const colors: Record<string, number> = {};
  const colored: string[] = [];
  const steps: DemoStep[] = [
    {
      title: "Start Uncolored",
      description:
        id === "dsatur"
          ? "DSATUR selects the uncolored vertex with highest saturation degree (distinct neighbor colors), breaking ties by uncolored degree."
          : "Greedy coloring visits vertices in insertion order and assigns the smallest non-conflicting color index.",
      visitedVertices: [],
      vertexColors: {},
      stateSummary: "Colors used: 0",
    },
  ];

  const remaining = vertices.map((v) => v.id);
  while (remaining.length > 0) {
    let pick: string;
    if (id === "dsatur") {
      pick = [...remaining].sort((a, b) => {
        const satA = new Set((adj.get(a) ?? []).filter((n) => n.v in colors).map((n) => colors[n.v])).size;
        const satB = new Set((adj.get(b) ?? []).filter((n) => n.v in colors).map((n) => colors[n.v])).size;
        if (satB !== satA) return satB - satA;
        const uncolA = (adj.get(a) ?? []).filter((n) => !(n.v in colors)).length;
        const uncolB = (adj.get(b) ?? []).filter((n) => !(n.v in colors)).length;
        if (uncolB !== uncolA) return uncolB - uncolA;
        return vertices.findIndex((v) => v.id === a) - vertices.findIndex((v) => v.id === b);
      })[0];
    } else {
      pick = remaining[0];
    }
    remaining.splice(remaining.indexOf(pick), 1);
    const forbidden = new Set((adj.get(pick) ?? []).filter((n) => n.v in colors).map((n) => colors[n.v]));
    let c = 0;
    while (forbidden.has(c)) c += 1;
    colors[pick] = c;
    colored.push(pick);
    const numColors = Math.max(...Object.values(colors)) + 1;
    const labels: Record<string, string> = {};
    for (const [v, col] of Object.entries(colors)) labels[v] = `C${col}`;
    steps.push({
      title: `Color ${pick} → C${c}`,
      description: `Neighbor colors forbidden: {${[...forbidden].map((x) => `C${x}`).join(", ") || "∅"}}. Assigned smallest available color C${c}.`,
      activeVertex: pick,
      visitedVertices: [...colored],
      vertexColors: { ...colors },
      vertexLabels: labels,
      stateSummary: `Colors used: ${numColors}`,
    });
  }

  return {
    id,
    title: id === "dsatur" ? "DSATUR Vertex Coloring" : "Greedy Vertex Coloring (insertion order)",
    directed: false,
    weighted: false,
    vertices,
    edges,
    steps,
  };
}

export function getAlgorithmDemo(id: DemoAlgorithmId): AlgorithmDemo {
  switch (id) {
    case "bfs":
      return generateBfsDemo();
    case "dfs":
      return generateDfsDemo();
    case "dijkstra":
      return generateDijkstraDemo();
    case "bellman-ford":
      return generateBellmanFordDemo();
    case "prim":
      return generatePrimDemo();
    case "kruskal":
      return generateKruskalDemo();
    case "kahn":
      return generateKahnDemo();
    case "greedy-coloring":
      return generateColoringDemo("greedy-coloring");
    case "dsatur":
      return generateColoringDemo("dsatur");
  }
}
