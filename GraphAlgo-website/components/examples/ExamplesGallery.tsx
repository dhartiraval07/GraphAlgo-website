"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { exampleCategories, examples } from "@/content/examples";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/CodeBlock";

export function ExamplesGallery({ initialCategory = "All" }: { initialCategory?: string }) {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category");
  const resolvedInitial =
    paramCat && exampleCategories.includes(paramCat as (typeof exampleCategories)[number])
      ? paramCat
      : exampleCategories.includes(initialCategory as (typeof exampleCategories)[number])
        ? initialCategory
        : "All";

  const [category, setCategory] = useState(resolvedInitial);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (paramCat && exampleCategories.includes(paramCat as (typeof exampleCategories)[number])) {
      setCategory(paramCat);
    }
  }, [paramCat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return examples.filter((ex) => {
      if (category !== "All" && ex.category !== category) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.description.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.code.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {["All", ...exampleCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
                category === cat
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface text-muted hover:text-fg"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search examples…"
            aria-label="Search code examples"
            className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-6">
        {filtered.map((ex) => (
          <article key={ex.id} id={ex.id} className="surface-card scroll-mt-24 rounded-2xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="rounded-md border border-border bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
                  {ex.category}
                </span>
                <h2 className="mt-2.5 text-xl font-semibold text-fg">{ex.title}</h2>
                <p className="mt-1 text-sm text-muted">{ex.description}</p>
              </div>
              <Link
                href={ex.docHref}
                className="inline-flex items-center gap-1 text-xs font-medium text-accent-bright hover:underline"
              >
                Related docs <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4">
              <CodeBlock code={ex.code} language="python" filename={`${ex.id}.py`} showLineNumbers />
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-border bg-subtle/60 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Expected Output
                </div>
                <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed text-fg">
                  {ex.expectedOutput}
                </pre>
              </div>
              <div className="rounded-xl border border-border bg-subtle/60 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Explanation
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">{ex.explanation}</p>
                <p className="mt-2 font-mono text-[10px] text-muted/80">
                  Verified source: {ex.verifiedSource}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="surface-card rounded-2xl p-10 text-center text-sm text-muted">
          No examples match your query.
        </div>
      )}
    </div>
  );
}
