import type { DocPage } from "@/lib/types";

export const docCategories = [
  "Getting Started",
  "API Reference",
  "Core Graph Engine",
  "Graph Representations",
  "Graph Algorithms",
  "Mathematical Foundations",
  "Operations and Transformations",
  "Advanced Graph Theory",
  "Examples & Versions",
] as const;

export const docPages: DocPage[] = [
  /* ---------- GETTING STARTED ---------- */
  {
    slug: "introduction",
    category: "Getting Started",
    title: "Introduction",
    summary: "What GraphAlgo is, its independent stdlib-only design, and its pre-alpha scope (0.1.0.dev0).",
    status: "Documented",
    moduleRef: "graphalgo",
    sections: [
      {
        id: "overview",
        heading: "Overview",
        paragraphs: [
          "GraphAlgo is an independently implemented Python library (>=3.11) for graph theory, graph algorithms, graph matrices, mathematical graph properties, structural operations, algebraic graph theory, pure-Python SVG visualization, and portable import/export.",
          "Its core uses only the Python standard library and never wraps NetworkX, igraph, or other graph libraries. Optional extras exist solely for NumPy/SciPy matrix adapters, Matplotlib plotting, Hypothesis property testing, and development tooling.",
        ],
        callout: {
          tone: "note",
          title: "Pre-Alpha Notice (0.1.0.dev0)",
          body: "GraphAlgo is under active development. The full 14-subpackage library is implemented and tested, while public APIs may refine prior to a stable 1.0.0 release. The GitHub repository is currently private.",
        },
      },
      {
        id: "design-pillars",
        heading: "Core Design Principles",
        bullets: [
          "Explicit semantics: simple, weighted, looped, and multigraph policies are encoded on immutable GraphType descriptors.",
          "No silent data loss: structural conversions enforce explicit LossPolicy (ERROR, WARN, REPORT) and AggregationPolicy.",
          "Exactness transparency: every algorithm and property documents exact, bounded-exact, approximate, or heuristic behavior.",
          "Deterministic tie-breaking: follows vertex and edge insertion order rather than hash-seed-dependent iteration.",
          "Strict typing: full type annotations with py.typed and mypy --strict compliance.",
        ],
      },
    ],
  },
  {
    slug: "installation",
    category: "Getting Started",
    title: "Installation",
    summary: "Install GraphAlgo from PyPI, configure optional extras, and verify Python requirements.",
    status: "Documented",
    moduleRef: "pyproject.toml",
    sections: [
      {
        id: "pypi",
        heading: "Install from PyPI",
        paragraphs: ["Core GraphAlgo has zero mandatory runtime dependencies and requires Python 3.11 or newer."],
        code: {
          language: "bash",
          content: "pip install graphalgo",
        },
      },
      {
        id: "extras",
        heading: "Optional Extras",
        table: {
          headers: ["Extra", "Dependencies", "Purpose"],
          rows: [
            ["numerical", "numpy>=1.26,<3, scipy>=1.12,<2", "Optional NumPy/SciPy matrix adapters"],
            ["viz", "matplotlib>=3.8,<4", "Optional Matplotlib graph/matrix/algorithm plots"],
            ["property", "hypothesis>=6.100,<7", "Optional Hypothesis property-based testing"],
            ["dev", "pytest, pytest-cov, ruff, mypy, build, twine", "Testing, linting, typing, and packaging"],
          ],
        },
        paragraphs: [
          "Pure-Python layouts, immutable styles, standalone SVG export, ASCII matrix previews, and all I/O formats (JSON, GraphML 1.0, edge list, adjacency list, Matrix CSV, Matrix Market) work without installing any optional extra.",
        ],
      },
    ],
  },
  {
    slug: "getting-started-quickstart",
    category: "Getting Started",
    title: "Quick Start",
    summary: "Build a weighted graph, run Dijkstra and Kruskal, compute graph spectra, and export lossless JSON and SVG.",
    status: "Documented",
    sections: [
      {
        id: "construct-and-solve",
        heading: "Construct a Graph and Run Algorithms",
        paragraphs: ["GraphAlgo uses strict explicit vertex creation by default (create_vertices=False)."],
        code: {
          filename: "quickstart.py",
          language: "python",
          content: `from graphalgo.algorithms.shortest_path import dijkstra
from graphalgo.algorithms.spanning_tree import kruskal
from graphalgo.core.undirected_graph import UndirectedGraph
from graphalgo.properties import is_connected

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C", "D"])
g.add_edge("A", "B", weight=1.5)
g.add_edge("B", "C", weight=2.0)
g.add_edge("C", "D", weight=1.0)
g.add_edge("A", "D", weight=10.0)

print(is_connected(g))            # True
print(dijkstra(g, "A").distances) # {'A': 0.0, 'B': 1.5, 'C': 3.5, 'D': 4.5}
print(kruskal(g).total_weight)    # 4.5`,
        },
      },
      {
        id: "matrices-and-export",
        heading: "Matrices, Spectra, SVG, and JSON",
        code: {
          language: "python",
          content: `from graphalgo.advanced import algebraic_connectivity, characteristic_polynomial
from graphalgo.generators.basic import complete_graph
from graphalgo.io import dumps_graph_json, loads_graph_json
from graphalgo.matrices import laplacian_matrix
from graphalgo.visualization import export_graph_svg

k4 = complete_graph(4)
print(laplacian_matrix(k4).shape)                    # (4, 4)
print(algebraic_connectivity(k4))                    # ~4.0
print(characteristic_polynomial(complete_graph(3)))  # (1, 0, -3, -2)

svg = export_graph_svg(k4, title="K4")
k4_roundtrip = loads_graph_json(dumps_graph_json(k4))`,
        },
      },
    ],
  },
  {
    slug: "getting-started-structure",
    category: "Getting Started",
    title: "Package Structure",
    summary: "Overview of all 14 subpackages and GraphAlgo's strictly acyclic 11-layer import architecture.",
    status: "Documented",
    moduleRef: "docs/architecture.md",
    sections: [
      {
        id: "layers",
        heading: "Acyclic Layer Architecture",
        paragraphs: [
          "Modules are organized into 11 strictly acyclic layers so lower layers (data structures, core, matrices) never depend on higher-level algorithms or optional visualization extras.",
        ],
        code: {
          language: "text",
          content: `Layer 0:  utils (stdlib only) | data_structures (stdlib only)
Layer 1:  core (stdlib only; zero imports from utils/data_structures)
Layer 2:  matrices (depends on core, utils; optional numerical adapters)
Layer 3:  representations (depends on core, matrices, utils)
Layer 4:  conversions (depends on core, representations, matrices, utils)
Layer 5:  algorithms (depends on core, data_structures, matrices, utils)
Layer 6:  properties (depends on core, algorithms, matrices, utils)
Layer 7:  operations, generators (depends on core, properties, utils)
Layer 8:  special_graphs (delegates to generators, operations)
Layer 9:  advanced (depends on core, matrices, algorithms, properties, operations, utils)
Layer 10: visualization, io (depends on core, representations, matrices, conversions, utils)`,
        },
      },
      {
        id: "subpackages",
        heading: "Package Map",
        table: {
          headers: ["Subpackage", "Responsibility"],
          rows: [
            ["graphalgo.core", "Graph models, GraphType, protocols, validation, exceptions"],
            ["graphalgo.data_structures", "Stack, Queue, Deque, BinaryHeap, PriorityQueue, IndexedPriorityQueue, DisjointSet"],
            ["graphalgo.representations", "Immutable snapshots (adj list/dict/matrix, edge list, incidence, CSR sparse)"],
            ["graphalgo.matrices", "Dense Matrix, SparseMatrix, graph matrices, Bareiss det, decompositions, Jacobi eigensolver"],
            ["graphalgo.conversions", "Loss-aware conversions and ConversionRegistry"],
            ["graphalgo.algorithms", "11 domains: traversal, topo sort, search, shortest paths, MST, connectivity, cycles, matching, flow, coloring, centrality"],
            ["graphalgo.properties", "Predicates, degree/distance/structural invariants, DMP planarity"],
            ["graphalgo.operations", "Set operations, products, subgraphs, contraction, subdivision, line graphs"],
            ["graphalgo.generators", "Classical, trees, bipartite, regular, isolated-RNG random models, maximal planar"],
            ["graphalgo.special_graphs", "Named families: Petersen, friendship, Paley, lattice, triangular SRG"],
            ["graphalgo.advanced", "Spectral, isomorphism, decomposition, extremal/Ramsey, community, domination"],
            ["graphalgo.visualization", "Pure-Python layouts, styles, SVG export, ASCII matrix, optional Matplotlib"],
            ["graphalgo.io", "JSON v1, XXE-safe GraphML 1.0, edge/adj lists, Matrix CSV, Matrix Market"],
            ["graphalgo.utils", "Layer 0 ordering, numeric, validation, iterator, and helper utilities"],
          ],
        },
      },
    ],
  },
  {
    slug: "python-requirements",
    category: "Getting Started",
    title: "Python Requirements",
    summary: "Supported Python versions, stdlib features used, and optional extra boundaries.",
    status: "Documented",
    sections: [
      {
        id: "versions",
        heading: "Supported Python Versions",
        paragraphs: [
          "GraphAlgo requires Python >=3.11 and lists Python 3.11, 3.12, and 3.13 in its package classifiers. Python 3.11 enables enum.StrEnum, typing.Self, dataclass(slots=True), and modern union/generic syntax.",
        ],
        bullets: [
          "Core runtime dependencies: none (standard library only).",
          "Type checking verified with mypy --strict and packaged py.typed marker.",
          "Planned 1.0.0 milestone: confirm public API stability across future Python releases.",
        ],
      },
    ],
  },

  /* ---------- CORE GRAPH ENGINE ---------- */
  {
    slug: "core-graph-creation",
    category: "Core Graph Engine",
    title: "Graph Creation & Types",
    summary: "Immutable GraphType descriptors, concrete constructors, and the create_graph factory.",
    status: "Implemented",
    moduleRef: "graphalgo.core",
    sections: [
      {
        id: "graph-types",
        heading: "GraphDirection & GraphType",
        paragraphs: [
          "Every graph stores an immutable GraphType descriptor encoding direction, weightedness, self-loop permission, and parallel-edge permission. Changing any flag produces a new graph via graphalgo.conversions with explicit loss tracking.",
        ],
        code: {
          language: "python",
          content: `from graphalgo import (
    SIMPLE_DIRECTED,
    SIMPLE_UNDIRECTED,
    WEIGHTED_UNDIRECTED,
    DirectedGraph,
    UndirectedGraph,
    create_graph,
)

g1 = UndirectedGraph()                       # simple unweighted by default
g2 = DirectedGraph(weighted=True, allow_loops=True)
g3 = create_graph(WEIGHTED_UNDIRECTED)       # factory using preset descriptor`,
        },
      },
      {
        id: "presets",
        heading: "Built-in GraphType Presets",
        bullets: [
          "SIMPLE_UNDIRECTED, SIMPLE_DIRECTED",
          "WEIGHTED_UNDIRECTED, WEIGHTED_DIRECTED",
          "UNDIRECTED_MULTIGRAPH, DIRECTED_MULTIGRAPH",
          "WEIGHTED_UNDIRECTED_MULTIGRAPH, WEIGHTED_DIRECTED_MULTIGRAPH",
        ],
      },
    ],
  },
  {
    slug: "core-vertices-edges",
    category: "Core Graph Engine",
    title: "Vertices, Edges & Weights",
    summary: "Label validation rules, monotonic EdgeKeys, strict weight policies, and fail-fast iteration.",
    status: "Implemented",
    moduleRef: "graphalgo.core.{vertex,edge,validation}",
    sections: [
      {
        id: "labels",
        heading: "Vertex Label Rules",
        bullets: [
          "Any unique hashable label V is accepted, including mixed unorderable types (e.g., int and str in the same graph).",
          "None is rejected (reserved sentinel for absent edge / no predecessor).",
          "bool (True, False) is rejected because True == 1 and False == 0 collide silently in Python dicts.",
          "float('nan') and Decimal('NaN') are rejected because non-reflexive equality breaks dict/set lookup.",
        ],
      },
      {
        id: "edges-and-weights",
        heading: "Edges, Multigraph Keys, and Weights",
        bullets: [
          "Auto-assigned integer EdgeKeys (0, 1, 2, …) are strictly monotonic and never reused after deletion.",
          "On weighted graphs, Weight = int | float | Fraction | Decimal; omitting weight raises InvalidWeightError (no silent default to 1).",
          "Zero weights (0, 0.0) are valid real edges and never conflated with absent edges (None).",
          "Snapshots (vertices(), edges(), neighbors()) return immutable tuples safe to iterate during mutation; lazy iter_*() methods are fail-fast and raise GraphMutationError on concurrent mutation.",
        ],
      },
      {
        id: "directed-undirected",
        heading: "Directed vs. Undirected Graphs",
        paragraphs: [
          "Undirected edges {u, v} are stored once in the edge table and indexed symmetrically in both adjacency buckets without sorting vertex labels. Directed arcs (u, v) and (v, u) are distinct and tracked in separate outgoing and incoming adjacency buckets.",
        ],
      },
      {
        id: "attributes-equality",
        heading: "Attributes, Equality, and Exceptions",
        paragraphs: [
          "Graph, vertex, and edge attributes use string keys (dict[str, Any]) and are excluded from structural Graph.__eq__. Use graphs_equal(g1, g2, compare_attributes=..., compare_order=..., compare_keys=...) for metadata-aware comparisons. All library exceptions inherit from GraphAlgoError (note UnsupportedOperationError intentionally does not inherit from NotImplementedError).",
        ],
      },
    ],
  },

  /* ---------- GRAPH REPRESENTATIONS ---------- */
  {
    slug: "representation-adjacency-list",
    category: "Graph Representations",
    title: "Adjacency List, Dict, Matrix, Incidence & CSR",
    summary: "Immutable snapshot representations unified onto the matrix engine.",
    status: "Implemented",
    moduleRef: "graphalgo.representations",
    sections: [
      {
        id: "snapshot-overview",
        heading: "Supported Snapshot Representations",
        table: {
          headers: ["Class", "Encoding", "Key Loss / Preservation Notes"],
          rows: [
            ["AdjacencyListRepresentation", "Ordered neighbor tuple per vertex", "Preserves vertex order, weights, and multiplicities"],
            ["AdjacencyDictRepresentation", "Nested immutable adjacency mapping", "Fast neighbor lookup snapshot"],
            ["EdgeListRepresentation", "Sequence of EdgeListEntry records", "Without vertex header, isolated vertices are reported as lost"],
            ["AdjacencyMatrixRepresentation", "Dense n × n snapshot", "Delegates table construction to graphalgo.matrices"],
            ["IncidenceMatrixRepresentation", "Unsigned or signed n × m matrix", "Directed self-loops have net incidence 0 and report LOOPS loss"],
            ["SparseRepresentation", "Pure-Python CSR (row_offsets, cols, data)", "Memory-efficient sparse encoding preserving graph semantics"],
          ],
        },
      },
    ],
  },
  {
    slug: "representation-conversions",
    category: "Graph Representations",
    title: "Loss-Aware Conversions",
    summary: "Explicit LossPolicy, AggregationPolicy, and ConversionRegistry contracts.",
    status: "Implemented",
    moduleRef: "graphalgo.conversions",
    sections: [
      {
        id: "loss-policies",
        heading: "LossPolicy & AggregationPolicy",
        paragraphs: [
          "Lossy conversions raise ConversionLossError by default (LossPolicy.ERROR). Callers can explicitly opt into LossPolicy.WARN (emits ConversionWarning) or LossPolicy.REPORT (returns ConversionResult(value, losses)).",
        ],
        bullets: [
          "LossCategory: DIRECTION, ORIENTATION, PARALLEL_EDGES, LOOPS, WEIGHTS, VERTEX_LABELS, VERTEX_ORDER, EDGE_KEYS, ATTRIBUTES, ISOLATED_VERTICES.",
          "AggregationPolicy: NONE (default, rejects implicit merging), SUM, MIN, MAX, PRESERVE.",
          "Graph-to-graph helpers: to_undirected, to_directed, to_weighted, to_unweighted, to_simple, to_multigraph.",
          "Dense/sparse conversions: dense_to_sparse, sparse_to_dense, graph_to_matrix, matrix_to_graph.",
        ],
      },
    ],
  },

  /* ---------- GRAPH ALGORITHMS ---------- */
  {
    slug: "algorithms-overview",
    category: "Graph Algorithms",
    title: "Algorithm Families Overview",
    summary: "Summary of all 11 implemented algorithm families with exactness classifications.",
    status: "Implemented",
    moduleRef: "graphalgo.algorithms",
    sections: [
      {
        id: "families",
        heading: "All 11 Algorithm Domains",
        table: {
          headers: ["Domain", "Representative Public Functions", "Exactness"],
          rows: [
            ["Traversal", "bfs, bfs_shortest_path, dfs, iterative_dfs, bidirectional_search", "exact"],
            ["Topological Sort", "kahn_topological_sort, dfs_topological_sort", "exact"],
            ["Search", "depth_limited_search, iterative_deepening_search, greedy_best_first_search, a_star_search", "exact / heuristic"],
            ["Shortest Paths", "dijkstra, bellman_ford, floyd_warshall, johnson, astar, dag_shortest_paths, k_shortest_paths", "exact"],
            ["MST", "prim, kruskal, boruvka", "exact"],
            ["Connectivity", "connected_components, strongly_connected_components, articulation_points, bridges, biconnected_components", "exact"],
            ["Cycles / Euler / Ham", "has_cycle, find_cycle, enumerate_cycles, find_eulerian_path, find_hamiltonian_cycle", "exact / bounded-exact"],
            ["Matching", "bipartite_matching (Hopcroft-Karp), blossom_matching (Edmonds), maximum_matching, find_perfect_matching", "exact"],
            ["Network Flow", "ford_fulkerson, edmonds_karp, dinic, minimum_cut", "exact"],
            ["Coloring", "greedy_coloring, dsatur_coloring, exact_coloring", "heuristic / bounded-exact"],
            ["Centrality", "degree_centrality, closeness_centrality, betweenness_centrality (Brandes), eigenvector_centrality, pagerank", "exact / iterative"],
          ],
        },
        paragraphs: [
          "Explore step-by-step interactive demonstrations, complexity notes, and verified Python snippets on the dedicated Algorithms section.",
        ],
      },
    ],
  },

  /* ---------- GRAPH MATRICES ---------- */
  {
    slug: "matrices-conventions",
    category: "Mathematical Foundations",
    title: "Matrix Engine & Mathematical Conventions",
    summary: "Authoritative conventions for loops, multiedges, signed incidence, Laplacians, and exact vs. float arithmetic.",
    status: "Documented",
    moduleRef: "graphalgo.matrices",
    sections: [
      {
        id: "loop-conventions",
        heading: "Degree & Self-Loop Conventions",
        latex: "\\deg(u) = \\sum_{v \\neq u} \\mu(u, v) + 2\\,\\mu(u, u), \\qquad \\sum_{u \\in V} \\deg(u) = 2|E|",
        paragraphs: [
          "Every undirected self-loop contributes 2 to degree. Under the default undirected adjacency convention (loop_convention='two'), A[i, i] = 2 · μ(vᵢ, vᵢ) so row sums equal degree, L·1 = 0, and Q = D + A = B·Bᵀ all hold identically even on multigraphs with loops.",
          "For walk counting, pass loop_convention='one' when each loop should count as one traversal step.",
        ],
      },
      {
        id: "decompositions",
        heading: "Linear Algebra & Exact Arithmetic",
        bullets: [
          "Exact arithmetic (int / Fraction): adjacency, incidence, degree, combinatorial & signless Laplacian, reachability, Seidel, walk counts, Bareiss determinant, Gaussian rank, and characteristic polynomials.",
          "Floating-point (float): normalized Laplacian, transition matrix, weighted float distances, Jacobi symmetric eigensolver (symmetric_eigendecomposition), and power_iteration.",
          "Known boundary: pure-Python eigenvalues() supports real symmetric matrices only; general non-symmetric eigendecomposition requires optional numerical tooling.",
        ],
      },
    ],
  },

  /* ---------- MATHEMATICAL PROPERTIES ---------- */
  {
    slug: "property-degree",
    category: "Mathematical Foundations",
    title: "Properties, Predicates & Planarity",
    summary: "Degree properties, connectivity, trees, cycles, bipartiteness, regularity, completeness, and DMP planarity.",
    status: "Implemented",
    moduleRef: "graphalgo.properties",
    sections: [
      {
        id: "groups",
        heading: "Property Families",
        table: {
          headers: ["Category", "Functions"],
          rows: [
            ["Basic", "order, size, density, is_simple, is_multigraph, is_empty, is_null, is_trivial, has_self_loops, has_parallel_edges"],
            ["Degree", "degree_sequence, average_degree, min_degree, max_degree, is_graphic_sequence (Havel-Hakimi), weighted_degree, in_strength, out_strength"],
            ["Connectivity", "is_connected, component_count, is_strongly_connected, is_weakly_connected, is_biconnected, is_bridge_free"],
            ["Distance", "eccentricity, eccentricities, radius, diameter, center, periphery, average_shortest_path_length"],
            ["Trees & Cycles", "is_tree, is_forest, is_rooted_tree, leaf_vertices, is_acyclic, is_dag, girth"],
            ["Structure", "is_bipartite, bipartition, is_regular, is_k_regular, is_complete, is_complete_bipartite, triangle_count, clique_number_exact, independence_number_exact"],
            ["Planarity & Color", "is_planar, check_planarity (DMP with face embeddings), is_proper_coloring, chromatic_number_exact (bounded-exact)"],
            ["Traversability", "is_eulerian, has_eulerian_path, satisfies_dirac_condition, satisfies_ore_condition, has_hamiltonian_cycle (bounded-exact)"],
          ],
        },
      },
    ],
  },

  /* ---------- OPERATIONS AND TRANSFORMATIONS ---------- */
  {
    slug: "op-set-operations",
    category: "Operations and Transformations",
    title: "Set Operations, Products & Transformations",
    summary: "Non-mutating graph algebra: union, intersection, difference, complement, join, products, subgraphs, contraction, and line graphs.",
    status: "Implemented",
    moduleRef: "graphalgo.operations",
    sections: [
      {
        id: "algebra",
        heading: "Available Operations",
        bullets: [
          "Set & unary algebra: graph_union, graph_intersection, graph_difference, graph_complement, disjoint_union, graph_join, relabel_vertices, reverse_graph.",
          "Graph products: cartesian_product (G □ H), tensor_product (G × H), strong_product (G ⊠ H), lexicographic_product (G · H).",
          "Subgraphs & edits: subgraph, induced_subgraph, edge_induced_subgraph, contract_edge, contract_vertices, subdivide_edge, subdivide_all_edges.",
          "Transformations: line_graph (L(G)), graph_power, transitive_closure_graph, underlying_undirected.",
        ],
      },
    ],
  },

  /* ---------- ADVANCED GRAPH THEORY ---------- */
  {
    slug: "adv-algebraic",
    category: "Advanced Graph Theory",
    title: "Algebraic, Spectral & Combinatorial Theory",
    summary: "Six advanced subpackages: spectra, isomorphism, decomposition, extremal/Ramsey, community detection, and domination.",
    status: "Implemented",
    moduleRef: "graphalgo.advanced",
    sections: [
      {
        id: "subpackages",
        heading: "Advanced Subpackages",
        table: {
          headers: ["Subpackage", "Key Routines", "Scope / Budget Note"],
          rows: [
            ["algebraic_graph_theory", "characteristic_polynomial (Faddeev-LeVerrier), algebraic_connectivity, fiedler_vector, graph_energy, kirchhoff_index, estrada_index", "Exact polynomial over Fraction; float spectra via Jacobi"],
            ["isomorphism", "are_isomorphic, find_isomorphism, find_subgraph_isomorphism, canonical_labeling, isomorphism_signature", "1-WL + backtracking; canonical_labeling enforces bounded-exact max_steps"],
            ["decomposition", "block_decomposition, ear_decomposition, tree_decomposition_min_fill, is_valid_tree_decomposition, modular_decomposition", "Exact strong-module tree; Robertson-Seymour validator"],
            ["extremal", "turan_graph, turan_edge_bound, is_turan_extremal, mantel_bound, zarankiewicz_upper_bound, known_ramsey_number, ramsey_bounds", "Proven classical Ramsey table only; bounded-exact witness search"],
            ["community", "modularity (Newman-Girvan & Leicht-Newman), greedy_modularity_communities, label_propagation_communities", "Heuristic community detection with isolated local RNG"],
            ["domination", "is_dominating_set, greedy_dominating_set, minimum_dominating_set_exact, domination_number_exact, domination_bounds", "Chvátal greedy approximation & bounded-exact branch-and-bound"],
          ],
        },
        callout: {
          tone: "warning",
          title: "Explicit NP-Hard Bounds & Planned Scope",
          body: "Exact routines for NP-hard problems (chromatic number, domination, Hamiltonian cycle, canonical labeling, Ramsey witnesses, exact charpoly) enforce explicit size/step budgets. General non-symmetric eigensolvers and composite prime-power Paley graphs are intentionally not part of the pure-Python core.",
        },
      },
    ],
  },

  /* ---------- API REFERENCE ---------- */
  {
    slug: "api-reference",
    category: "API Reference",
    title: "Public API Reference",
    summary: "Verified index of GraphAlgo's top-level exports and all 14 subpackages with canonical public symbols.",
    status: "Documented",
    moduleRef: "docs/api/reference.md",
    sections: [
      {
        id: "top-level",
        heading: "Top-Level Exports (graphalgo)",
        paragraphs: [
          "All top-level symbols are re-exported explicitly via __all__ in graphalgo/__init__.py.",
        ],
        table: {
          headers: ["Symbol", "Kind", "Description"],
          rows: [
            ["Graph, UndirectedGraph, DirectedGraph", "class", "Core authoritative graph hierarchy (simple, weighted, looped, multigraph)"],
            ["GraphType, GraphDirection", "class", "Immutable structural descriptor and direction StrEnum"],
            ["SIMPLE_UNDIRECTED, SIMPLE_DIRECTED, WEIGHTED_UNDIRECTED, WEIGHTED_DIRECTED", "constant", "Preset GraphType constants (plus multigraph presets)"],
            ["VertexRecord, EdgeRecord", "class", "Immutable snapshot dataclasses for vertices and edges"],
            ["create_graph, graphs_equal", "function", "Validated graph factory and explicit attribute/order-aware equality"],
            ["GraphAlgoError", "class", "Base exception class for the entire library"],
            ["__version__", "constant", "Package version string ('0.1.0.dev0')"],
          ],
        },
      },
      {
        id: "subpackage-api",
        heading: "Verified Subpackage API Summary",
        table: {
          headers: ["Subpackage", "Key Public Symbols"],
          rows: [
            ["graphalgo.data_structures", "Stack, Queue, Deque, BinaryHeap, PriorityQueue, IndexedPriorityQueue, DisjointSet, UnionFind"],
            ["graphalgo.representations", "AdjacencyListRepresentation, AdjacencyDictRepresentation, EdgeListRepresentation, AdjacencyMatrixRepresentation, IncidenceMatrixRepresentation, SparseRepresentation"],
            ["graphalgo.matrices", "Matrix, SparseMatrix, adjacency_matrix, degree_matrix, incidence_matrix, laplacian_matrix, signless_laplacian_matrix, normalized_laplacian_matrix, distance_matrix, reachability_matrix, transition_matrix, seidel_matrix, walk_count_matrix, simple_path_count_matrix, determinant, matrix_rank, lu_decomposition, qr_decomposition, cholesky_decomposition, symmetric_eigendecomposition, power_iteration"],
            ["graphalgo.conversions", "ConversionRegistry, DEFAULT_CONVERSION_REGISTRY, LossCategory, LossPolicy, AggregationPolicy, ConversionResult, convert, to_undirected, to_directed, to_weighted, to_unweighted, to_simple, to_multigraph, dense_to_sparse, sparse_to_dense"],
            ["graphalgo.algorithms", "bfs, dfs, iterative_dfs, bidirectional_search, kahn_topological_sort, dfs_topological_sort, dijkstra, bellman_ford, floyd_warshall, johnson, astar, dag_shortest_paths, k_shortest_paths, prim, kruskal, boruvka, articulation_points, bridges, biconnected_components, connected_components, strongly_connected_components, weakly_connected_components, bipartite_matching, blossom_matching, ford_fulkerson, edmonds_karp, dinic, minimum_cut, greedy_coloring, dsatur_coloring, exact_coloring, degree_centrality, closeness_centrality, betweenness_centrality, eigenvector_centrality, pagerank"],
            ["graphalgo.properties", "order, size, density, degree_sequence, is_graphic_sequence, is_connected, is_bipartite, is_tree, is_forest, is_dag, girth, diameter, radius, center, periphery, is_regular, is_complete, is_planar, check_planarity, clique_number_exact, independence_number_exact, chromatic_number_exact, compute_invariants"],
            ["graphalgo.operations", "graph_union, graph_intersection, graph_difference, graph_complement, disjoint_union, graph_join, cartesian_product, tensor_product, strong_product, lexicographic_product, subgraph, induced_subgraph, edge_induced_subgraph, contract_edge, contract_vertices, subdivide_edge, line_graph, graph_power, transitive_closure_graph, underlying_undirected, relabel_vertices, reverse_graph"],
            ["graphalgo.generators", "null_graph, empty_graph, singleton_graph, complete_graph, path_graph, cycle_graph, star_graph, wheel_graph, grid_2d_graph, hypercube_graph, circulant_graph, complete_bipartite_graph, complete_multipartite_graph, balanced_tree, from_prufer_sequence, random_tree, regular_graph, maximal_planar_graph, erdos_renyi_gnp, erdos_renyi_gnm, barabasi_albert_graph, watts_strogatz_graph"],
            ["graphalgo.special_graphs", "petersen_graph, generalized_petersen_graph, friendship_graph, paley_graph, lattice_graph, triangular_graph, strongly_regular_parameters, is_strongly_regular_parameters"],
            ["graphalgo.advanced", "characteristic_polynomial, algebraic_connectivity, fiedler_vector, graph_energy, laplacian_energy, kirchhoff_index, estrada_index, spectral_analysis, are_isomorphic, find_isomorphism, find_subgraph_isomorphism, canonical_labeling, block_decomposition, ear_decomposition, tree_decomposition_min_fill, modular_decomposition, turan_graph, turan_edge_bound, mantel_bound, zarankiewicz_upper_bound, known_ramsey_number, ramsey_bounds, modularity, greedy_modularity_communities, label_propagation_communities, is_dominating_set, greedy_dominating_set, domination_number_exact, domination_bounds"],
            ["graphalgo.visualization", "circular_layout, grid_layout, shell_layout, bipartite_layout, spectral_layout, spring_layout, compute_layout, export_graph_svg, export_highlighted_svg, render_matrix_ascii, plot_graph, plot_matrix, plot_path, plot_spanning_tree, plot_coloring, plot_communities"],
            ["graphalgo.io", "dumps_graph_json, loads_graph_json, dumps_graphml, loads_graphml, dumps_edge_list, loads_edge_list, dumps_adjacency_list, loads_adjacency_list, dumps_matrix_csv, loads_matrix_csv, dumps_matrix_market, loads_matrix_market, export_graph, import_graph"],
          ],
        },
        callout: {
          tone: "info",
          title: "Private Source Notice",
          body: "Only public API names, signatures, and documented semantics are published here. Internal source code remains in the private GraphAlgo repository.",
        },
      },
    ],
  },

  /* ---------- EXAMPLES & VERSIONS ---------- */
  {
    slug: "examples-guide",
    category: "Examples & Versions",
    title: "Examples Guide",
    summary: "Index of all verified runnable Python scripts and how to execute them with zero optional extras.",
    status: "Documented",
    sections: [
      {
        id: "runnable-scripts",
        heading: "Verified Example Workflows",
        paragraphs: [
          "Every script under examples/ runs with only the Python standard library once graphalgo is installed. Open the interactive Examples Gallery to filter, inspect expected outputs, and copy code.",
        ],
        table: {
          headers: ["Script", "Topics Covered"],
          rows: [
            ["examples/basic/quickstart_graph.py", "Weighted UndirectedGraph construction & edge inspection"],
            ["examples/representations/representations_demo.py", "Adjacency list, matrix, and CSR sparse round-trip"],
            ["examples/matrices/graph_matrices_demo.py", "Adjacency, Laplacian, Bareiss det, and Jacobi eigenvalues"],
            ["examples/conversions/loss_aware_conversions.py", "Directed → undirected with aggregation='sum' and LossPolicy.REPORT"],
            ["examples/algorithms/shortest_path_and_mst.py", "Dijkstra shortest distances compared with Prim & Kruskal MSTs"],
            ["examples/properties/structural_and_planarity.py", "DMP planarity, girth, degree sequence, bipartiteness"],
            ["examples/advanced/spectral_isomorphism_domination.py", "Exact charpoly, Fiedler value, Turán extremal check, canonical labeling, domination"],
          ],
        },
      },
    ],
  },
  {
    slug: "version-info",
    category: "Examples & Versions",
    title: "Version Information",
    summary: "Package version metadata (0.1.0.dev0), Python requirements, license, changelog summary, and known limitations.",
    status: "Documented",
    moduleRef: "graphalgo/_version.py & CHANGELOG.md",
    sections: [
      {
        id: "metadata",
        heading: "Current Package Metadata",
        table: {
          headers: ["Field", "Verified Value"],
          rows: [
            ["Package name", "graphalgo"],
            ["Version", "0.1.0.dev0 (Pre-Alpha)"],
            ["Python requirement", ">=3.11 (classifiers: 3.11, 3.12, 3.13)"],
            ["Core runtime dependencies", "None (Python standard library only)"],
            ["License", "MIT License — Copyright (c) 2026 Dharti Raval"],
            ["PyPI", "https://pypi.org/project/graphalgo/"],
            ["Source repository", "Currently private"],
          ],
        },
      },
      {
        id: "known-limits",
        heading: "Known Pre-Alpha Boundaries",
        bullets: [
          "0.1.0.dev0 is a pre-alpha release candidate; public APIs may refine prior to 1.0.0.",
          "Pure-Python matrices.eigenvalues supports real symmetric matrices only; non-symmetric eigensolvers require optional numerical packages.",
          "Matplotlib plotting helpers raise OptionalDependencyError when matplotlib is absent; pure-Python layouts, SVG export, and ASCII previews require zero extras.",
          "NP-hard exact routines enforce explicit size/step budgets (bounded-exact).",
          "paley_graph(p) supports primes p ≡ 1 (mod 4) only (not composite prime powers).",
        ],
      },
      {
        id: "planned-1-0",
        heading: "Planned Ahead of Stable 1.0.0",
        bullets: [
          "Public API stabilization and freeze review.",
          "Public GitHub repository release and issue tracker when authorized by maintainer.",
          "Expanded tutorials, Hypothesis fuzzing campaigns, and larger sparse benchmarks.",
        ],
      },
    ],
  },
];

export function getDocBySlug(slug: string): DocPage | undefined {
  return docPages.find((d) => d.slug === slug);
}
