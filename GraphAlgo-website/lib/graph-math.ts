import type { ExplorerGraph, GraphEdge, GraphVertex } from "./types";

export interface MatrixResult {
  name: string;
  symbol: string;
  rowLabels: string[];
  colLabels: string[];
  values: (number | null)[][];
  note: string;
  valid: boolean;
  reason?: string;
}

export interface ComputedGraphProperties {
  vertexCount: number;
  edgeCount: number;
  degrees: Record<string, number>;
  degreeSequence: number[];
  connected: boolean;
  componentCount: number;
  components: string[][];
  isSimple: boolean;
  hasLoops: boolean;
  hasParallelEdges: boolean;
  isBipartite: boolean;
  isRegular: boolean;
  regularityDegree: number | null;
  isComplete: boolean;
  density: number;
  adjacencyMatrix: number[][];
}

function circularVertices(ids: string[], cx: number, cy: number, radius: number, offsetAngle = -Math.PI / 2): GraphVertex[] {
  return ids.map((id, index) => {
    const angle = offsetAngle + (2 * Math.PI * index) / ids.length;
    return {
      id,
      x: Math.round(cx + radius * Math.cos(angle)),
      y: Math.round(cy + radius * Math.sin(angle)),
    };
  });
}

function makeEdge(source: string, target: string, weight = 1, idx = 0): GraphEdge {
  return { id: `e-${source}-${target}-${idx}`, source, target, weight };
}

export const SAMPLE_GRAPHS: ExplorerGraph[] = [
  {
    id: "petersen",
    name: "Petersen Graph",
    description: "Famous 3-regular graph on 10 vertices and 15 edges; strongly regular SRG(10, 3, 0, 1).",
    vertices: [
      ...circularVertices(["0", "1", "2", "3", "4"], 280, 195, 132),
      ...circularVertices(["5", "6", "7", "8", "9"], 280, 195, 64),
    ],
    edges: [
      makeEdge("0", "1", 1, 0),
      makeEdge("1", "2", 1, 1),
      makeEdge("2", "3", 1, 2),
      makeEdge("3", "4", 1, 3),
      makeEdge("4", "0", 1, 4),
      makeEdge("0", "5", 1, 5),
      makeEdge("1", "6", 1, 6),
      makeEdge("2", "7", 1, 7),
      makeEdge("3", "8", 1, 8),
      makeEdge("4", "9", 1, 9),
      makeEdge("5", "7", 1, 10),
      makeEdge("7", "9", 1, 11),
      makeEdge("9", "6", 1, 12),
      makeEdge("6", "8", 1, 13),
      makeEdge("8", "5", 1, 14),
    ],
  },
  {
    id: "path",
    name: "Path Graph (P₅)",
    description: "Linear path on 5 vertices with 4 edges; connected, acyclic tree.",
    vertices: [
      { id: "A", x: 88, y: 195 },
      { id: "B", x: 184, y: 195 },
      { id: "C", x: 280, y: 195 },
      { id: "D", x: 376, y: 195 },
      { id: "E", x: 472, y: 195 },
    ],
    edges: [
      makeEdge("A", "B", 2, 0),
      makeEdge("B", "C", 3, 1),
      makeEdge("C", "D", 1, 2),
      makeEdge("D", "E", 4, 3),
    ],
  },
  {
    id: "cycle",
    name: "Cycle Graph (C₆)",
    description: "Simple 2-regular cycle on 6 vertices; bipartite because its length is even.",
    vertices: circularVertices(["0", "1", "2", "3", "4", "5"], 280, 195, 122),
    edges: [
      makeEdge("0", "1", 1, 0),
      makeEdge("1", "2", 2, 1),
      makeEdge("2", "3", 1, 2),
      makeEdge("3", "4", 3, 3),
      makeEdge("4", "5", 2, 4),
      makeEdge("5", "0", 1, 5),
    ],
  },
  {
    id: "complete",
    name: "Complete Graph (K₅)",
    description: "Every pair of distinct vertices is adjacent; 10 edges, 4-regular, non-planar.",
    vertices: circularVertices(["A", "B", "C", "D", "E"], 280, 195, 126),
    edges: [
      makeEdge("A", "B", 2, 0),
      makeEdge("A", "C", 4, 1),
      makeEdge("A", "D", 3, 2),
      makeEdge("A", "E", 1, 3),
      makeEdge("B", "C", 2, 4),
      makeEdge("B", "D", 5, 5),
      makeEdge("B", "E", 3, 6),
      makeEdge("C", "D", 1, 7),
      makeEdge("C", "E", 4, 8),
      makeEdge("D", "E", 2, 9),
    ],
  },
  {
    id: "star",
    name: "Star Graph (S₆)",
    description: "Single hub vertex connected to 5 leaves; tree and complete bipartite K₁,₅.",
    vertices: [
      { id: "H", x: 280, y: 195 },
      ...circularVertices(["1", "2", "3", "4", "5"], 280, 195, 125),
    ],
    edges: [
      makeEdge("H", "1", 1, 0),
      makeEdge("H", "2", 2, 1),
      makeEdge("H", "3", 3, 2),
      makeEdge("H", "4", 2, 3),
      makeEdge("H", "5", 1, 4),
    ],
  },
  {
    id: "bipartite",
    name: "Bipartite Graph (K₃,₃)",
    description: "Complete bipartite graph with two parts of size 3; 9 edges, 3-regular, non-planar.",
    vertices: [
      { id: "U1", x: 165, y: 95 },
      { id: "U2", x: 165, y: 195 },
      { id: "U3", x: 165, y: 295 },
      { id: "V1", x: 395, y: 95 },
      { id: "V2", x: 395, y: 195 },
      { id: "V3", x: 395, y: 295 },
    ],
    edges: [
      makeEdge("U1", "V1", 1, 0),
      makeEdge("U1", "V2", 2, 1),
      makeEdge("U1", "V3", 3, 2),
      makeEdge("U2", "V1", 2, 3),
      makeEdge("U2", "V2", 1, 4),
      makeEdge("U2", "V3", 4, 5),
      makeEdge("U3", "V1", 3, 6),
      makeEdge("U3", "V2", 2, 7),
      makeEdge("U3", "V3", 1, 8),
    ],
  },
];

export function cloneGraph(graph: ExplorerGraph): ExplorerGraph {
  return {
    ...graph,
    vertices: graph.vertices.map((v) => ({ ...v })),
    edges: graph.edges.map((e) => ({ ...e })),
  };
}

function buildIndexMap(vertices: GraphVertex[]): Map<string, number> {
  const map = new Map<string, number>();
  vertices.forEach((v, i) => map.set(v.id, i));
  return map;
}

export function buildAdjacencyList(vertices: GraphVertex[], edges: GraphEdge[]): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  for (const v of vertices) adj.set(v.id, []);
  for (const e of edges) {
    if (!adj.has(e.source) || !adj.has(e.target)) continue;
    adj.get(e.source)!.push(e.target);
    if (e.source !== e.target) {
      adj.get(e.target)!.push(e.source);
    }
  }
  return adj;
}

/**
 * Unweighted adjacency matrix following GraphAlgo's default undirected convention:
 * mode="multiplicity", loop_convention="two" (A[i][i] = 2 * loop_count).
 */
export function computeAdjacencyMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const idx = buildIndexMap(vertices);
  const mat = Array.from({ length: n }, () => Array<number>(n).fill(0));
  for (const e of edges) {
    const i = idx.get(e.source);
    const j = idx.get(e.target);
    if (i === undefined || j === undefined) continue;
    if (i === j) {
      mat[i][i] += 2;
    } else {
      mat[i][j] += 1;
      mat[j][i] += 1;
    }
  }
  return mat;
}

export function computeDegreeMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const adj = computeAdjacencyMatrix(vertices, edges);
  const mat = Array.from({ length: n }, () => Array<number>(n).fill(0));
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < n; j++) sum += adj[i][j];
    mat[i][i] = sum;
  }
  return mat;
}

/** Unsigned undirected incidence matrix B (n x m); loop column entry is 2. */
export function computeIncidenceMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const m = edges.length;
  const idx = buildIndexMap(vertices);
  const mat = Array.from({ length: n }, () => Array<number>(m).fill(0));
  edges.forEach((e, k) => {
    const i = idx.get(e.source);
    const j = idx.get(e.target);
    if (i === undefined || j === undefined) return;
    if (i === j) {
      mat[i][k] = 2;
    } else {
      mat[i][k] = 1;
      mat[j][k] = 1;
    }
  });
  return mat;
}

/** Combinatorial Laplacian L = D - A (loops cancel on diagonal). */
export function computeLaplacianMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const a = computeAdjacencyMatrix(vertices, edges);
  const d = computeDegreeMatrix(vertices, edges);
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => d[i][j] - a[i][j])
  );
}

/** Signless Laplacian Q = D + A = B B^T under undirected loop_convention="two". */
export function computeSignlessLaplacianMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const a = computeAdjacencyMatrix(vertices, edges);
  const d = computeDegreeMatrix(vertices, edges);
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => d[i][j] + a[i][j])
  );
}

/** Symmetric normalized Laplacian matching Chung (1997) with isolated vertex diagonal = 0. */
export function computeNormalizedLaplacianMatrix(vertices: GraphVertex[], edges: GraphEdge[]): number[][] {
  const n = vertices.length;
  const a = computeAdjacencyMatrix(vertices, edges);
  const deg = a.map((row) => row.reduce((acc, v) => acc + v, 0));
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      if (deg[i] === 0 || deg[j] === 0) return 0;
      if (i === j) return 1 - a[i][i] / deg[i];
      return -a[i][j] / Math.sqrt(deg[i] * deg[j]);
    })
  );
}

/** Seidel matrix S = J - I - 2A (defined only for simple undirected unweighted graphs). */
export function computeSeidelMatrix(vertices: GraphVertex[], edges: GraphEdge[]): { valid: boolean; matrix: number[][]; reason?: string } {
  const props = computeGraphProperties(vertices, edges);
  if (!props.isSimple) {
    return {
      valid: false,
      matrix: [],
      reason: "Seidel matrix is defined only for simple undirected graphs (no self-loops or parallel edges).",
    };
  }
  const n = vertices.length;
  const a = props.adjacencyMatrix;
  const matrix = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      if (i === j) return 0;
      return a[i][j] > 0 ? -1 : 1;
    })
  );
  return { valid: true, matrix };
}

export function computeGraphProperties(vertices: GraphVertex[], edges: GraphEdge[]): ComputedGraphProperties {
  const n = vertices.length;
  const validIds = new Set(vertices.map((v) => v.id));
  const validEdges = edges.filter((e) => validIds.has(e.source) && validIds.has(e.target));
  const m = validEdges.length;

  let hasLoops = false;
  let hasParallelEdges = false;
  const seenPairs = new Set<string>();
  const degrees: Record<string, number> = {};
  for (const v of vertices) degrees[v.id] = 0;

  for (const e of validEdges) {
    if (e.source === e.target) {
      hasLoops = true;
      degrees[e.source] += 2;
    } else {
      degrees[e.source] += 1;
      degrees[e.target] += 1;
    }
    const pairKey = e.source < e.target ? `${e.source}\0${e.target}` : `${e.target}\0${e.source}`;
    if (seenPairs.has(pairKey)) hasParallelEdges = true;
    seenPairs.add(pairKey);
  }

  const isSimple = !hasLoops && !hasParallelEdges;
  const degreeSequence = vertices.map((v) => degrees[v.id]).sort((a, b) => b - a);
  const adj = buildAdjacencyList(vertices, validEdges);

  // Connected components via BFS
  const visited = new Set<string>();
  const components: string[][] = [];
  for (const v of vertices) {
    if (visited.has(v.id)) continue;
    const comp: string[] = [];
    const queue: string[] = [v.id];
    visited.add(v.id);
    while (queue.length > 0) {
      const cur = queue.shift()!;
      comp.push(cur);
      for (const nbr of adj.get(cur) ?? []) {
        if (!visited.has(nbr)) {
          visited.add(nbr);
          queue.push(nbr);
        }
      }
    }
    components.push(comp);
  }

  const componentCount = components.length;
  const connected = componentCount <= 1;

  // Bipartiteness check via BFS 2-coloring (self-loop makes graph non-bipartite)
  let isBipartite = !hasLoops;
  if (isBipartite) {
    const color = new Map<string, number>();
    for (const v of vertices) {
      if (color.has(v.id)) continue;
      color.set(v.id, 0);
      const queue = [v.id];
      while (queue.length > 0 && isBipartite) {
        const cur = queue.shift()!;
        const nextColor = 1 - color.get(cur)!;
        for (const nbr of adj.get(cur) ?? []) {
          if (!color.has(nbr)) {
            color.set(nbr, nextColor);
            queue.push(nbr);
          } else if (color.get(nbr) !== nextColor) {
            isBipartite = false;
            break;
          }
        }
      }
    }
  }

  const isRegular = n > 0 && degreeSequence.every((d) => d === degreeSequence[0]);
  const regularityDegree = isRegular ? degreeSequence[0] : null;
  const maxSimpleEdges = n > 1 ? (n * (n - 1)) / 2 : 0;
  const isComplete = isSimple && n >= 1 && m === maxSimpleEdges;
  const density = maxSimpleEdges > 0 ? m / maxSimpleEdges : 0;

  return {
    vertexCount: n,
    edgeCount: m,
    degrees,
    degreeSequence,
    connected,
    componentCount,
    components,
    isSimple,
    hasLoops,
    hasParallelEdges,
    isBipartite,
    isRegular,
    regularityDegree,
    isComplete,
    density,
    adjacencyMatrix: computeAdjacencyMatrix(vertices, validEdges),
  };
}

export function getMatrixByKey(
  vertices: GraphVertex[],
  edges: GraphEdge[],
  key: "adjacency" | "degree" | "incidence" | "laplacian" | "signless" | "normalized" | "seidel"
): MatrixResult {
  const rowLabels = vertices.map((v) => v.id);
  const edgeLabels = edges.map((e, i) => `e${i}`);
  switch (key) {
    case "adjacency":
      return {
        name: "Adjacency Matrix",
        symbol: "A",
        rowLabels,
        colLabels: rowLabels,
        values: computeAdjacencyMatrix(vertices, edges),
        note: "Undirected multiplicity mode with loop_convention='two' (diagonal = 2 * loops).",
        valid: true,
      };
    case "degree":
      return {
        name: "Degree Matrix",
        symbol: "D",
        rowLabels,
        colLabels: rowLabels,
        values: computeDegreeMatrix(vertices, edges),
        note: "Diagonal matrix with D[i,i] = deg(vᵢ); self-loops contribute 2.",
        valid: true,
      };
    case "incidence":
      return {
        name: "Incidence Matrix",
        symbol: "B",
        rowLabels,
        colLabels: edgeLabels,
        values: computeIncidenceMatrix(vertices, edges),
        note: "Unsigned undirected incidence (n × m); loop entries equal 2.",
        valid: true,
      };
    case "laplacian":
      return {
        name: "Combinatorial Laplacian",
        symbol: "L",
        rowLabels,
        colLabels: rowLabels,
        values: computeLaplacianMatrix(vertices, edges),
        note: "L = D - A; symmetric, positive semidefinite, row sums equal 0.",
        valid: true,
      };
    case "signless":
      return {
        name: "Signless Laplacian",
        symbol: "Q",
        rowLabels,
        colLabels: rowLabels,
        values: computeSignlessLaplacianMatrix(vertices, edges),
        note: "Q = D + A = B Bᵀ under undirected loop_convention='two'.",
        valid: true,
      };
    case "normalized":
      return {
        name: "Normalized Laplacian",
        symbol: "ℒ",
        rowLabels,
        colLabels: rowLabels,
        values: computeNormalizedLaplacianMatrix(vertices, edges),
        note: "Symmetric normalized Laplacian (Chung 1997); isolated vertices have entry 0; eigenvalues lie in [0, 2].",
        valid: true,
      };
    case "seidel": {
      const seidel = computeSeidelMatrix(vertices, edges);
      return {
        name: "Seidel Matrix",
        symbol: "S",
        rowLabels,
        colLabels: rowLabels,
        values: seidel.matrix,
        note: "S = J - I - 2A with entries in {-1, 0, +1}.",
        valid: seidel.valid,
        reason: seidel.reason,
      };
    }
  }
}
