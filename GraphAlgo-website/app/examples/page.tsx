import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamplesGallery } from "@/components/examples/ExamplesGallery";

export const metadata: Metadata = {
  title: "Examples",
  description:
    "Searchable gallery of verified GraphAlgo Python examples across graph creation, manipulation, traversal, shortest paths, matrices, properties, generation, and advanced analysis.",
};

export default function ExamplesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
          Examples Gallery
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Verified Python Examples
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Every snippet uses verified public APIs from GraphAlgo (<code className="font-mono text-fg">examples/</code>, <code className="font-mono text-fg">docs/quickstart.md</code>, and <code className="font-mono text-fg">docs/api/reference.md</code>), runs with only the Python standard library, and includes expected output.
        </p>
      </div>

      <div className="mt-10">
        <Suspense fallback={<div className="surface-card rounded-2xl p-8 text-sm text-muted">Loading examples…</div>}>
          <ExamplesGallery />
        </Suspense>
      </div>
    </div>
  );
}
