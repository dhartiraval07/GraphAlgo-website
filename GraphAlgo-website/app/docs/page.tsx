import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { docCategories, docPages } from "@/content/docs";
import { DocsSidebar } from "@/components/documentation/DocsSidebar";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Comprehensive GraphAlgo documentation covering getting started, core graph models, representations, algorithms, matrices, mathematical properties, operations, and advanced graph theory.",
};

export default function DocsIndexPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-10 lg:flex-row">
        <DocsSidebar />

        <div className="min-w-0 flex-1">
          <div className="border-b border-border pb-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
              GraphAlgo Documentation
            </span>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
              Technical Reference &amp; Guides
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Verified documentation aligned directly with GraphAlgo&apos;s Python APIs, semantic contracts, and mathematical conventions. Pre-alpha APIs and bounded-exact limits are marked explicitly.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/docs/installation"
                className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium"
              >
                Installation Guide <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/docs/getting-started-quickstart"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg hover:border-accent-cyan/60"
              >
                Quick Start
              </Link>
              <Link
                href="/docs/api-reference"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg hover:border-accent-purple/60"
              >
                API Reference
              </Link>
              <Link
                href="/docs/version-info"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg hover:border-accent-bright/60"
              >
                Version Info
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {docCategories.map((category) => {
              const items = docPages.filter((d) => d.category === category);
              return (
                <section key={category} className="surface-card rounded-2xl p-5">
                  <h2 className="text-base font-semibold text-fg">{category}</h2>
                  <ul className="mt-3 space-y-2.5">
                    {items.map((doc) => (
                      <li key={doc.slug}>
                        <Link
                          href={`/docs/${doc.slug}`}
                          className="group flex items-start justify-between gap-2 rounded-xl border border-border/70 bg-bg/60 p-3 transition-colors hover:border-accent-bright/60"
                        >
                          <div>
                            <div className="text-sm font-medium text-fg group-hover:text-accent-bright">
                              {doc.title}
                            </div>
                            <p className="mt-0.5 text-xs text-muted">{doc.summary}</p>
                          </div>
                          <StatusBadge status={doc.status} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
