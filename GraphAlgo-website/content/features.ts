import type { FeatureItem } from "@/lib/types";

export const features: FeatureItem[] = [
  {
    id: "core-data-structures",
    title: "Graph Data Structures",
    icon: "database",
    modulePath: "graphalgo.core & graphalgo.data_structures",
    shortDescription:
      "Explicit UndirectedGraph and DirectedGraph models with immutable GraphType flags, strict validation, monotonic EdgeKeys, and stdlib-only containers.",
    highlights: [
      "Simple, weighted, looped, and multigraph modes",
      "Strict label rules (rejects None, bool, NaN)",
      "Snapshot tuples and fail-fast _version-checked iterators",
      "Stack, Queue, Deque, BinaryHeap, PriorityQueue, IndexedPriorityQueue, DisjointSet",
    ],
    status: "Implemented",
    statusNote: "Pre-alpha 0.1.0.dev0; unit-tested & documented (API may refine before 1.0.0)",
    docHref: "/docs/core-graph-creation",
  },
  {
    id: "representations",
    title: "Graph Representations",
    icon: "layers",
    modulePath: "graphalgo.representations & graphalgo.conversions",
    shortDescription:
      "Immutable snapshot encodings covering adjacency lists/dicts/matrices, edge lists, signed/unsigned incidence matrices, and pure-Python CSR sparse encoding.",
    highlights: [
      "AdjacencyListRepresentation & AdjacencyDictRepresentation",
      "AdjacencyMatrixRepresentation & IncidenceMatrixRepresentation",
      "SparseRepresentation (pure-Python CSR)",
      "Loss-aware conversions with ERROR, WARN, and REPORT policies",
    ],
    status: "Implemented",
    statusNote: "Unified onto matrix engine table builders with round-trip tests",
    docHref: "/docs/representation-adjacency-list",
  },
  {
    id: "algorithms",
    title: "Graph Algorithms",
    icon: "git-branch",
    modulePath: "graphalgo.algorithms",
    shortDescription:
      "Independently implemented traversal, shortest path, MST, connectivity, cycle, Eulerian/Hamiltonian, matching, max-flow, coloring, and centrality families.",
    highlights: [
      "BFS, iterative/recursive DFS, bidirectional & heuristic search",
      "Dijkstra, Bellman-Ford, Floyd-Warshall, Johnson, A*, Yen k-shortest",
      "Prim, Kruskal, Borůvka, Tarjan, Kosaraju, Kahn's topo sort",
      "Hopcroft-Karp, Edmonds' Blossom, Ford-Fulkerson, Edmonds-Karp, Dinic",
    ],
    status: "Implemented",
    statusNote: "Verified against mathematical identities and brute-force small-graph oracles",
    docHref: "/algorithms",
  },
  {
    id: "matrices",
    title: "Graph Matrices",
    icon: "grid-3x3",
    modulePath: "graphalgo.matrices",
    shortDescription:
      "Pure-Python dense Matrix and DOK SparseMatrix engine with exact arithmetic for core graph matrices, Bareiss determinant, rank, decompositions, and symmetric eigenvalues.",
    highlights: [
      "Adjacency, Degree, Incidence, Combinatorial/Signless/Normalized Laplacians",
      "Distance, Reachability, Transition, Seidel, and walk/path-count matrices",
      "LU, QR, Cholesky, Bareiss exact determinant, and Jacobi eigensolver",
      "Optional NumPy / SciPy adapters via graphalgo[numerical]",
    ],
    status: "Implemented",
    statusNote: "Non-symmetric eigensolver intentionally requires optional numerical extra",
    docHref: "/matrices",
  },
  {
    id: "properties",
    title: "Mathematical Properties",
    icon: "sigma",
    modulePath: "graphalgo.properties",
    shortDescription:
      "Side-effect-free predicates and invariants covering degree sequences, distance metrics, trees, cycles, bipartiteness, regularity, completeness, and DMP planarity.",
    highlights: [
      "Havel-Hakimi graphic sequence check & weighted strengths",
      "Eccentricity, radius, diameter, center, periphery",
      "Exact girth, Bron-Kerbosch clique/independence numbers, Dirac/Ore",
      "DMP planarity testing with combinatorial face embeddings",
    ],
    status: "Implemented",
    statusNote: "Pre-alpha; Euler formula and classical counterexamples verified",
    docHref: "/docs/property-degree",
  },
  {
    id: "operations",
    title: "Graph Operations",
    icon: "combine",
    modulePath: "graphalgo.operations",
    shortDescription:
      "Non-mutating graph algebra and structural transformations preserving explicit GraphType and weight policies.",
    highlights: [
      "Union, intersection, difference, complement, disjoint union, join",
      "Cartesian, tensor, strong, and lexicographic products",
      "Vertex/edge-induced subgraphs, edge contraction, subdivision",
      "Line graph, graph power, transitive closure, underlying undirected",
    ],
    status: "Implemented",
    statusNote: "Pre-alpha; complement involution and product formulas tested",
    docHref: "/docs/op-set-operations",
  },
  {
    id: "generators",
    title: "Graph Generators",
    icon: "sparkles",
    modulePath: "graphalgo.generators & graphalgo.special_graphs",
    shortDescription:
      "Deterministic parameterized builders, isolated-RNG random graph models, maximal planar triangulations, and named special graph families.",
    highlights: [
      "Path, cycle, complete, star, wheel, grid, hypercube, circulant",
      "Balanced/Prüfer/random trees & bipartite/multipartite graphs",
      "Seeded Erdős-Rényi, Barabási-Albert, Watts-Strogatz (local RNG)",
      "Petersen, friendship, Paley (p ≡ 1 mod 4), lattice, triangular SRG",
    ],
    status: "Implemented",
    statusNote: "Composite prime-power Paley graphs are not implemented (planned/out of scope)",
    docHref: "/examples?category=Graph+generation",
  },
  {
    id: "advanced",
    title: "Algebraic Graph Theory",
    icon: "activity",
    modulePath: "graphalgo.advanced",
    shortDescription:
      "Spectral analysis, exact characteristic polynomials, isomorphism & canonical labeling, decompositions, extremal bounds, community detection, and domination.",
    highlights: [
      "Exact Faddeev-LeVerrier characteristic polynomial over Fraction",
      "Fiedler value, graph energy, Kirchhoff & Estrada indices",
      "1-WL + backtracking isomorphism & bounded-exact canonical labeling",
      "Block/ear/tree/modular decompositions, Turán, Ramsey, modularity, domination",
    ],
    status: "Implemented",
    statusNote: "NP-hard routines enforce explicit size/step budgets (bounded-exact)",
    docHref: "/docs/adv-algebraic",
  },
  {
    id: "visualization",
    title: "Visualization",
    icon: "eye",
    modulePath: "graphalgo.visualization & graphalgo.io",
    shortDescription:
      "Pure-Python graph layouts, immutable styles, standalone SVG export, ASCII matrix previews, portable I/O formats, and lazy optional Matplotlib adapters.",
    highlights: [
      "Circular, grid, shell, bipartite, spectral, and spring layouts",
      "Standalone SVG export with arrowheads, loops, and parallel curves",
      "Versioned lossless JSON, XXE-safe GraphML 1.0, CSV, Matrix Market",
      "Optional Matplotlib plotting via graphalgo[viz]",
    ],
    status: "Implemented",
    statusNote: "Interactive browser widgets live on this website as client-side simulations",
    docHref: "/docs/getting-started-structure",
  },
  {
    id: "testing",
    title: "Testing and Verification",
    icon: "shield-check",
    modulePath: "tests/ & scripts/",
    shortDescription:
      "Structured verification covering unit, integration, mathematical identity, edge-case, regression, seeded invariant, and performance smoke suites.",
    highlights: [
      "126 passing tests with 90% branch coverage (pre-alpha audit)",
      "Cross-algorithm agreement (Dijkstra/BF/FW, Prim/Kruskal/Borůvka, flow)",
      "Ruff lint/format, mypy --strict, and API reference --check",
      "Release-check validation for wheel/sdist contents and twine check",
    ],
    status: "Testing",
    statusNote: "Ongoing hardening prior to public 1.0.0 stable API guarantee",
    docHref: "/roadmap",
  },
];
