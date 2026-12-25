import { AlertTriangle, ArrowLeft, ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import type { DocPage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { MathFormula } from "@/components/ui/MathFormula";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface DocsArticleProps {
  doc: DocPage;
  prev?: DocPage;
  next?: DocPage;
}

export function DocsArticle({ doc, prev, next }: DocsArticleProps) {
  return (
    <div className="flex min-w-0 flex-1 gap-8">
      <article className="min-w-0 flex-1">
        <div className="border-b border-border pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link href="/docs" className="hover:text-accent-cyan">
              Documentation
            </Link>
            <span>/</span>
            <span className="text-accent-purple">{doc.category}</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight text-fg">{doc.title}</h1>
            <StatusBadge status={doc.status} />
          </div>
          <p className="mt-3 text-base leading-relaxed text-muted">{doc.summary}</p>
          {doc.moduleRef && (
            <p className="mt-2 font-mono text-xs text-accent-cyan">Source module: {doc.moduleRef}</p>
          )}
        </div>

        <div className="mt-8 space-y-10">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-fg">{section.heading}</h2>

              {section.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-sm leading-7 text-muted">
                  {p}
                </p>
              ))}

              {section.latex && <MathFormula latex={section.latex} display />}

              {section.bullets && (
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.code && (
                <CodeBlock
                  code={section.code.content}
                  language={section.code.language}
                  filename={section.code.filename}
                />
              )}

              {section.table && (
                <div className="overflow-x-auto rounded-xl border border-border bg-surface">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-subtle/80 text-xs font-semibold uppercase tracking-wider text-muted">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="border-b border-border px-4 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-subtle/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={cn(
                                "px-4 py-2.5 text-xs leading-relaxed",
                                cIdx === 0 ? "font-mono font-medium text-fg" : "text-muted"
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.callout && (
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-xl border p-4 text-sm",
                    section.callout.tone === "warning"
                      ? "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200"
                      : "border-sky-500/35 bg-sky-500/10 text-sky-900 dark:text-sky-200"
                  )}
                >
                  {section.callout.tone === "warning" ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  )}
                  <div>
                    <div className="font-semibold">{section.callout.title}</div>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">{section.callout.body}</p>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Prev / Next Navigation */}
        <div className="mt-12 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/docs/${prev.slug}`}
              className="surface-card group flex flex-col rounded-xl p-4 transition-colors hover:border-accent-bright/60"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </span>
              <span className="mt-1 text-sm font-semibold text-fg group-hover:text-accent-bright">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/docs/${next.slug}`}
              className="surface-card group flex flex-col items-end rounded-xl p-4 text-right transition-colors hover:border-accent-bright/60"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                Next
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 text-sm font-semibold text-fg group-hover:text-accent-bright">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </article>

      {/* Right Table of Contents */}
      <aside aria-label="On this page" className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-20">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            On this page
          </h2>
          <ul className="mt-2.5 space-y-1.5 border-l border-border pl-3 text-xs">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-muted transition-colors hover:text-accent-bright"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
