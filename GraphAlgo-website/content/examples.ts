import type { ExampleEntry } from "@/lib/types";

export const exampleCategories: ExampleEntry["category"][] = [
  "Basic graph creation",
  "Graph manipulation",
  "Traversal",
  "Shortest paths",
  "Graph matrices",
  "Graph properties",
  "Graph generation",
  "Advanced analysis",
];

export const examples: ExampleEntry[] = [
  {
    id: "quickstart-weighted-graph",
    title: "Construct a weighted undirected graph",
    category: "Basic graph creation",
    description: "Explicit vertex creation (create_vertices=False default) and weighted edge inspection.",
    verifiedSource: "examples/basic/quickstart_graph.py",
    code: `from graphalgo.core.undirected_graph import UndirectedGraph

g: UndirectedGraph[str] = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C", "D"])
g.add_edge("A", "B", weight=1.5)
g.add_edge("B", "C", weight=2.0)
g.add_edge("C", "D", weight=1.0)

print(f"Vertices ({g.vertex_count}): {g.vertices()}")
print(f"Edges ({g.edge_count}): {[(e.source, e.target, e.weight) for e in g.edges()]}")`,
    expectedOutput: `Vertices (4): ('A', 'B', 'C', 'D')
Edges (3): [('A', 'B', 1.5), ('B', 'C', 2.0), ('C', 'D', 1.0)]`,
    explanation:
      "GraphAlgo enforces explicit vertex creation and finite numeric weights by default so typos and missing weights fail fast instead of silently mutating the graph.",
    docHref: "/docs/core-graph-creation",
  },
  {
    id: "loss-aware-conversion",
    title: "Loss-aware directed to undirected conversion",
    category: "Graph manipulation",
    description: "Collapse antiparallel directed arcs using explicit aggregation and LossPolicy.REPORT.",
    verifiedSource: "examples/conversions/loss_aware_conversions.py",
    code: `from graphalgo.conversions.conversion_utils import LossPolicy
from graphalgo.conversions.graph_to_graph import to_undirected
from graphalgo.core.directed_graph import DirectedGraph

dg: DirectedGraph[str] = DirectedGraph(weighted=True)
dg.add_vertices_from(["u", "v"])
dg.add_edge("u", "v", weight=2.0)
dg.add_edge("v", "u", weight=3.0)

res = to_undirected(dg, aggregation="sum", on_loss=LossPolicy.REPORT)
print("Converted undirected edges:", res.value.edge_count)
print("Reported losses:", [(loss.category.value, loss.count) for loss in res.losses])`,
    expectedOutput: `Converted undirected edges: 1
Reported losses: [('direction', 1), ('parallel_edges', 1)]`,
    explanation:
      "GraphType is immutable. Structural conversions always return a new graph and report lost semantics (such as direction or merged parallel edges) rather than discarding data silently.",
    docHref: "/docs/representation-conversions",
  },
  {
    id: "snapshot-representations",
    title: "Switch between adjacency list, matrix, and CSR",
    category: "Graph manipulation",
    description: "Build immutable snapshots from a cycle graph and verify a lossless CSR round-trip.",
    verifiedSource: "examples/representations/representations_demo.py",
    code: `from graphalgo.generators.classical import cycle_graph
from graphalgo.representations import (
    AdjacencyListRepresentation,
    AdjacencyMatrixRepresentation,
    SparseRepresentation,
)

c4 = cycle_graph(4)
adj_list = AdjacencyListRepresentation.from_graph(c4)
adj_mat = AdjacencyMatrixRepresentation.from_graph(c4)
csr = SparseRepresentation.from_graph(c4)

print("Adjacency list order:", adj_list.vertex_order)
print("Adjacency matrix rows:", len(adj_mat.matrix))
print("CSR row_offsets:", csr.row_offsets)
print("CSR round-trip edges:", csr.to_graph().edge_count)`,
    expectedOutput: `Adjacency list order: (0, 1, 2, 3)
Adjacency matrix rows: 4
CSR row_offsets: (0, 2, 4, 6, 8)
CSR round-trip edges: 4`,
    explanation:
      "Representations preserve vertex insertion order and delegate matrix construction to graphalgo.matrices with zero duplicate table logic.",
    docHref: "/docs/representation-adjacency-list",
  },
  {
    id: "bfs-and-topological",
    title: "BFS traversal and topological ordering",
    category: "Traversal",
    description: "Run deterministic BFS on a cycle and Kahn's algorithm on a directed acyclic graph.",
    verifiedSource: "Verified against graphalgo.algorithms.{traversal,topological}",
    code: `from graphalgo.algorithms.topological import kahn_topological_sort
from graphalgo.algorithms.traversal import bfs, bfs_shortest_path
from graphalgo.core.directed_graph import DirectedGraph
from graphalgo.generators.classical import path_graph

p = path_graph(4)
res = bfs(p, 0)
print("BFS order:", res.order)
print("Shortest path 0->3:", bfs_shortest_path(p, 0, 3))

dag: DirectedGraph[str] = DirectedGraph()
dag.add_vertices_from(["prep", "build", "test"])
dag.add_edge("prep", "build")
dag.add_edge("build", "test")
print("Topological order:", kahn_topological_sort(dag))`,
    expectedOutput: `BFS order: (0, 1, 2, 3)
Shortest path 0->3: (0, 1, 2, 3)
Topological order: ('prep', 'build', 'test')`,
    explanation:
      "Both BFS and Kahn's algorithm use insertion-order deterministic tie-breaking backed by GraphAlgo's stdlib-only Queue.",
    docHref: "/algorithms/bfs",
  },
  {
    id: "dijkstra-and-mst",
    title: "Shortest paths and MST comparison",
    category: "Shortest paths",
    description: "Compute Dijkstra shortest distances alongside Prim and Kruskal minimum spanning tree weights.",
    verifiedSource: "examples/algorithms/shortest_path_and_mst.py",
    code: `from graphalgo.algorithms.shortest_path import dijkstra
from graphalgo.algorithms.spanning_tree import kruskal, prim
from graphalgo.core.undirected_graph import UndirectedGraph

g: UndirectedGraph[str] = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C", "D"])
g.add_edge("A", "B", weight=1.0)
g.add_edge("B", "C", weight=2.0)
g.add_edge("A", "C", weight=5.0)
g.add_edge("C", "D", weight=1.5)

sp = dijkstra(g, "A")
print("Shortest distances from A:", sp.distances)
print("MST weight (Prim / Kruskal):", prim(g).total_weight, "/", kruskal(g).total_weight)`,
    expectedOutput: `Shortest distances from A: {'A': 0.0, 'B': 1.0, 'C': 3.0, 'D': 4.5}
MST weight (Prim / Kruskal): 4.5 / 4.5`,
    explanation:
      "Dijkstra uses IndexedPriorityQueue for O((V + E) log V) updates; Kruskal and Borůvka use DisjointSet with deterministic (weight, edge_insertion_index) tie-breaking.",
    docHref: "/algorithms/dijkstra",
  },
  {
    id: "matrices-det-eigen",
    title: "Exact determinant and Laplacian eigenvalues",
    category: "Graph matrices",
    description: "Compute Bareiss exact determinant of A(K₃) and Jacobi symmetric eigenvalues of L(K₃).",
    verifiedSource: "examples/matrices/graph_matrices_demo.py",
    code: `from graphalgo.generators.basic import complete_graph
from graphalgo.matrices import adjacency_matrix, determinant, laplacian_matrix
from graphalgo.matrices.eigenvalues import symmetric_eigendecomposition

k3 = complete_graph(3)
adj = adjacency_matrix(k3)
lap = laplacian_matrix(k3)
print("det(A(K3)):", determinant(adj))
print("Laplacian eigenvalues:", [round(v, 6) for v in symmetric_eigendecomposition(lap).values])`,
    expectedOutput: `det(A(K3)): 2
Laplacian eigenvalues: [0.0, 3.0, 3.0]`,
    explanation:
      "determinant() uses Bareiss exact arithmetic on integer/Fraction matrices, while symmetric_eigendecomposition() applies Jacobi rotations in pure Python.",
    docHref: "/matrices",
  },
  {
    id: "properties-and-planarity",
    title: "Structural properties and DMP planarity testing",
    category: "Graph properties",
    description: "Compare non-planar K₅ against a seeded maximal planar triangulation.",
    verifiedSource: "examples/properties/structural_and_planarity.py",
    code: `from graphalgo.generators.basic import complete_graph
from graphalgo.generators.planar import maximal_planar_graph
from graphalgo.properties import degree_sequence, girth, is_bipartite, is_planar

k5 = complete_graph(5)
planar = maximal_planar_graph(7, seed=42)
print("K5 is planar:", is_planar(k5), "| girth:", girth(k5))
print("Generated planar(7) is planar:", is_planar(planar))
print("degree sequence:", degree_sequence(planar), "| bipartite:", is_bipartite(planar))`,
    expectedOutput: `K5 is planar: False | girth: 3
Generated planar(7) is planar: True
degree sequence: <tuple of length 7, sum = 30> | bipartite: False`,
    explanation:
      "check_planarity() implements the DMP planarity algorithm returning combinatorial face embeddings checked against Euler's formula. Random generators accept an explicit local seed.",
    docHref: "/docs/property-degree",
  },
  {
    id: "generators-isolated-rng",
    title: "Generate reproducible graphs with isolated RNG",
    category: "Graph generation",
    description: "Create named special families and seeded Erdős-Rényi graphs without touching global random state.",
    verifiedSource: "Verified against graphalgo.{generators,special_graphs}",
    code: `from graphalgo.generators.random import erdos_renyi_gnp
from graphalgo.special_graphs import petersen_graph, strongly_regular_parameters

p = petersen_graph()
print("Petersen |V|, |E|:", p.vertex_count, p.edge_count)
print("SRG parameters:", strongly_regular_parameters(p))

er1 = erdos_renyi_gnp(20, 0.2, seed=1701)
er2 = erdos_renyi_gnp(20, 0.2, seed=1701)
print("Reproducible identical graphs:", er1 == er2)`,
    expectedOutput: `Petersen |V|, |E|: 10 15
SRG parameters: (10, 3, 0, 1)
Reproducible identical graphs: True`,
    explanation:
      "Passing seed creates an isolated random.Random(seed) instance inside the generator, guaranteeing repeatability across runs without side effects.",
    docHref: "/docs/getting-started-structure",
  },
  {
    id: "advanced-spectral-domination",
    title: "Exact characteristic polynomial, Turán, and domination",
    category: "Advanced analysis",
    description: "Combine exact Faddeev-LeVerrier polynomials, Fiedler connectivity, canonical signatures, extremal checks, and exact domination.",
    verifiedSource: "examples/advanced/spectral_isomorphism_domination.py",
    code: `from graphalgo.advanced import (
    algebraic_connectivity,
    canonical_labeling,
    characteristic_polynomial,
    domination_number_exact,
    is_turan_extremal,
    turan_graph,
)
from graphalgo.generators.basic import complete_graph
from graphalgo.special_graphs import petersen_graph

k3 = complete_graph(3)
p = petersen_graph()
print("charpoly(K3):", characteristic_polynomial(k3))
print("lambda_2(K3):", round(algebraic_connectivity(k3), 6))
print("domination number (Petersen):", domination_number_exact(p))
print("is T(6,2) Turan extremal:", is_turan_extremal(turan_graph(6, 2), 2))
print("canonical signature length (Petersen):", len(canonical_labeling(p).signature[2]))`,
    expectedOutput: `charpoly(K3): (1, 0, -3, -2)
lambda_2(K3): 3.0
domination number (Petersen): 3
is T(6,2) Turan extremal: True
canonical signature length (Petersen): 10`,
    explanation:
      "characteristic_polynomial() computes exact monic coefficients over Fraction via Faddeev-LeVerrier. Note that canonical labeling and exact domination enforce bounded-exact budgets.",
    docHref: "/docs/adv-algebraic",
  },
  {
    id: "svg-and-json-roundtrip",
    title: "Export standalone SVG and lossless JSON",
    category: "Graph manipulation",
    description: "Serialize graphs with zero optional dependencies using pure-Python SVG and versioned JSON.",
    verifiedSource: "docs/quickstart.md",
    code: `from graphalgo.core.undirected_graph import UndirectedGraph
from graphalgo.io import dumps_graph_json, loads_graph_json
from graphalgo.visualization import export_graph_svg

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C", "D"])
g.add_edge("A", "B", weight=1.5)
g.add_edge("B", "C", weight=2.0)
g.add_edge("C", "D", weight=1.0)
g.add_edge("A", "D", weight=10.0)

svg = export_graph_svg(g, show_weights=True, title="Demo")
g_copy = loads_graph_json(dumps_graph_json(g))
print("SVG generated:", svg.startswith("<svg"))
print("Round-trip edges match:", g_copy.edge_count == g.edge_count)`,
    expectedOutput: `SVG generated: True
Round-trip edges match: True`,
    explanation:
      "JSON schema v1 preserves float, Fraction, Decimal, bytes, tuple, and dict types accurately. Standalone SVG export works without Matplotlib.",
    docHref: "/docs/getting-started-quickstart",
  },
];
