import type { AlgorithmEntry } from "@/lib/types";

export const algorithms: AlgorithmEntry[] = [
  {
    slug: "bfs",
    name: "Breadth-First Search (BFS)",
    category: "Traversal",
    modulePath: "graphalgo.algorithms.traversal",
    symbolName: "bfs",
    signature: "bfs(graph, start, *, target=None) -> TraversalResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Level-by-level graph traversal computing exact minimum-hop distances from a source vertex.",
    mathematicalDefinition:
      "Explores vertices in non-decreasing hop distance d(s, v) from source s, constructing a shortest-path breadth-first tree T.",
    definitionLatex: "d(s, v) = \\min \\{ k \\ge 0 : \\exists\\, \\text{walk of length } k \\text{ from } s \\text{ to } v \\}",
    purpose: "Traverse reachable vertices, test unweighted connectivity, and reconstruct minimum-hop shortest paths.",
    inputDescription: "Any directed or undirected GraphProtocol[V], a start vertex in the graph, and optional early-stop target.",
    outputDescription: "Frozen TraversalResult with order tuple, parents mapping, and hop distances dict.",
    assumptions: ["start (and target if provided) must exist in the graph.", "Edge weights are ignored; loops and parallel edges do not re-enqueue visited vertices."],
    steps: [
      "Validate start (and target if given), then initialize queue = [start], parents[start] = None, distances[start] = 0.",
      "Dequeue vertex u and append u to traversal order.",
      "Stop immediately if target is reached.",
      "For each neighbor v in insertion order, if v is unvisited, set parents[v] = u, distances[v] = distances[u] + 1, and enqueue v.",
    ],
    pseudocode: `BFS(G, s):
  Q ← Queue([s])
  dist[s] ← 0; parent[s] ← None
  while Q is not empty:
    u ← Q.dequeue()
    visit(u)
    for v in neighbors(u):
      if v not in parent:
        parent[v] ← u
        dist[v] ← dist[u] + 1
        Q.enqueue(v)`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    limitations: ["Ignores edge weights; use Dijkstra or Bellman-Ford for weighted shortest paths."],
    pythonExample: `from graphalgo.algorithms.traversal import bfs, bfs_shortest_path
from graphalgo.generators.classical import path_graph

g = path_graph(5)
res = bfs(g, 0)
print(res.order)                  # (0, 1, 2, 3, 4)
print(res.distances)              # {0: 0, 1: 1, 2: 2, 3: 3, 4: 4}
print(bfs_shortest_path(g, 0, 4)) # (0, 1, 2, 3, 4)`,
    expectedOutput: `(0, 1, 2, 3, 4)
{0: 0, 1: 1, 2: 2, 3: 3, 4: 4}
(0, 1, 2, 3, 4)`,
    demoId: "bfs",
  },
  {
    slug: "dfs",
    name: "Depth-First Search (DFS)",
    category: "Traversal",
    modulePath: "graphalgo.algorithms.traversal",
    symbolName: "dfs",
    signature: "dfs(graph, start=None, *, full_traversal=False) -> TraversalResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Deterministic depth-first exploration with both recursive (dfs) and recursion-safe iterative (iterative_dfs) variants.",
    mathematicalDefinition:
      "Follows each branch as deeply as possible before backtracking, recording discovery order and spanning forest parent pointers.",
    purpose: "Explore graph structure, support cycle detection, topological sorting, and connectivity decompositions.",
    inputDescription: "Any directed or undirected GraphProtocol[V], optional start vertex, and optional full_traversal flag.",
    outputDescription: "Frozen TraversalResult containing order, parents, and discovery metadata.",
    assumptions: ["For very deep graphs approaching Python's recursion limit, use iterative_dfs."],
    steps: [
      "Validate start if specified.",
      "Push/enter start vertex, mark visited, and append to discovery order.",
      "Visit each unvisited neighbor in insertion order recursively (or via explicit stack in iterative_dfs).",
      "If start is None or full_traversal=True, continue from remaining unvisited vertices.",
    ],
    pseudocode: `DFS(G, s):
  S ← Stack([s])
  while S is not empty:
    u ← S.pop()
    if u not visited:
      mark u visited; visit(u)
      for v in reversed(neighbors(u)):
        if v not visited:
          S.push(v)`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    limitations: ["Does not guarantee shortest paths.", "Recursive dfs is bounded by Python's call stack depth; use iterative_dfs for deep graphs."],
    pythonExample: `from graphalgo.algorithms.traversal import dfs, iterative_dfs
from graphalgo.generators.classical import path_graph

g = path_graph(4)
print(dfs(g, 0).order)
print(iterative_dfs(g, 0).order)`,
    expectedOutput: `(0, 1, 2, 3)
(0, 1, 2, 3)`,
    demoId: "dfs",
  },
  {
    slug: "dijkstra",
    name: "Dijkstra's Algorithm",
    category: "Shortest Paths",
    modulePath: "graphalgo.algorithms.shortest_path",
    symbolName: "dijkstra",
    signature: "dijkstra(graph, source, *, target=None) -> ShortestPathResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Single-source shortest paths for graphs with nonnegative edge weights, backed by IndexedPriorityQueue.",
    mathematicalDefinition:
      "Greedily settles the unsettled vertex u with minimum tentative distance d[u] and relaxes all outgoing edges (u, v).",
    definitionLatex: "d[v] \\leftarrow \\min(d[v],\\; d[u] + w(u, v)), \\qquad w(u, v) \\ge 0",
    purpose: "Compute exact shortest-path distances and predecessor trees on nonnegative weighted graphs.",
    inputDescription: "Directed or undirected GraphProtocol[V] (weighted or unweighted, loops, parallel edges) and source vertex.",
    outputDescription: "ShortestPathResult with source, distances dict (math.inf if unreachable), and parents dict.",
    assumptions: ["All edge weights must be nonnegative; negative weights raise NegativeWeightError.", "Zero-weight edges are supported."],
    steps: [
      "Initialize d[v] = ∞ for all v, d[source] = 0, and push (source, 0) into IndexedPriorityQueue.",
      "Pop vertex u with smallest distance; mark u settled. Stop early if u == target.",
      "For each unsettled neighbor v, compute cand = d[u] + w(u, v).",
      "If cand < d[v], update d[v], parents[v] = u, and call push_or_update(v, cand).",
    ],
    pseudocode: `Dijkstra(G, s):
  for v in V: dist[v] ← ∞
  dist[s] ← 0; PQ.push(s, 0)
  while PQ not empty:
    u, du ← PQ.pop()
    for (v, w) in adj[u]:
      if du + w < dist[v]:
        dist[v] ← du + w
        parent[v] ← u
        PQ.push_or_update(v, dist[v])`,
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V + E)",
    limitations: ["Rejects negative edge weights.", "Float conversions follow IEEE-754 precision."],
    pythonExample: `from graphalgo.algorithms.shortest_path import dijkstra
from graphalgo.core.undirected_graph import UndirectedGraph

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C"])
g.add_edge("A", "B", weight=2.0)
g.add_edge("B", "C", weight=3.0)
g.add_edge("A", "C", weight=10.0)

res = dijkstra(g, "A")
print(res.distances)  # {'A': 0.0, 'B': 2.0, 'C': 5.0}`,
    expectedOutput: `{'A': 0.0, 'B': 2.0, 'C': 5.0}`,
    demoId: "dijkstra",
  },
  {
    slug: "bellman-ford",
    name: "Bellman-Ford Algorithm",
    category: "Shortest Paths",
    modulePath: "graphalgo.algorithms.shortest_path",
    symbolName: "bellman_ford",
    signature: "bellman_ford(graph, source) -> ShortestPathResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Single-source shortest paths supporting negative edge weights and detecting reachable negative cycles.",
    mathematicalDefinition:
      "Performs up to |V| − 1 full edge-relaxation passes; a further improving relaxation proves a reachable negative-weight cycle.",
    definitionLatex: "d^{(k)}[v] = \\min\\Big(d^{(k-1)}[v],\\; \\min_{(u,v) \\in E} \\big(d^{(k-1)}[u] + w(u,v)\\big)\\Big)",
    purpose: "Handle negative edge weights safely and detect negative-weight cycles reachable from source.",
    inputDescription: "Directed or undirected GraphProtocol[V] and source vertex.",
    outputDescription: "ShortestPathResult or raises NegativeCycleError if a negative cycle is reachable from source.",
    assumptions: ["Unreachable negative cycles do not trigger failure.", "On undirected graphs, any reachable negative edge creates a negative 2-cycle and raises NegativeCycleError."],
    steps: [
      "Initialize d[v] = ∞ for all v and d[source] = 0.",
      "Repeat up to |V| − 1 times: relax every arc (u, v, w); stop early if no distance improves.",
      "Perform one extra scan: if any reachable arc still relaxes, raise NegativeCycleError.",
    ],
    pseudocode: `BellmanFord(G, s):
  dist[v] ← ∞ for all v; dist[s] ← 0
  repeat |V|-1 times:
    updated ← False
    for (u, v, w) in arcs(G):
      if dist[u] + w < dist[v]:
        dist[v] ← dist[u] + w; parent[v] ← u; updated ← True
    if not updated: break
  for (u, v, w) in arcs(G):
    if dist[u] + w < dist[v]: raise NegativeCycleError`,
    timeComplexity: "O(V · E)",
    spaceComplexity: "O(V + E)",
    limitations: ["Slower than Dijkstra when all weights are nonnegative."],
    pythonExample: `from graphalgo.algorithms.shortest_path import bellman_ford
from graphalgo.core.directed_graph import DirectedGraph

dg = DirectedGraph(weighted=True)
dg.add_vertices_from(["S", "A", "B"])
dg.add_edge("S", "A", weight=4.0)
dg.add_edge("S", "B", weight=5.0)
dg.add_edge("B", "A", weight=-3.0)
print(bellman_ford(dg, "S").distances)`,
    expectedOutput: `{'S': 0.0, 'A': 2.0, 'B': 5.0}`,
    demoId: "bellman-ford",
  },
  {
    slug: "floyd-warshall",
    name: "Floyd-Warshall Algorithm",
    category: "Shortest Paths",
    modulePath: "graphalgo.algorithms.shortest_path",
    symbolName: "floyd_warshall",
    signature: "floyd_warshall(graph) -> AllPairsShortestPathResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Dynamic-programming all-pairs shortest paths reusing the canonical matrices.distance indexed kernel.",
    mathematicalDefinition:
      "Progressively allows each intermediate vertex k ∈ {0, …, n−1} along shortest paths between every ordered pair (i, j).",
    definitionLatex: "d^{(k)}_{ij} = \\min\\big(d^{(k-1)}_{ij},\\; d^{(k-1)}_{ik} + d^{(k-1)}_{kj}\\big)",
    purpose: "Compute distances and next-hop tables between all vertex pairs on dense or negative-weight graphs.",
    inputDescription: "Any directed or undirected GraphProtocol[V] (parallel edges use minimum weight).",
    outputDescription: "AllPairsShortestPathResult with vertices, nested distances dict, and next_hop reconstruction table.",
    assumptions: ["Raises NegativeCycleError if any negative-weight cycle exists."],
    steps: [
      "Build indexed weight table from edge weights (keeping minimum weight for parallel edges).",
      "Invoke matrices.distance.floyd_warshall_indexed to relax through each intermediate vertex k.",
      "Wrap distance and next-hop tables back into labeled dictionaries.",
    ],
    pseudocode: `FloydWarshall(W):
  for k = 0..n-1:
    for i = 0..n-1:
      for j = 0..n-1:
        if d[i][k] + d[k][j] < d[i][j]:
          d[i][j] ← d[i][k] + d[k][j]
          next[i][j] ← next[i][k]`,
    timeComplexity: "O(V³)",
    spaceComplexity: "O(V²)",
    limitations: ["Cubic runtime and quadratic memory make it best suited for small or dense graphs; prefer Johnson on sparse graphs."],
    pythonExample: `from graphalgo.algorithms.shortest_path import floyd_warshall
from graphalgo.generators.classical import path_graph

res = floyd_warshall(path_graph(3))
print(res.distances[0][2])  # 2`,
    expectedOutput: `2`,
  },
  {
    slug: "johnson",
    name: "Johnson's Algorithm",
    category: "Shortest Paths",
    modulePath: "graphalgo.algorithms.shortest_path",
    symbolName: "johnson",
    signature: "johnson(graph) -> AllPairsShortestPathResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "All-pairs shortest paths for sparse graphs with negative weights via Bellman-Ford reweighting and repeated Dijkstra.",
    mathematicalDefinition:
      "Computes vertex potentials h(v) with Bellman-Ford from a super-source, reweights every edge so w'(u,v) = w(u,v) + h(u) − h(v) ≥ 0, then runs Dijkstra from each vertex.",
    definitionLatex: "\\hat{w}(u, v) = w(u, v) + h(u) - h(v) \\ge 0",
    purpose: "Outperform Floyd-Warshall asymptotically on sparse graphs that may contain negative edge weights.",
    inputDescription: "Directed or undirected GraphProtocol[V] without negative-weight cycles.",
    outputDescription: "AllPairsShortestPathResult with original-scale distances.",
    assumptions: ["Raises NegativeCycleError if any negative cycle exists anywhere in the graph."],
    steps: [
      "Attach a virtual source with zero-weight arcs to all vertices and run Bellman-Ford to get potentials h(v).",
      "Reweight all edges with h(u) − h(v) so all weights become nonnegative.",
      "Run Dijkstra from each vertex u and unshift distances by h(v) − h(u).",
    ],
    pseudocode: `Johnson(G):
  add virtual q with w(q, v) = 0
  h ← BellmanFord(G', q)
  w'(u, v) ← w(u, v) + h[u] - h[v]
  for u in V:
    d' ← Dijkstra(G_reweighted, u)
    d[u][v] ← d'[v] + h[v] - h[u]`,
    timeComplexity: "O(V · E log V)",
    spaceComplexity: "O(V² + E)",
    limitations: ["Raises NegativeCycleError if negative cycles exist."],
    pythonExample: `from graphalgo.algorithms.shortest_path import johnson
from graphalgo.core.directed_graph import DirectedGraph

dg = DirectedGraph(weighted=True)
dg.add_vertices_from(["A", "B", "C"])
dg.add_edge("A", "B", weight=2.0)
dg.add_edge("B", "C", weight=-1.0)
print(johnson(dg).distances["A"]["C"])  # 1.0`,
    expectedOutput: `1.0`,
  },
  {
    slug: "a-star",
    name: "A* Search",
    category: "Shortest Paths",
    modulePath: "graphalgo.algorithms.shortest_path",
    symbolName: "astar",
    signature: "astar(graph, source, target, *, heuristic=None) -> PathWithCost[V] | None",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Goal-directed weighted shortest-path search prioritized by f(u) = g(u) + h(u, target).",
    mathematicalDefinition:
      "Expands vertices minimizing estimated total cost f(u) = g(u) + h(u, target), reducing identically to Dijkstra when h ≡ 0.",
    definitionLatex: "f(u) = g(u) + h(u, t)",
    purpose: "Find an optimal path between source and target while pruning irrelevant regions via a domain heuristic.",
    inputDescription: "Nonnegative GraphProtocol[V], source, target, and optional callable heuristic(u, target) -> float.",
    outputDescription: "PathWithCost(path, cost), or None if target is unreachable.",
    assumptions: ["Requires nonnegative edge weights.", "Optimality requires an admissible and consistent heuristic."],
    steps: [
      "Push source onto IndexedPriorityQueue with priority h(source, target).",
      "Pop lowest-f vertex u; if u == target, reconstruct and return PathWithCost.",
      "Relax outgoing edges to update g_score[v] and push priority g_score[v] + h(v, target).",
    ],
    pseudocode: `AStar(G, s, t, h):
  g[s] ← 0; open.push(s, h(s, t))
  while open not empty:
    u ← open.pop()
    if u == t: return reconstruct(parent, t), g[t]
    for (v, w) in adj[u]:
      if g[u] + w < g[v]:
        g[v] ← g[u] + w; parent[v] ← u
        open.push_or_update(v, g[v] + h(v, t))`,
    timeComplexity: "O((V + E) log V) with consistent heuristic",
    spaceComplexity: "O(V + E)",
    limitations: ["Non-admissible heuristics void the optimality guarantee."],
    pythonExample: `from graphalgo.algorithms.shortest_path import astar
from graphalgo.generators.classical import path_graph

res = astar(path_graph(5), 0, 4, heuristic=lambda u, t: abs(t - u))
print(res.path, res.cost)  # (0, 1, 2, 3, 4) 4.0`,
    expectedOutput: `(0, 1, 2, 3, 4) 4.0`,
  },
  {
    slug: "prim",
    name: "Prim's Algorithm",
    category: "Minimum Spanning Tree",
    modulePath: "graphalgo.algorithms.spanning_tree",
    symbolName: "prim",
    signature: "prim(graph) -> SpanningTreeResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Grows a minimum spanning tree (or forest) from each root using IndexedPriorityQueue with deterministic tie-breaking.",
    mathematicalDefinition:
      "At each step adds the minimum-weight edge crossing the cut between the current tree component and remaining vertices.",
    purpose: "Construct a minimum-weight spanning forest on undirected graphs.",
    inputDescription: "Undirected GraphProtocol[V] (supports disconnected graphs, zero/negative weights, loops ignored, parallel edges).",
    outputDescription: "SpanningTreeResult with edges tuple, total_weight, components count, and is_spanning_tree flag.",
    assumptions: ["Raises UnsupportedGraphTypeError on directed graphs."],
    steps: [
      "Iterate over vertices; for each unvisited root, start a new component tree.",
      "Push crossing edges keyed by (weight, edge_insertion_index) into IndexedPriorityQueue.",
      "Repeatedly attach the minimum crossing edge until the component finishes.",
    ],
    pseudocode: `Prim(G):
  for each unvisited root r:
    add r to tree; push incident edges to PQ
    while PQ not empty:
      v ← PQ.pop()
      add best_edge[v] to MST; mark v in tree
      update crossing edges for neighbors of v`,
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V + E)",
    limitations: ["Applies to undirected graphs only."],
    pythonExample: `from graphalgo.algorithms.spanning_tree import prim
from graphalgo.core.undirected_graph import UndirectedGraph

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C"])
g.add_edge("A", "B", weight=1.0)
g.add_edge("B", "C", weight=2.0)
g.add_edge("A", "C", weight=5.0)
print(prim(g).total_weight)  # 3.0`,
    expectedOutput: `3.0`,
    demoId: "prim",
  },
  {
    slug: "kruskal",
    name: "Kruskal's Algorithm",
    category: "Minimum Spanning Tree",
    modulePath: "graphalgo.algorithms.spanning_tree",
    symbolName: "kruskal",
    signature: "kruskal(graph) -> SpanningTreeResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Edge-sorting minimum spanning forest algorithm backed by DisjointSet with path compression and union by rank.",
    mathematicalDefinition:
      "Sorts non-loop edges by (weight, edge_insertion_index) and greedily adds each edge joining two distinct connected components.",
    purpose: "Build minimum spanning trees/forests cleanly, especially on sparse graphs.",
    inputDescription: "Undirected GraphProtocol[V] (zero/negative weights, loops ignored, parallel edges, disconnected supported).",
    outputDescription: "SpanningTreeResult with chosen edges, total_weight, components, and is_spanning_tree.",
    assumptions: ["Undirected graphs only."],
    steps: [
      "Initialize DisjointSet containing every vertex.",
      "Sort all non-loop edges by (weight, edge_insertion_index).",
      "For each edge (u, v), if ds.union(u, v) merges two sets, append the edge to MST and stop when set_count == 1.",
    ],
    pseudocode: `Kruskal(G):
  ds ← DisjointSet(V)
  sort non-loop edges by (weight, index)
  for e = (u, v) in edges:
    if ds.union(u, v):
      MST.append(e)
      if ds.set_count == 1: break`,
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V + E)",
    limitations: ["Undirected graphs only."],
    pythonExample: `from graphalgo.algorithms.spanning_tree import kruskal
from graphalgo.core.undirected_graph import UndirectedGraph

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C"])
g.add_edge("A", "B", weight=1.0)
g.add_edge("B", "C", weight=2.0)
g.add_edge("A", "C", weight=5.0)
print(kruskal(g).total_weight)  # 3.0`,
    expectedOutput: `3.0`,
    demoId: "kruskal",
  },
  {
    slug: "boruvka",
    name: "Borůvka's Algorithm",
    category: "Minimum Spanning Tree",
    modulePath: "graphalgo.algorithms.spanning_tree",
    symbolName: "boruvka",
    signature: "boruvka(graph) -> SpanningTreeResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Round-based MST algorithm where every component simultaneously selects its cheapest outgoing edge.",
    mathematicalDefinition:
      "In each phase, each current component chooses its minimum (weight, edge_insertion_index) crossing edge, halving the component count per round.",
    purpose: "Demonstrate classic parallel-friendly MST construction agreeing identically with Prim and Kruskal.",
    inputDescription: "Undirected GraphProtocol[V].",
    outputDescription: "SpanningTreeResult.",
    assumptions: ["Deterministic tie-breaking prevents equal-weight cycles."],
    steps: [
      "Initialize each vertex as its own component in DisjointSet.",
      "Scan edges to record the cheapest outgoing edge for each component.",
      "Merge components along chosen edges until no crossing edges remain.",
    ],
    pseudocode: `Boruvka(G):
  ds ← DisjointSet(V)
  while merged any in previous round:
    best ← {}
    for each edge (u, v):
      if find(u) != find(v): update best[find(u)], best[find(v)]
    for e in best.values():
      if ds.union(e.u, e.v): MST.append(e)`,
    timeComplexity: "O(E log V)",
    spaceComplexity: "O(V + E)",
    limitations: ["Undirected graphs only."],
    pythonExample: `from graphalgo.algorithms.spanning_tree import boruvka
from graphalgo.generators.classical import cycle_graph

print(boruvka(cycle_graph(4)).total_weight)  # 3.0`,
    expectedOutput: `3.0`,
  },
  {
    slug: "tarjan",
    name: "Tarjan's Connectivity Algorithms",
    category: "Connectivity",
    modulePath: "graphalgo.algorithms.connectivity",
    symbolName: "articulation_points",
    signature: "articulation_points(graph) -> tuple[V, ...] | bridges(graph) | biconnected_components(graph)",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Iterative Tarjan DFS computing articulation points (cut vertices), bridges (cut edges), and biconnected components.",
    mathematicalDefinition:
      "Maintains discovery time disc[u] and lowest reachable ancestor time low[u]; u is a cut vertex if root with ≥ 2 DFS children or has child v with low[v] ≥ disc[u].",
    definitionLatex: "\\text{low}[v] \\ge \\text{disc}[u] \\; (\\text{cut vertex}), \\qquad \\text{low}[v] > \\text{disc}[u] \\; (\\text{bridge})",
    purpose: "Identify single points of failure and biconnected blocks safely without recursion-depth crashes.",
    inputDescription: "Undirected GraphProtocol[V] (handles disconnected graphs, loops ignored, parallel edges).",
    outputDescription: "Tuples of cut vertices, bridge edge pairs, or component vertex sets.",
    assumptions: ["Raises UnsupportedGraphTypeError on directed graphs."],
    steps: [
      "Run iterative DFS recording disc[u] and initializing low[u] = disc[u].",
      "Update low[u] across tree edges and back edges (respecting parallel edges for bridges).",
      "Flag cut vertices when low[v] ≥ disc[u] (or root with ≥ 2 children) and bridges when low[v] > disc[u].",
    ],
    pseudocode: `TarjanLowLink(G):
  disc[u] ← low[u] ← timer++
  for neighbor v of u:
    if v unvisited:
      recurse/push(v)
      low[u] ← min(low[u], low[v])
      if low[v] >= disc[u]: mark u articulation
      if low[v] > disc[u]: mark (u, v) bridge
    else if v != parent[u]:
      low[u] ← min(low[u], disc[v])`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V + E)",
    limitations: ["Applies to undirected graphs."],
    pythonExample: `from graphalgo.algorithms.connectivity import articulation_points, bridges
from graphalgo.generators.classical import path_graph

p4 = path_graph(4)
print("Cut vertices:", articulation_points(p4))
print("Bridges:", len(bridges(p4)))`,
    expectedOutput: `Cut vertices: (1, 2)
Bridges: 3`,
  },
  {
    slug: "kosaraju",
    name: "Kosaraju's Algorithm (SCC)",
    category: "Connectivity",
    modulePath: "graphalgo.algorithms.connectivity",
    symbolName: "strongly_connected_components",
    signature: "strongly_connected_components(graph) -> tuple[tuple[V, ...], ...]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Iterative two-pass Kosaraju algorithm partitioning directed graphs into strongly connected components.",
    mathematicalDefinition:
      "Two vertices u, v belong to the same SCC iff there exist directed paths both u ⇝ v and v ⇝ u.",
    purpose: "Decompose directed graphs safely on deep chains without hitting Python's recursion limit.",
    inputDescription: "Directed GraphProtocol[V].",
    outputDescription: "Tuple of component vertex tuples.",
    assumptions: ["Raises UnsupportedGraphTypeError for undirected graphs."],
    steps: [
      "Pass 1: iterative DFS on G recording vertices in post-order finish list.",
      "Pass 2: pop vertices in reverse finish order and run iterative DFS on reversed edges (predecessors).",
      "Each tree discovered in Pass 2 is one strongly connected component.",
    ],
    pseudocode: `Kosaraju(G):
  finish ← iterative_DFS_finish_order(G)
  for v in reversed(finish):
    if v not assigned:
      SCCs.append(iterative_DFS_on_transpose(G, v))`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    limitations: ["Directed graphs only."],
    pythonExample: `from graphalgo.algorithms.connectivity import strongly_connected_components
from graphalgo.core.directed_graph import DirectedGraph

dg = DirectedGraph()
dg.add_vertices_from([0, 1, 2])
dg.add_edge(0, 1)
dg.add_edge(1, 0)
dg.add_edge(1, 2)
print(strongly_connected_components(dg))`,
    expectedOutput: `((0, 1), (2,))`,
  },
  {
    slug: "kahns-algorithm",
    name: "Kahn's Algorithm",
    category: "Topological Sorting",
    modulePath: "graphalgo.algorithms.topological",
    symbolName: "kahn_topological_sort",
    signature: "kahn_topological_sort(graph) -> tuple[V, ...]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "FIFO in-degree elimination computing deterministic topological orderings and rejecting cycles with a witness.",
    mathematicalDefinition:
      "Linear ordering (v₁, …, vₙ) of a DAG such that every directed arc (vᵢ, vⱼ) satisfies i < j.",
    purpose: "Schedule dependencies and verify acyclicity on directed graphs.",
    inputDescription: "Directed GraphProtocol[V].",
    outputDescription: "Tuple of vertices in topological order; raises CycleDetectedError if a cycle exists.",
    assumptions: ["Directed graphs only; undirected graphs raise UnsupportedGraphTypeError."],
    steps: [
      "Compute in-degree of every vertex and enqueue all zero in-degree vertices in insertion order.",
      "Dequeue u, append to output order, and decrement in-degree of each successor v.",
      "Enqueue v whenever its in-degree reaches 0; if fewer than |V| vertices were emitted, raise CycleDetectedError.",
    ],
    pseudocode: `Kahn(G):
  in_deg[v] ← deg⁻(v)
  Q ← Queue([v : in_deg[v] == 0])
  while Q not empty:
    u ← Q.dequeue(); order.append(u)
    for v in successors(u):
      in_deg[v] -= 1
      if in_deg[v] == 0: Q.enqueue(v)
  if len(order) < |V|: raise CycleDetectedError`,
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    limitations: ["Only DAGs admit topological orderings."],
    pythonExample: `from graphalgo.algorithms.topological import kahn_topological_sort
from graphalgo.core.directed_graph import DirectedGraph

dg = DirectedGraph()
dg.add_vertices_from(["a", "b", "c"])
dg.add_edge("a", "b")
dg.add_edge("b", "c")
print(kahn_topological_sort(dg))  # ('a', 'b', 'c')`,
    expectedOutput: `('a', 'b', 'c')`,
    demoId: "kahn",
  },
  {
    slug: "ford-fulkerson",
    name: "Ford-Fulkerson Method",
    category: "Network Flow",
    modulePath: "graphalgo.algorithms.flow",
    symbolName: "ford_fulkerson",
    signature: "ford_fulkerson(graph, source, sink, *, max_augmentations=...) -> MaxFlowResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Iterative DFS augmenting-path maximum flow method with explicit augmentation budget guard.",
    mathematicalDefinition:
      "Repeatedly pushes bottleneck flow along any source-to-sink augmenting path in the residual network until none remains.",
    purpose: "Illustrate the foundational augmenting-path flow theorem and Max-Flow Min-Cut equivalence.",
    inputDescription: "Directed weighted capacity network with source and sink vertices.",
    outputDescription: "MaxFlowResult with source, sink, total value, and flow dict.",
    assumptions: ["Nonnegative capacities required.", "Raises ConvergenceError if max_augmentations is exceeded (use edmonds_karp or dinic for strongly polynomial guarantees)."],
    steps: [
      "Build indexed residual network with paired reverse edges.",
      "Find any augmenting path from source to sink using iterative DFS.",
      "Compute bottleneck capacity, augment forward/reverse residual capacities, and repeat until disconnected.",
    ],
    pseudocode: `FordFulkerson(G, s, t):
  while exists augmenting path P from s to t via DFS:
    f ← min residual cap on P
    augment residual capacities along P by f
    total_flow += f`,
    timeComplexity: "O(E · F) for integer capacities",
    spaceComplexity: "O(V + E)",
    limitations: ["Pseudo-polynomial runtime; irrational/large capacities may hit max_augmentations."],
    pythonExample: `from graphalgo.algorithms.flow import ford_fulkerson
from graphalgo.core.directed_graph import DirectedGraph

net = DirectedGraph(weighted=True)
net.add_vertices_from(["s", "a", "t"])
net.add_edge("s", "a", weight=3.0)
net.add_edge("a", "t", weight=2.0)
print(ford_fulkerson(net, "s", "t").value)  # 2.0`,
    expectedOutput: `2.0`,
  },
  {
    slug: "edmonds-karp",
    name: "Edmonds-Karp Algorithm",
    category: "Network Flow",
    modulePath: "graphalgo.algorithms.flow",
    symbolName: "edmonds_karp",
    signature: "edmonds_karp(graph, source, sink) -> MaxFlowResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Strongly polynomial Ford-Fulkerson specialization choosing shortest (fewest-edge) augmenting paths via BFS.",
    mathematicalDefinition:
      "Augments along a minimum-hop s-t path in the residual network in each iteration, guaranteeing monotonically non-decreasing s-t residual distance.",
    purpose: "Avoid pseudo-polynomial worst-case behavior of DFS augmenting paths on arbitrary real capacities.",
    inputDescription: "Directed capacity network with nonnegative capacities, source, and sink.",
    outputDescription: "MaxFlowResult(source, sink, value, flow).",
    assumptions: ["Nonnegative capacities required."],
    steps: [
      "Build indexed residual network.",
      "Run BFS from source to find the shortest augmenting path to sink.",
      "Push bottleneck flow along the path and repeat until sink is unreachable.",
    ],
    pseudocode: `EdmondsKarp(G, s, t):
  while BFS finds shortest path P from s to t:
    f ← min residual cap on P
    augment residual capacities along P by f
    total_flow += f`,
    timeComplexity: "O(V · E²)",
    spaceComplexity: "O(V + E)",
    limitations: ["For dense or larger networks, Dinic's level-graph blocking flows are typically faster."],
    pythonExample: `from graphalgo.algorithms.flow import edmonds_karp
from graphalgo.core.directed_graph import DirectedGraph

net = DirectedGraph(weighted=True)
net.add_vertices_from(["s", "a", "b", "t"])
net.add_edge("s", "a", weight=3.0)
net.add_edge("s", "b", weight=2.0)
net.add_edge("a", "t", weight=2.0)
net.add_edge("b", "t", weight=3.0)
print(edmonds_karp(net, "s", "t").value)  # 4.0`,
    expectedOutput: `4.0`,
  },
  {
    slug: "dinic",
    name: "Dinic's Algorithm",
    category: "Network Flow",
    modulePath: "graphalgo.algorithms.flow",
    symbolName: "dinic",
    signature: "dinic(graph, source, sink) -> MaxFlowResult[V]",
    status: "Implemented",
    exactness: "exact",
    shortDescription: "Level-graph maximum flow using iterative blocking-flow DFS with current-arc pointers.",
    mathematicalDefinition:
      "Alternates BFS level-graph construction with blocking-flow augmentation along edges satisfying level[v] = level[u] + 1.",
    purpose: "Fast strongly polynomial max-flow and minimum s-t cut computation.",
    inputDescription: "Directed capacity network with nonnegative capacities, source, and sink.",
    outputDescription: "MaxFlowResult (also backs minimum_cut certificates).",
    assumptions: ["Iterative blocking-flow DFS prevents recursion overflow on deep networks."],
    steps: [
      "Build level graph via BFS in the residual network; terminate if sink has level -1.",
      "Initialize current-arc pointers next_idx[u] = 0.",
      "Repeatedly push flow via iterative DFS along level-increasing residual edges until the level graph is blocked.",
    ],
    pseudocode: `Dinic(G, s, t):
  while BFS builds level graph reaching t:
    next_idx ← [0] * |V|
    while pushed ← blocking_DFS_iterative(s, t, level, next_idx) > 0:
      total_flow += pushed`,
    timeComplexity: "O(V² · E) general; O(E · √V) unit networks",
    spaceComplexity: "O(V + E)",
    limitations: ["Capacities must be nonnegative finite values."],
    pythonExample: `from graphalgo.algorithms.flow import dinic, minimum_cut
from graphalgo.core.directed_graph import DirectedGraph

net = DirectedGraph(weighted=True)
net.add_vertices_from(["s", "a", "b", "t"])
net.add_edge("s", "a", weight=3.0)
net.add_edge("s", "b", weight=2.0)
net.add_edge("a", "t", weight=2.0)
net.add_edge("b", "t", weight=3.0)
print(dinic(net, "s", "t").value)       # 4.0
print(minimum_cut(net, "s", "t").value) # 4.0`,
    expectedOutput: `4.0
4.0`,
  },
  {
    slug: "greedy-coloring",
    name: "Greedy Vertex Coloring",
    category: "Graph Coloring",
    modulePath: "graphalgo.algorithms.coloring",
    symbolName: "greedy_coloring",
    signature: "greedy_coloring(graph, *, strategy='insertion') -> ColoringResult[V]",
    status: "Implemented",
    exactness: "heuristic",
    shortDescription: "Assigns each vertex the smallest non-conflicting color index using insertion, largest_first, or smallest_last ordering.",
    mathematicalDefinition:
      "Constructs a proper coloring c: V → {0, …, k−1} such that c(u) ≠ c(v) for every edge {u, v} ∈ E.",
    purpose: "Fast proper vertex coloring heuristic supporting configurable vertex orderings.",
    inputDescription: "Undirected loopless GraphProtocol[V] and strategy ∈ {'insertion', 'largest_first', 'smallest_last'}.",
    outputDescription: "ColoringResult(colors, num_colors, exact=False, method=strategy).",
    assumptions: ["Raises UnsupportedGraphTypeError on directed graphs or graphs containing self-loops."],
    steps: [
      "Order vertices according to the selected strategy.",
      "For each vertex v, gather colors already used by its neighbors.",
      "Assign the smallest nonnegative integer not in that forbidden set.",
    ],
    pseudocode: `GreedyColoring(G, order):
  colors ← {}
  for v in order:
    forbidden ← {colors[u] : u in adj[v] and u in colors}
    colors[v] ← smallest c >= 0 not in forbidden`,
    timeComplexity: "O(V + E) insertion; O(V log V + E) largest_first; O(V² + E) smallest_last",
    spaceComplexity: "O(V + E)",
    limitations: ["Heuristic: does not guarantee achieving the chromatic number χ(G). Use exact_coloring for bounded-exact optimal solutions."],
    pythonExample: `from graphalgo.algorithms.coloring import greedy_coloring
from graphalgo.generators.classical import cycle_graph

res = greedy_coloring(cycle_graph(5), strategy="largest_first")
print(res.num_colors, res.exact)  # 3 False`,
    expectedOutput: `3 False`,
    demoId: "greedy-coloring",
  },
  {
    slug: "dsatur",
    name: "DSATUR Coloring",
    category: "Graph Coloring",
    modulePath: "graphalgo.algorithms.coloring",
    symbolName: "dsatur_coloring",
    signature: "dsatur_coloring(graph) -> ColoringResult[V]",
    status: "Implemented",
    exactness: "heuristic",
    shortDescription: "Brélaz's saturation-degree heuristic coloring the most constrained uncolored vertex at every step.",
    mathematicalDefinition:
      "At each step selects uncolored v maximizing saturation degree |{c(u) : u ∈ N(v) colored}|, breaking ties by uncolored degree then insertion order.",
    purpose: "Produce compact proper colorings—often achieving χ(G) on structured families such as bipartite, cycle, and wheel graphs.",
    inputDescription: "Undirected loopless GraphProtocol[V].",
    outputDescription: "ColoringResult(colors, num_colors, exact=False, method='dsatur').",
    assumptions: ["Undirected loopless graphs only."],
    steps: [
      "While uncolored vertices remain, pick v with largest saturation degree (tie-break: uncolored degree, then insertion order).",
      "Assign the smallest available color not used by colored neighbors.",
      "Add the assigned color to each neighbor's saturation color set.",
    ],
    pseudocode: `DSATUR(G):
  while uncolored not empty:
    v ← argmax (sat_deg[u], uncolored_deg[u], -pos[u])
    c ← smallest color not in sat_colors[v]
    colors[v] ← c
    for nbr in adj[v]: sat_colors[nbr].add(c)`,
    timeComplexity: "O(V · (V + E))",
    spaceComplexity: "O(V + E)",
    limitations: ["Heuristic: not guaranteed optimal on arbitrary graphs (exact_coloring is bounded-exact)."],
    pythonExample: `from graphalgo.algorithms.coloring import dsatur_coloring
from graphalgo.special_graphs import petersen_graph

res = dsatur_coloring(petersen_graph())
print(res.num_colors, res.exact)  # 3 False`,
    expectedOutput: `3 False`,
    demoId: "dsatur",
  },
];

export const algorithmCategories = [
  "All",
  "Traversal",
  "Shortest Paths",
  "Minimum Spanning Tree",
  "Connectivity",
  "Topological Sorting",
  "Network Flow",
  "Graph Coloring",
] as const;
