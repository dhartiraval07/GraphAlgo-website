export interface OptionalExtra {
  name: string;
  packages: string;
  installCommand: string;
  purpose: string;
}

export interface BenchmarkEntry {
  suite: string;
  caseName: string;
  vertices: number;
  edges: number;
  minMs: number;
  medianMs: number;
}

export const projectConfig = {
  name: "GraphAlgo",
  packageName: "graphalgo",
  tagline: "Advanced Graph Theory Library for Python",
  description:
    "GraphAlgo is an independently implemented Python library for graph theory, graph algorithms, graph matrices, mathematical properties, transformations, and computational graph analysis.",
  shortDescription:
    "An independently implemented Python library for graph algorithms, graph matrices, mathematical properties, transformations, and computational graph analysis — built solely on the Python standard library.",
  version: "0.1.0.dev0",
  developmentStatus: "Pre-Alpha — Active Development",
  releaseStage: "Pre-Alpha",
  pythonRequires: ">=3.11",
  testedPythonVersions: ["3.11", "3.12", "3.13"],
  runtimeDependencies: "None (Python standard library only)",
  license: "MIT License",
  copyrightHolder: "Dharti Raval",
  copyrightYear: 2026,
  pypiUrl: "https://pypi.org/project/graphalgo/",
  installCommand: "pip install graphalgo",
  sourceInstallCommand: "python -m pip install .",
  editableDevCommand: 'python -m pip install -e ".[dev]"',
  repositoryVisibility: "private" as const,
  /** Keep null while the repository is private so no broken public link is rendered. */
  githubUrl: null as string | null,
  statusBadges: [
    { label: "Python Library", detail: "Python >=3.11" },
    { label: "Active Development", detail: "0.1.0.dev0 Pre-Alpha" },
    { label: "Available on PyPI", detail: "graphalgo" },
    { label: "Independent Implementation", detail: "Zero core runtime deps" },
  ],
  verifiedMetrics: {
    packageModules: 229,
    passingTests: 126,
    branchCoverage: "90%",
    runnableExamples: 7,
  },
  optionalExtras: [
    {
      name: "numerical",
      packages: "numpy>=1.26,<3, scipy>=1.12,<2",
      installCommand: 'pip install "graphalgo[numerical]"',
      purpose: "Optional NumPy and SciPy matrix adapters.",
    },
    {
      name: "viz",
      packages: "matplotlib>=3.8,<4",
      installCommand: 'pip install "graphalgo[viz]"',
      purpose: "Optional Matplotlib graph, matrix, and algorithm plotting adapters.",
    },
    {
      name: "property",
      packages: "hypothesis>=6.100,<7",
      installCommand: 'pip install "graphalgo[property]"',
      purpose: "Optional Hypothesis property-based testing tooling.",
    },
    {
      name: "dev",
      packages: "pytest, pytest-cov, ruff, mypy, build, twine",
      installCommand: 'pip install -e ".[dev]"',
      purpose: "Testing, coverage, linting, strict type checking, and packaging.",
    },
  ] as OptionalExtra[],
  knownLimitations: [
    "0.1.0.dev0 is a pre-alpha release candidate; public APIs may refine prior to 1.0.0.",
    "Pure-Python matrices.eigenvalues supports real symmetric matrices only; general non-symmetric eigenvalue computation requires optional numerical tooling and raises OptionalDependencyError otherwise.",
    "Optional Matplotlib plotting functions raise OptionalDependencyError when matplotlib is absent; pure-Python layouts, standalone SVG export, and ASCII matrix rendering work with zero optional extras.",
    "Combinatorial NP-hard routines (exact coloring, exact domination, Hamiltonian search, canonical labeling, Ramsey witness search, exact characteristic polynomial) enforce explicit size/step budgets (bounded-exact).",
    "Prime-order paley_graph(p) supports primes p ≡ 1 (mod 4) (not composite prime powers).",
    "Weighted algorithms using float conversion (dijkstra, betweenness_centrality, modularity, Matrix eigensolver) follow IEEE-754 precision; exact arithmetic is used for core graph matrices, Bareiss determinants, rank, and characteristic polynomials.",
  ],
  benchmarkEnvironment: {
    python: "3.12.10",
    os: "Windows 11 (8 CPUs)",
    repeats: 3,
    seeds: "1701 (creation), 1702 (traversal), 1703 (shortest paths), 1704 (matrices), 1705 (comparisons)",
    command: "python scripts/run_benchmarks.py --repeats 5",
  },
  benchmarks: [
    { suite: "traversal", caseName: "bfs_er_250_0.04", vertices: 250, edges: 1178, minMs: 0.59, medianMs: 0.61 },
    { suite: "traversal", caseName: "bfs_grid_20x20", vertices: 400, edges: 760, minMs: 1.12, medianMs: 1.65 },
    { suite: "traversal", caseName: "iterative_dfs_er_250_0.04", vertices: 250, edges: 1178, minMs: 1.61, medianMs: 1.61 },
    { suite: "shortest_paths", caseName: "dijkstra_sparse_120", vertices: 120, edges: 444, minMs: 4.51, medianMs: 4.59 },
    { suite: "shortest_paths", caseName: "bellman_ford_sparse_120", vertices: 120, edges: 444, minMs: 3.17, medianMs: 3.54 },
    { suite: "shortest_paths", caseName: "floyd_warshall_dense_50", vertices: 50, edges: 580, minMs: 20.83, medianMs: 21.32 },
    { suite: "algorithm_comparisons", caseName: "mst_kruskal_100", vertices: 100, edges: 478, minMs: 2.31, medianMs: 2.45 },
    { suite: "algorithm_comparisons", caseName: "mst_prim_100", vertices: 100, edges: 478, minMs: 3.55, medianMs: 3.69 },
    { suite: "algorithm_comparisons", caseName: "flow_edmonds_karp_40", vertices: 40, edges: 315, minMs: 2.14, medianMs: 2.18 },
    { suite: "algorithm_comparisons", caseName: "flow_dinic_40", vertices: 40, edges: 315, minMs: 2.17, medianMs: 2.29 },
  ] as BenchmarkEntry[],
  matmulOptimization: {
    caseName: "dense_matmul_80",
    vertices: 80,
    edges: 253,
    repeats: 5,
    beforeMinMs: 58.17,
    beforeMedianMs: 59.4,
    afterMinMs: 6.22,
    afterMedianMs: 8.14,
    speedupMedian: "7.3×",
    summary: "Replaced i-j-k indexing with i-k-j row iteration and zero-skipping in Matrix.__matmul__.",
  },
  philosophy: [
    {
      title: "Independent Implementation",
      description:
        "Core graph storage, data structures, matrices, algorithms, and properties are written directly in Python without wrapping NetworkX, igraph, or other graph libraries.",
    },
    {
      title: "Mathematical Correctness",
      description:
        "Explicit conventions for loops, multiedges, signed/unsigned incidence, absent edges vs. zero weights, and exact vs. floating-point arithmetic.",
    },
    {
      title: "Modular Architecture",
      description:
        "A strictly acyclic 11-layer package graph (Layer 0 stdlib utilities through Layer 10 visualization and I/O) with canonical module ownership.",
    },
    {
      title: "Algorithm Transparency",
      description:
        "Every public algorithm documents preconditions, exactness classification, deterministic tie-breaking, complexity bounds, and raised exceptions.",
    },
    {
      title: "Systematic Testing",
      description:
        "Verified across unit, integration, mathematical identity, edge-case, regression, seeded invariant, and performance smoke test suites.",
    },
    {
      title: "Maintainability",
      description:
        "Strict typing (mypy --strict, py.typed), Ruff linting/formatting, explicit __all__ exports, and immutable frozen result dataclasses.",
    },
    {
      title: "Research-Oriented Computing",
      description:
        "Supports exact Fraction/int matrices, Bareiss determinants, Faddeev-LeVerrier characteristic polynomials, SRG parameters, and Turán/Ramsey bounds.",
    },
    {
      title: "Educational Usefulness",
      description:
        "Clear readable Python implementations and isolated-RNG generators designed for learning, verifying proofs, and exploring discrete mathematics.",
    },
  ],
  intendedUsers: [
    {
      title: "Mathematics Students",
      description: "Verify hand-calculated matrices, degree sequences, planarity tests, and graph-theory theorems directly in Python.",
    },
    {
      title: "Researchers",
      description: "Analyze exact characteristic polynomials, Laplacian spectra, canonical labelings, and extremal bounds with transparent conventions.",
    },
    {
      title: "Python Developers",
      description: "Embed zero-dependency, strictly typed graph data structures and algorithms with predictable exception semantics.",
    },
    {
      title: "Algorithm Enthusiasts",
      description: "Compare textbook traversal, shortest-path, MST, matching, max-flow, and coloring algorithms implemented independently.",
    },
    {
      title: "Computational Scientists",
      description: "Export lossless JSON, GraphML 1.0, Matrix CSV, and Matrix Market files, or opt into NumPy/SciPy adapters when needed.",
    },
    {
      title: "Graph Theory Educators",
      description: "Demonstrate exact loop and multigraph conventions alongside deterministic SVG exports and reproducible generators.",
    },
  ],
};
