"use client";

import { useMemo, useState } from "react";
import { matrixEntries } from "@/content/matrices";
import { SAMPLE_GRAPHS, getMatrixByKey } from "@/lib/graph-math";
import { cn, formatNumber } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { MathFormula } from "@/components/ui/MathFormula";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function MatrixPreviewGrid() {
  const [sampleId, setSampleId] = useState("cycle");
  const sample = useMemo(
    () => SAMPLE_GRAPHS.find((s) => s.id === sampleId) ?? SAMPLE_GRAPHS[0],
    [sampleId]
  );

  return (
    <div className="space-y-8">
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div>
          <h2 className="text-sm font-semibold text-fg">Reference Graph for Live Computed Matrices</h2>
          <p className="text-xs text-muted">
            Client-side preview computed in TypeScript following GraphAlgo&apos;s mathematical conventions.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_GRAPHS.filter((s) => s.id !== "petersen").map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setSampleId(g.id)}
              className={cn(
                "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                sampleId === g.id
                  ? "border-accent bg-accent-soft text-accent-bright"
                  : "border-border bg-subtle text-muted hover:text-fg"
              )}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {matrixEntries.map((entry) => {
          const computed = entry.explorerMatrixKey
            ? getMatrixByKey(sample.vertices, sample.edges, entry.explorerMatrixKey)
            : null;

          return (
            <article key={entry.id} id={entry.id} className="surface-card scroll-mt-24 rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft font-mono text-sm font-bold text-accent-bright">
                      {entry.symbol}
                    </span>
                    <h2 className="text-xl font-semibold text-fg">{entry.name}</h2>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {entry.modulePath}.{entry.symbolName}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    {entry.arithmetic}
                  </span>
                  <StatusBadge status={entry.status} />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{entry.definition}</p>

              <MathFormula latex={entry.formulaLatex} display />

              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-fg">
                      Mathematical Conventions
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                      {entry.conventions.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-fg">
                      Properties &amp; Applications
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                      {[...entry.properties, ...entry.applications].map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  {computed && computed.valid && (
                    <div>
                      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-fg">
                        Computed on {sample.name}
                      </div>
                      <div className="overflow-x-auto rounded-lg border border-border bg-bg">
                        <table className="w-full border-collapse text-center font-mono text-[11px]">
                          <thead className="bg-subtle">
                            <tr>
                              <th className="border-b border-r border-border px-2 py-1 text-muted">
                                {computed.symbol}
                              </th>
                              {computed.colLabels.map((label) => (
                                <th key={label} className="border-b border-border px-2 py-1 text-muted">
                                  {label}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {computed.values.map((row, rIdx) => (
                              <tr key={computed.rowLabels[rIdx]}>
                                <th className="border-r border-b border-border bg-subtle px-2 py-1 text-muted">
                                  {computed.rowLabels[rIdx]}
                                </th>
                                {row.map((val, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={cn(
                                      "border-b border-border/60 px-2 py-1",
                                      (val ?? 0) !== 0
                                        ? "bg-accent-soft font-semibold text-accent-bright"
                                        : "text-muted/60"
                                    )}
                                  >
                                    {val === null ? "∅" : formatNumber(val, 2)}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <CodeBlock code={entry.pythonExample} language="python" filename={`${entry.symbolName}.py`} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
