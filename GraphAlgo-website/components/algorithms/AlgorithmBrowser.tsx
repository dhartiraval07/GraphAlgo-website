"use client";

import { ArrowRight, Play, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { algorithmCategories, algorithms } from "@/content/algorithms";
import { cn } from "@/lib/utils";
import { ExactnessBadge, StatusBadge } from "@/components/ui/StatusBadge";

export function AlgorithmBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return algorithms.filter((alg) => {
      if (category !== "All" && alg.category !== category) return false;
      if (!q) return true;
      return (
        alg.name.toLowerCase().includes(q) ||
        alg.symbolName.toLowerCase().includes(q) ||
        alg.shortDescription.toLowerCase().includes(q) ||
        alg.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {algorithmCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                category === cat
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-surface text-muted hover:text-fg"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter algorithms…"
            aria-label="Filter algorithms"
            className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((alg) => (
          <Link
            key={alg.slug}
            href={`/algorithms/${alg.slug}`}
            className="surface-card group flex flex-col rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-accent-bright/60"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-md border border-border bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted">
                {alg.category}
              </span>
              <StatusBadge status={alg.status} />
            </div>

            <h2 className="mt-3 text-lg font-semibold text-fg group-hover:text-accent-bright">
              {alg.name}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-accent-bright/90">
              {alg.symbolName}()
            </p>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
              {alg.shortDescription}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3 text-[11px]">
              <ExactnessBadge exactness={alg.exactness} />
              <span className="font-mono text-muted">{alg.timeComplexity}</span>
              {alg.demoId && (
                <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-accent-soft px-1.5 py-0.5 font-medium text-accent-bright">
                  <Play className="h-3 w-3" /> Demo
                </span>
              )}
            </div>

            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent-bright">
              <span>Open reference</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="surface-card rounded-2xl p-10 text-center text-sm text-muted">
          No algorithms match your filter.
        </div>
      )}
    </div>
  );
}
