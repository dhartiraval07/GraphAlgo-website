import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SAMPLE_GRAPHS,
  computeAdjacencyMatrix,
  computeDegreeMatrix,
  computeGraphProperties,
  computeIncidenceMatrix,
  computeLaplacianMatrix,
  computeNormalizedLaplacianMatrix,
  computeSeidelMatrix,
  computeSignlessLaplacianMatrix,
} from "../lib/graph-math";

describe("Graph math engine", () => {
  it("satisfies Petersen graph SRG(10,3,0,1) invariants", () => {
    const petersen = SAMPLE_GRAPHS.find((g) => g.id === "petersen")!;
    const props = computeGraphProperties(petersen.vertices, petersen.edges);

    assert.equal(props.vertexCount, 10);
    assert.equal(props.edgeCount, 15);
    assert.equal(props.connected, true);
    assert.equal(props.isRegular, true);
    assert.equal(props.regularityDegree, 3);
    assert.equal(props.isBipartite, false);
    assert.equal(props.isComplete, false);
    assert.equal(props.isSimple, true);
    assert.deepEqual(props.degreeSequence, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3]);
  });

  it("satisfies handshaking lemma, L*1 = 0, Q = B*B^T, and S = J - I - 2A on sample graphs", () => {
    for (const g of SAMPLE_GRAPHS) {
      const props = computeGraphProperties(g.vertices, g.edges);
      const degSum = props.degreeSequence.reduce((a, b) => a + b, 0);
      assert.equal(degSum, 2 * props.edgeCount, `${g.id} handshaking lemma`);

      const A = computeAdjacencyMatrix(g.vertices, g.edges);
      const D = computeDegreeMatrix(g.vertices, g.edges);
      const B = computeIncidenceMatrix(g.vertices, g.edges);
      const L = computeLaplacianMatrix(g.vertices, g.edges);
      const Q = computeSignlessLaplacianMatrix(g.vertices, g.edges);
      const n = g.vertices.length;
      const m = g.edges.length;

      // L * 1 = 0
      for (let i = 0; i < n; i++) {
        const rowSum = L[i].reduce((acc, v) => acc + v, 0);
        assert.equal(rowSum, 0, `${g.id} L row ${i} sums to 0`);
      }

      // Q = D + A = B * B^T
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          assert.equal(Q[i][j], D[i][j] + A[i][j], `${g.id} Q = D + A`);
          let bbt = 0;
          for (let k = 0; k < m; k++) bbt += B[i][k] * B[j][k];
          assert.equal(Q[i][j], bbt, `${g.id} Q = B B^T`);
        }
      }

      // Seidel S = J - I - 2A
      const S = computeSeidelMatrix(g.vertices, g.edges);
      assert.equal(S.valid, true);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const expected = (i === j ? 0 : 1) - 2 * A[i][j];
          assert.equal(S.matrix[i][j], expected, `${g.id} Seidel identity`);
        }
      }
    }
  });

  it("handles undirected self-loops using GraphAlgo loop_convention='two' and rejects Seidel", () => {
    const vertices = [
      { id: "A", x: 100, y: 100 },
      { id: "B", x: 200, y: 100 },
    ];
    const edges = [
      { id: "e1", source: "A", target: "A", weight: 1 },
      { id: "e2", source: "A", target: "B", weight: 1 },
    ];

    const props = computeGraphProperties(vertices, edges);
    assert.equal(props.hasLoops, true);
    assert.equal(props.isSimple, false);
    assert.equal(props.isBipartite, false);
    assert.equal(props.degrees.A, 3);
    assert.equal(props.degrees.B, 1);

    const A = computeAdjacencyMatrix(vertices, edges);
    assert.equal(A[0][0], 2);

    const L = computeLaplacianMatrix(vertices, edges);
    assert.equal(L[0][0], 1);
    assert.equal(L[0][1], -1);

    const S = computeSeidelMatrix(vertices, edges);
    assert.equal(S.valid, false);
  });

  it("assigns 0 diagonal to isolated vertices in normalized Laplacian", () => {
    const vertices = [{ id: "iso", x: 50, y: 50 }];
    const nL = computeNormalizedLaplacianMatrix(vertices, []);
    assert.deepEqual(nL, [[0]]);
  });

  it("correctly classifies K_{3,3}, K_5, C_6, P_5, and S_6", () => {
    const byId = (id: string) => SAMPLE_GRAPHS.find((g) => g.id === id)!;
    assert.equal(computeGraphProperties(byId("bipartite").vertices, byId("bipartite").edges).isBipartite, true);
    assert.equal(computeGraphProperties(byId("cycle").vertices, byId("cycle").edges).isBipartite, true);
    assert.equal(computeGraphProperties(byId("complete").vertices, byId("complete").edges).isComplete, true);
    assert.equal(computeGraphProperties(byId("star").vertices, byId("star").edges).edgeCount, 5);
    assert.equal(computeGraphProperties(byId("path").vertices, byId("path").edges).edgeCount, 4);
  });
});
