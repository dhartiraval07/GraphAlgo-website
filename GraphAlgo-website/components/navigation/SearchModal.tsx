"use client";

import { ArrowRight, BookOpen, Code2, Cpu, Grid3X3, Layers, Milestone, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchSite } from "@/lib/search";
import type { SearchResultItem } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORY_ICON: Record<SearchResultItem["category"], React.ElementType> = {
  Documentation: BookOpen,
  Algorithms: Cpu,
  Matrices: Grid3X3,
  Examples: Code2,
  Features: Layers,
  Roadmap: Milestone,
};

export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchSite(query, 18), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        router.push(results[activeIndex].href);
        onClose();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, onClose, open, results, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search GraphAlgo"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documentation, algorithms, matrices, examples, features, roadmap…"
            className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-muted hover:bg-subtle hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted">
              No results found for <span className="font-medium text-fg">&ldquo;{query}&rdquo;</span>.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = CATEGORY_ICON[item.category];
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    isSelected ? "bg-accent-soft text-fg" : "text-fg hover:bg-subtle"
                  )}
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-accent-bright">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium">{item.title}</span>
                      <span className="rounded-md border border-border bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-muted">
                        {item.category}
                      </span>
                    </span>
                    <span className="mt-0.5 block line-clamp-1 text-xs text-muted">
                      {item.description}
                    </span>
                  </span>
                  <ArrowRight className={cn("mt-2 h-4 w-4 shrink-0 text-muted", isSelected && "text-accent-bright")} />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-subtle/50 px-4 py-2 text-[11px] text-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono">↑</kbd>{" "}
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono">Enter</kbd> Open
            </span>
            <span>
              <kbd className="rounded border border-border bg-surface px-1 py-0.5 font-mono">Esc</kbd> Close
            </span>
          </div>
          <span>{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
