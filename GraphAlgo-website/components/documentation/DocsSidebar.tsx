"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { docCategories, docPages } from "@/content/docs";
import { cn } from "@/lib/utils";

export function DocsSidebar() {
  const pathname = usePathname();
  const [filter, setFilter] = useState("");

  const grouped = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return docCategories
      .map((category) => ({
        category,
        items: docPages.filter((d) => {
          if (d.category !== category) return false;
          if (!q) return true;
          return (
            d.title.toLowerCase().includes(q) ||
            d.summary.toLowerCase().includes(q) ||
            category.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [filter]);

  return (
    <aside aria-label="Documentation sidebar" className="w-full lg:w-64 lg:shrink-0">
      <div className="lg:sticky lg:top-20 space-y-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted" />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter docs…"
            aria-label="Filter documentation pages"
            className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-xs text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
          />
        </div>

        <nav className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
          {grouped.map((group) => (
            <div key={group.category}>
              <h2 className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                {group.category}
              </h2>
              <ul className="mt-1.5 space-y-0.5">
                {group.items.map((doc) => {
                  const href = `/docs/${doc.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={doc.slug}>
                      <Link
                        href={href}
                        className={cn(
                          "block rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                          active
                            ? "bg-accent-soft font-medium text-accent-bright"
                            : "text-muted hover:bg-subtle hover:text-fg"
                        )}
                      >
                        {doc.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {grouped.length === 0 && (
            <p className="px-2.5 text-xs text-muted">No documentation pages match &ldquo;{filter}&rdquo;.</p>
          )}
        </nav>
      </div>
    </aside>
  );
}
