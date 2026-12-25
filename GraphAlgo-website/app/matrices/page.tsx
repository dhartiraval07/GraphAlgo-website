import type { Metadata } from "next";
import { GraphExplorer } from "@/components/graph/GraphExplorer";
import { MatrixPreviewGrid } from "@/components/matrices/MatrixPreviewGrid";

export const metadata: Metadata = {
  title: "Graph Matrices",
  description:
    "Mathematical formulas, loop and multigraph conventions, KaTeX notation, and interactive matrix previews for Adjacency, Degree, Incidence, Laplacian, Signless, Normalized, Distance, Reachability, Transition, Seidel, and walk-count matrices.",
};

export default function MatricesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          Mathematical Matrix Engine
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Graph Matrices &amp; Conventions
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Every graph-derived matrix in GraphAlgo follows explicit conventions for directed orientation, weighted absent-edge sentinels, parallel-edge aggregation, and self-loops. Use the interactive explorer below to generate matrices live from custom graphs.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold text-fg">
          Interactive Adjacency &amp; Laplacian Generator
        </h2>
        <GraphExplorer defaultSampleId="cycle" />
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-fg">
          Formal Matrix Reference
        </h2>
        <MatrixPreviewGrid />
      </section>
    </div>
  );
}
