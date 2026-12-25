import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { algorithms } from "@/content/algorithms";
import { AlgorithmVisualizer } from "@/components/graph/AlgorithmVisualizer";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { MathFormula } from "@/components/ui/MathFormula";
import { ExactnessBadge, StatusBadge } from "@/components/ui/StatusBadge";

interface AlgorithmRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return algorithms.map((alg) => ({ slug: alg.slug }));
}

export async function generateMetadata({ params }: AlgorithmRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const alg = algorithms.find((a) => a.slug === slug);
  if (!alg) return { title: "Algorithm Not Found" };
  return {
    title: alg.name,
    description: alg.shortDescription,
  };
}

export default async function AlgorithmDetailPage({ params }: AlgorithmRouteProps) {
  const { slug } = await params;
  const alg = algorithms.find((a) => a.slug === slug);
  if (!alg) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/algorithms"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent-bright"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Algorithm Library
      </Link>

      <header className="mt-5 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-border bg-subtle px-2.5 py-0.5 text-xs font-medium text-muted">
            {alg.category}
          </span>
          <StatusBadge status={alg.status} />
          <ExactnessBadge exactness={alg.exactness} />
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-fg">{alg.name}</h1>
        <p className="mt-3 text-base leading-relaxed text-muted">{alg.shortDescription}</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-subtle/70 px-4 py-2.5 font-mono text-xs text-accent-bright">
          from {alg.modulePath} import {alg.symbolName} — {alg.signature}
        </div>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-base font-semibold text-fg">Complexity</h2>
          <dl className="mt-3 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-border bg-bg p-3">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">Time</dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-fg">{alg.timeComplexity}</dd>
            </div>
            <div className="rounded-xl border border-border bg-bg p-3">
              <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">Space</dt>
              <dd className="mt-1 font-mono text-xs font-semibold text-fg">{alg.spaceComplexity}</dd>
            </div>
          </dl>
        </section>

        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-base font-semibold text-fg">Purpose</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{alg.purpose}</p>
        </section>
      </div>

      {/* Mathematical Definition */}
      <section className="surface-card mt-6 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-fg">Mathematical Definition</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{alg.mathematicalDefinition}</p>
        {alg.definitionLatex && <MathFormula latex={alg.definitionLatex} display />}
      </section>

      {/* Interactive Demo if available */}
      {alg.demoId && (
        <section className="mt-6">
          <h2 className="mb-3 text-lg font-semibold text-fg">Interactive Step-by-Step Visualization</h2>
          <AlgorithmVisualizer demoId={alg.demoId} />
        </section>
      )}

      {/* I/O & Assumptions */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="surface-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-fg">Input &amp; Output</h2>
          <div className="text-sm text-muted">
            <span className="font-semibold text-fg">Input: </span>
            {alg.inputDescription}
          </div>
          <div className="text-sm text-muted">
            <span className="font-semibold text-fg">Output: </span>
            {alg.outputDescription}
          </div>
        </section>

        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-base font-semibold text-fg">Assumptions &amp; Preconditions</h2>
          <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
            {alg.assumptions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Steps & Pseudocode */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-base font-semibold text-fg">Step-by-Step Explanation</h2>
          <ol className="mt-3 space-y-2.5 text-sm text-muted">
            {alg.steps.map((step, idx) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-[11px] font-semibold text-accent-bright">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-fg">Pseudocode</h2>
          <CodeBlock code={alg.pseudocode} language="text" filename={`${alg.slug}.pseudo`} />
        </section>
      </div>

      {/* Python Example */}
      <section className="mt-8 space-y-4">
        <h2 className="text-lg font-semibold text-fg">Verified Python Example</h2>
        <CodeBlock code={alg.pythonExample} language="python" filename={`${alg.slug}_example.py`} showLineNumbers />
        <div className="rounded-xl border border-border bg-subtle/60 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Expected Output
          </div>
          <pre className="mt-2 overflow-x-auto font-mono text-xs text-fg">{alg.expectedOutput}</pre>
        </div>
      </section>

      {/* Limitations */}
      <section className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6">
        <h2 className="text-base font-semibold text-fg">Limitations</h2>
        <ul className="mt-2.5 space-y-1.5 text-sm text-muted">
          {alg.limitations.map((lim) => (
            <li key={lim} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
