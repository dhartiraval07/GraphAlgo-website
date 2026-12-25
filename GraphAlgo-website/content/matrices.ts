import type { MatrixEntry } from "@/lib/types";

export const matrixEntries: MatrixEntry[] = [
  {
    id: "adjacency",
    name: "Adjacency Matrix",
    symbol: "A",
    modulePath: "graphalgo.matrices.adjacency",
    symbolName: "adjacency_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Square n × n matrix recording edge multiplicity, binary presence, or numeric weight between ordered vertex pairs (vᵢ, vⱼ).",
    formulaLatex:
      "A_{ij} = \\begin{cases} \\mu(v_i, v_j) & i \\neq j \\\\ 2\\,\\mu(v_i, v_i) & i = j \\text{ (undirected default)} \\\\ \\mu(v_i, v_i) & i = j \\text{ (directed default)} \\end{cases}",
    conventions: [
      "Rows and columns follow vertex insertion order (v₀, …, vₙ₋₁).",
      "Undirected default: mode='multiplicity', loop_convention='two' so row sums equal deg(vᵢ) and L·1 = 0.",
      "Directed orientation: A[i, j] represents arc vᵢ → vⱼ (row sum = out-degree, col sum = in-degree).",
      "Weighted mode uses missing_value=None for absent edges so zero-weight edges are never confused with missing edges.",
      "Weighted parallel edges require explicit aggregation ∈ {'sum', 'min', 'max'} (default 'none' rejects ambiguity).",
    ],
    properties: [
      "Symmetric (A = Aᵀ) for undirected graphs.",
      "Trace equals 2 × (loop count) under undirected 'two' convention.",
      "In loop_convention='one', (Aᵏ)ᵢⱼ counts exact walks of length k.",
    ],
    applications: [
      "Spectral radius and graph energy analysis",
      "Walk counting and characteristic polynomials",
      "Representing graph connectivity for linear algebra",
    ],
    pythonExample: `from graphalgo.generators.classical import cycle_graph
from graphalgo.matrices import adjacency_matrix

c4 = cycle_graph(4)
A = adjacency_matrix(c4)
print(A.shape)  # (4, 4)`,
    explorerMatrixKey: "adjacency",
  },
  {
    id: "degree",
    name: "Degree Matrix",
    symbol: "D",
    modulePath: "graphalgo.matrices.degree",
    symbolName: "degree_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Diagonal n × n matrix containing each vertex's degree (or weighted strength when weighted=True) on the main diagonal.",
    formulaLatex:
      "D_{ij} = \\begin{cases} \\deg(v_i) & i = j \\\\ 0 & i \\neq j \\end{cases}, \\qquad \\sum_{i=0}^{n-1} D_{ii} = 2|E| \\text{ (undirected)}",
    conventions: [
      "Undirected self-loops contribute 2 to degree (or 2·w to weighted strength).",
      "Directed graphs accept explicit kind ∈ {'out', 'in', 'total'} (default 'out').",
      "Off-diagonal entries are strictly 0.",
    ],
    properties: [
      "Diagonal and symmetric positive semidefinite for nonnegative weights.",
      "Trace satisfies the undirected and directed handshaking lemmas.",
    ],
    applications: [
      "Constructing combinatorial, signless, and normalized Laplacians",
      "Degree-normalized random walk operators",
    ],
    pythonExample: `from graphalgo.generators.classical import path_graph
from graphalgo.matrices import degree_matrix

p4 = path_graph(4)
D = degree_matrix(p4)
print(D.shape)  # (4, 4)`,
    explorerMatrixKey: "degree",
  },
  {
    id: "incidence",
    name: "Incidence Matrix",
    symbol: "B",
    modulePath: "graphalgo.matrices.incidence",
    symbolName: "incidence_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Rectangular n × m matrix relating vertices (rows) to edges (columns). Unsigned for undirected graphs and signed for directed graphs; conventions are never mixed.",
    formulaLatex:
      "B^{\\text{dir}}_{i,k} = \\begin{cases} -1 & v_i = \\text{tail}(e_k) \\\\ +1 & v_i = \\text{head}(e_k) \\\\ 0 & \\text{otherwise (incl. loop)} \\end{cases}",
    conventions: [
      "Columns follow edge insertion order / ascending EdgeKey.",
      "Undirected (unsigned): non-loop endpoints get 1; self-loop gets 2 (loop_convention='two' default).",
      "Directed (signed): tail gets -1, head gets +1, directed self-loop gets 0 (net incidence -1 + 1).",
      "Parallel edges occupy distinct columns, preserving multiedge multiplicity.",
    ],
    properties: [
      "Undirected: every column sums to 2; B·Bᵀ = D + A = Q.",
      "Directed: every column sums to 0; B·Bᵀ = L_underlying (loopless underlying Laplacian).",
    ],
    applications: [
      "Kirchhoff voltage/current laws and cycle spaces",
      "Cut-space analysis and exact matrix-tree derivations",
    ],
    pythonExample: `from graphalgo.generators.classical import cycle_graph
from graphalgo.matrices import incidence_matrix

B = incidence_matrix(cycle_graph(4))
print(B.shape)  # (4, 4)`,
    explorerMatrixKey: "incidence",
  },
  {
    id: "laplacian",
    name: "Combinatorial Laplacian",
    symbol: "L",
    modulePath: "graphalgo.matrices.laplacian",
    symbolName: "laplacian_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Fundamental operator L = D − A encoding vertex connectivity, cuts, electrical networks, and spanning trees.",
    formulaLatex:
      "L = D - A, \\qquad L_{ii} = \\sum_{j \\neq i} a_{ij}, \\quad L_{ij} = -a_{ij} \\; (i \\neq j)",
    conventions: [
      "Self-loops cancel identically on the diagonal under loop_convention='two' (unweighted) or strength minus 2·w_loop (weighted).",
      "Weighted graphs require nonnegative weights unless allow_negative_weights=True.",
      "Directed graphs accept explicit kind='out' (row sums 0) or kind='in' (column sums 0).",
    ],
    properties: [
      "Symmetric and positive semidefinite for undirected nonnegative weights.",
      "L·1 = 0 even with self-loops and parallel edges.",
      "Multiplicity of eigenvalue 0 equals the number of connected components.",
      "Kirchhoff's Matrix-Tree Theorem: any cofactor equals the spanning-tree count for simple connected unweighted graphs.",
    ],
    applications: [
      "Algebraic connectivity λ₂(L) and Fiedler vector partitioning",
      "Spanning tree enumeration and Kirchhoff resistance index",
      "Diffusion and consensus dynamics",
    ],
    pythonExample: `from graphalgo.generators.basic import complete_graph
from graphalgo.matrices import laplacian_matrix

L = laplacian_matrix(complete_graph(4))
print(L.shape)  # (4, 4)`,
    explorerMatrixKey: "laplacian",
  },
  {
    id: "signless-laplacian",
    name: "Signless Laplacian",
    symbol: "Q",
    modulePath: "graphalgo.matrices.signless_laplacian",
    symbolName: "signless_laplacian_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Undirected matrix Q = D + A whose spectrum distinguishes bipartite components and captures non-bipartiteness.",
    formulaLatex:
      "Q = D + A, \\qquad Q_{ii} = \\deg(v_i) + 2\\,\\mu(v_i, v_i), \\quad Q_{ij} = \\mu(v_i, v_j) \\; (i \\neq j)",
    conventions: [
      "Defined for undirected graphs using loop_convention='two' by default.",
      "For unweighted undirected graphs, Q equals B·Bᵀ identically.",
    ],
    properties: [
      "Symmetric and positive semidefinite for nonnegative weights.",
      "For loop-free graphs, multiplicity of eigenvalue 0 equals the number of bipartite connected components.",
    ],
    applications: [
      "Detecting bipartite structure spectrally",
      "Cvetković–Rowlinson–Simić signless Laplacian theory",
    ],
    pythonExample: `from graphalgo.generators.classical import cycle_graph
from graphalgo.matrices import signless_laplacian_matrix

Q = signless_laplacian_matrix(cycle_graph(4))
print(Q.shape)  # (4, 4)`,
    explorerMatrixKey: "signless",
  },
  {
    id: "normalized-laplacian",
    name: "Normalized Laplacian",
    symbol: "ℒ",
    modulePath: "graphalgo.matrices.normalized_laplacian",
    symbolName: "normalized_laplacian_matrix",
    status: "Implemented",
    arithmetic: "Floating-point (float)",
    definition:
      "Scale-invariant Laplacian (Chung 1997 convention) normalizing connectivity by vertex degrees, alongside the random-walk variant L_rw = I − P.",
    formulaLatex:
      "\\mathcal{L}_{ij} = \\begin{cases} 0 & d_i = 0 \\text{ or } d_j = 0 \\\\ 1 - \\dfrac{a_{ii}}{d_i} & i = j, \\; d_i > 0 \\\\ -\\dfrac{a_{ij}}{\\sqrt{d_i d_j}} & i \\neq j, \\; d_i, d_j > 0 \\end{cases}",
    conventions: [
      "Default variant='symmetric'; also supports variant='random_walk'.",
      "Isolated vertices receive diagonal entry 0 (prevents division by zero and keeps ℒ positive semidefinite).",
      "Requires undirected graph with nonnegative weights.",
    ],
    properties: [
      "Eigenvalues satisfy 0 ≤ λ ≤ 2 even with multiedges and self-loops.",
      "λₙ = 2 occurs on a non-empty simple component if and only if it is bipartite.",
    ],
    applications: [
      "Spectral clustering and normalized cuts",
      "Random walk mixing times and Cheeger inequalities",
    ],
    pythonExample: `from graphalgo.generators.basic import complete_graph
from graphalgo.matrices import normalized_laplacian_matrix

nL = normalized_laplacian_matrix(complete_graph(4))
print(nL.shape)  # (4, 4)`,
    explorerMatrixKey: "normalized",
  },
  {
    id: "distance",
    name: "Distance Matrix",
    symbol: "𝒟",
    modulePath: "graphalgo.matrices.distance",
    symbolName: "distance_matrix",
    status: "Implemented",
    arithmetic: "Exact or float",
    definition:
      "Square n × n matrix holding minimum path length from vᵢ to vⱼ, using BFS kernels for unweighted graphs and Floyd-Warshall for weighted graphs.",
    formulaLatex:
      "\\mathcal{D}_{ij} = \\min_{P: v_i \\rightsquigarrow v_j} \\sum_{e \\in P} w(e), \\qquad \\mathcal{D}_{ii} = 0",
    conventions: [
      "Unreachable pairs default to math.inf (configurable via unreachable_value).",
      "Zero-weight edges have length 0 and stay distinct from math.inf.",
      "Parallel edges contribute their minimum weight; negative cycles raise NegativeCycleError by default.",
    ],
    properties: [
      "Symmetric for undirected graphs with nonnegative weights.",
      "Zero diagonal whenever no negative cycle touches vᵢ.",
      "Satisfies the triangle inequality 𝒟ᵢⱼ ≤ 𝒟ᵢₖ + 𝒟ₖⱼ.",
    ],
    applications: [
      "Diameter, radius, eccentricity, center, and periphery",
      "Closeness centrality and metric embeddings",
    ],
    pythonExample: `from graphalgo.generators.classical import path_graph
from graphalgo.matrices import distance_matrix

dist = distance_matrix(path_graph(4))
print(dist.shape)  # (4, 4)`,
  },
  {
    id: "reachability",
    name: "Reachability Matrix",
    symbol: "R",
    modulePath: "graphalgo.matrices.reachability",
    symbolName: "reachability_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Binary 0/1 transitive-closure matrix computed via Warshall's algorithm, ignoring numeric edge weights.",
    formulaLatex:
      "R_{ij} = \\begin{cases} 1 & \\text{if a path exists } v_i \\rightsquigarrow v_j \\\\ 0 & \\text{otherwise} \\end{cases}",
    conventions: [
      "reflexive=True (default) sets R[i, i] = 1 (0-step reachability).",
      "reflexive=False sets R[i, i] = 1 iff a walk of length ≥ 1 returns to vᵢ (loop or cycle).",
    ],
    properties: [
      "Idempotent under Boolean matrix multiplication.",
      "Exact 0/1 integer entries regardless of edge weights.",
    ],
    applications: [
      "Transitive closure graph construction",
      "Connectivity and strongly connected component inspection",
    ],
    pythonExample: `from graphalgo.generators.classical import path_graph
from graphalgo.matrices import reachability_matrix

R = reachability_matrix(path_graph(4))
print(R.shape)  # (4, 4)`,
  },
  {
    id: "transition",
    name: "Transition Matrix",
    symbol: "P",
    modulePath: "graphalgo.matrices.transition",
    symbolName: "transition_matrix",
    status: "Implemented",
    arithmetic: "Floating-point (float)",
    definition:
      "Markov random-walk probability matrix requiring nonnegative weights, with explicit orientation and zero-degree policies.",
    formulaLatex:
      "P_{ij} = \\frac{a_{ij}}{\\sum_k a_{ik}} \\quad \\text{(row-stochastic default)}",
    conventions: [
      "orientation='row' (default) or 'column'.",
      "zero_degree_policy ∈ {'zero' (default sub-stochastic), 'self_loop', 'uniform'}.",
      "Negative weights raise NegativeWeightError.",
    ],
    properties: [
      "Row sums equal 1.0 (within float tolerance) for positive out-degree vertices under 'row'.",
      "Related to the random-walk normalized Laplacian via L_rw = I − P.",
    ],
    applications: [
      "Random walks and Markov chain stationary distributions",
      "PageRank dangling-node modeling",
    ],
    pythonExample: `from graphalgo.generators.classical import cycle_graph
from graphalgo.matrices import transition_matrix

P = transition_matrix(cycle_graph(4), orientation="row")
print(P.shape)  # (4, 4)`,
  },
  {
    id: "seidel",
    name: "Seidel Matrix",
    symbol: "S",
    modulePath: "graphalgo.matrices.seidel",
    symbolName: "seidel_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Exact {-1, 0, +1} adjacency encoding defined strictly for simple undirected unweighted graphs.",
    formulaLatex:
      "S = J - I - 2A, \\qquad S_{ij} = \\begin{cases} 0 & i = j \\\\ -1 & \\{v_i, v_j\\} \\in E \\\\ +1 & \\{v_i, v_j\\} \\notin E, \\; i \\neq j \\end{cases}",
    conventions: [
      "Rejects directed, weighted, looped, or parallel-edge graphs with UnsupportedGraphTypeError.",
    ],
    properties: [
      "Symmetric with zero diagonal.",
      "Compact algebraic representation for two-graphs and switching equivalence.",
    ],
    applications: [
      "Seidel switching and strongly regular graph theory",
      "Equiangular lines and algebraic combinatorics",
    ],
    pythonExample: `from graphalgo.generators.basic import complete_graph
from graphalgo.matrices import seidel_matrix

S = seidel_matrix(complete_graph(4))
print(S.shape)  # (4, 4)`,
    explorerMatrixKey: "seidel",
  },
  {
    id: "walk-path-count",
    name: "Walk & Simple-Path Count Matrices",
    symbol: "W⁽ᵏ⁾",
    modulePath: "graphalgo.matrices.path_matrix",
    symbolName: "walk_count_matrix",
    status: "Implemented",
    arithmetic: "Exact (int / Fraction)",
    definition:
      "Separates polynomial-time exact walk counting W⁽ᵏ⁾ = Aᵏ from bounded-exact simple-path counting (no repeated vertices, #P-complete in general).",
    formulaLatex: "W^{(k)} = A^{k}, \\qquad W^{(0)} = I",
    conventions: [
      "walk_count_matrix uses binary exponentiation and asks callers to note loop_convention ('one' counts each loop step once).",
      "simple_path_count_matrix is explicitly bounded-exact and enforces an order/budget limit.",
    ],
    properties: [
      "Never conflates walks (repeated vertices allowed) with simple paths.",
      "Exact integer counts with zero rounding error.",
    ],
    applications: [
      "Counting closed walks and triangles (tr(A³) / 6 for simple undirected graphs)",
      "Small-order enumerative combinatorics",
    ],
    pythonExample: `from graphalgo.generators.basic import complete_graph
from graphalgo.matrices import walk_count_matrix

W2 = walk_count_matrix(complete_graph(4), 2)
print(W2.shape)  # (4, 4)`,
  },
];
