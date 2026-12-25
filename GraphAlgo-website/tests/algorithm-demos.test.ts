import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAlgorithmDemo } from "../lib/algorithm-demos";

describe("Algorithm demo step generators", () => {
  it("computes exact Dijkstra shortest distances on the sample graph", () => {
    const demo = getAlgorithmDemo("dijkstra");
    const last = demo.steps[demo.steps.length - 1];
    assert.equal(last.vertexLabels?.A, "0");
    assert.equal(last.vertexLabels?.B, "2");
    assert.equal(last.vertexLabels?.C, "4");
    assert.equal(last.vertexLabels?.D, "6");
    assert.equal(last.vertexLabels?.E, "7");
    assert.equal(last.vertexLabels?.F, "9");
  });

  it("computes exact Bellman-Ford distances with negative edge B -> A (-3)", () => {
    const demo = getAlgorithmDemo("bellman-ford");
    const last = demo.steps[demo.steps.length - 1];
    assert.equal(last.vertexLabels?.S, "0");
    assert.equal(last.vertexLabels?.B, "5");
    assert.equal(last.vertexLabels?.A, "2");
    assert.equal(last.vertexLabels?.C, "4");
    assert.equal(last.vertexLabels?.D, "5");
    assert.equal(last.vertexLabels?.T, "7");
  });

  it("produces matching MST total weights for Prim and Kruskal", () => {
    const primLast = getAlgorithmDemo("prim").steps.at(-1)!;
    const kruskalLast = getAlgorithmDemo("kruskal").steps.at(-1)!;
    assert.match(primLast.stateSummary, /Total weight: 10/);
    assert.match(kruskalLast.stateSummary, /Weight: 10/);
  });

  it("produces a valid topological order in Kahn's algorithm", () => {
    const demo = getAlgorithmDemo("kahn");
    const order = demo.steps.at(-1)!.visitedVertices;
    assert.equal(order.length, demo.vertices.length);
    for (const e of demo.edges) {
      assert.ok(order.indexOf(e.source) < order.indexOf(e.target), `${e.source} must precede ${e.target}`);
    }
  });

  it("produces proper vertex colorings for greedy and DSATUR", () => {
    for (const id of ["greedy-coloring", "dsatur"] as const) {
      const demo = getAlgorithmDemo(id);
      const colors = demo.steps.at(-1)!.vertexColors ?? {};
      assert.equal(Object.keys(colors).length, demo.vertices.length);
      for (const e of demo.edges) {
        assert.notEqual(colors[e.source], colors[e.target], `${id}: adjacent ${e.source}-${e.target} share color`);
      }
    }
  });

  it("visits all reachable vertices in BFS and DFS", () => {
    const bfs = getAlgorithmDemo("bfs");
    const dfs = getAlgorithmDemo("dfs");
    assert.equal(bfs.steps.at(-1)!.visitedVertices.length, bfs.vertices.length);
    assert.equal(dfs.steps.at(-1)!.visitedVertices.length, dfs.vertices.length);
  });
});
