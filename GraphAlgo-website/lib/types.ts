export type ImplementationStatus =
  | "Implemented"
  | "Testing"
  | "Documented"
  | "In Development"
  | "Planned"
  | "Released";

export type ExactnessLabel = "exact" | "bounded-exact" | "approximate" | "heuristic";

export interface FeatureItem {
  id: string;
  title: string;
  icon:
    | "database"
    | "layers"
    | "git-branch"
    | "grid-3x3"
    | "sigma"
    | "combine"
    | "sparkles"
    | "activity"
    | "eye"
    | "shield-check";
  modulePath: string;
  shortDescription: string;
  highlights: string[];
  status: ImplementationStatus;
  statusNote: string;
  docHref: string;
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  latex?: string;
  bullets?: string[];
  code?: {
    filename?: string;
    language: "python" | "bash" | "text";
    content: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    tone: "info" | "note" | "warning";
    title: string;
    body: string;
  };
}

export interface DocPage {
  slug: string;
  category: string;
  title: string;
  summary: string;
  status: ImplementationStatus;
  moduleRef?: string;
  sections: DocSection[];
}

export interface AlgorithmEntry {
  slug: string;
  name: string;
  category:
    | "Traversal"
    | "Shortest Paths"
    | "Minimum Spanning Tree"
    | "Connectivity"
    | "Topological Sorting"
    | "Network Flow"
    | "Graph Coloring";
  modulePath: string;
  symbolName: string;
  signature: string;
  status: ImplementationStatus;
  exactness: ExactnessLabel;
  shortDescription: string;
  mathematicalDefinition: string;
  definitionLatex?: string;
  purpose: string;
  inputDescription: string;
  outputDescription: string;
  assumptions: string[];
  steps: string[];
  pseudocode: string;
  timeComplexity: string;
  spaceComplexity: string;
  limitations: string[];
  pythonExample: string;
  expectedOutput: string;
  demoId?:
    | "bfs"
    | "dfs"
    | "dijkstra"
    | "bellman-ford"
    | "prim"
    | "kruskal"
    | "kahn"
    | "greedy-coloring"
    | "dsatur";
}

export interface MatrixEntry {
  id: string;
  name: string;
  symbol: string;
  modulePath: string;
  symbolName: string;
  status: ImplementationStatus;
  arithmetic: "Exact (int / Fraction)" | "Floating-point (float)" | "Exact or float";
  definition: string;
  formulaLatex: string;
  conventions: string[];
  properties: string[];
  applications: string[];
  pythonExample: string;
  explorerMatrixKey?: "adjacency" | "degree" | "incidence" | "laplacian" | "signless" | "normalized" | "seidel";
}

export interface ExampleEntry {
  id: string;
  title: string;
  category:
    | "Basic graph creation"
    | "Graph manipulation"
    | "Traversal"
    | "Shortest paths"
    | "Graph matrices"
    | "Graph properties"
    | "Graph generation"
    | "Advanced analysis";
  description: string;
  verifiedSource: string;
  code: string;
  expectedOutput: string;
  explanation: string;
  docHref: string;
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  status: ImplementationStatus;
  secondaryStatuses?: ImplementationStatus[];
  summary: string;
  deliverables: string[];
  verificationNote: string;
  plannedForStable: string[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  category: "Documentation" | "Algorithms" | "Matrices" | "Examples" | "Features" | "Roadmap";
  description: string;
  href: string;
  keywords: string[];
}

/* Interactive graph explorer types */
export interface GraphVertex {
  id: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  weight: number;
}

export interface ExplorerGraph {
  id: string;
  name: string;
  description: string;
  vertices: GraphVertex[];
  edges: GraphEdge[];
  directed?: boolean;
}
