import type { Metadata } from "next";
import { AlgorithmBrowser } from "@/components/algorithms/AlgorithmBrowser";

export const metadata: Metadata = {
  title: "Algorithm Library",
  description:
    "Explore GraphAlgo's independently implemented graph algorithms with mathematical definitions, pseudocode, complexity, verified Python examples, and step-by-step browser visualizations.",
};

export default function AlgorithmsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          Algorithm Library
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Graph Algorithms Explorer
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Eighteen core algorithms verified in <code className="font-mono text-fg">graphalgo.algorithms</code>. Each reference page provides mathematical definitions, input/output contracts, assumptions, pseudocode, complexity bounds, limitations, Python code, and interactive step-by-step demonstrations where applicable.
        </p>
      </div>

      <div className="mt-10">
        <AlgorithmBrowser />
      </div>
    </div>
  );
}
