"use client";

import { Network, Play } from "lucide-react";
import { useState } from "react";
import type { DemoAlgorithmId } from "@/lib/algorithm-demos";
import { cn } from "@/lib/utils";
import { AlgorithmVisualizer } from "./AlgorithmVisualizer";
import { GraphExplorer } from "./GraphExplorer";

const DEMO_OPTIONS: { id: DemoAlgorithmId; label: string; group: string }[] = [
  { id: "bfs", label: "BFS", group: "Traversal" },
  { id: "dfs", label: "DFS", group: "Traversal" },
  { id: "dijkstra", label: "Dijkstra", group: "Shortest Path" },
  { id: "bellman-ford", label: "Bellman-Ford", group: "Shortest Path" },
  { id: "prim", label: "Prim", group: "MST" },
  { id: "kruskal", label: "Kruskal", group: "MST" },
  { id: "kahn", label: "Kahn's Sort", group: "DAG" },
  { id: "greedy-coloring", label: "Greedy Coloring", group: "Coloring" },
  { id: "dsatur", label: "DSATUR", group: "Coloring" },
];

export function GraphWorkbench() {
  const [tab, setTab] = useState<"explorer" | "algorithms">("explorer");
  const [demoId, setDemoId] = useState<DemoAlgorithmId>("dijkstra");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Interactive graph modes"
          className="inline-flex rounded-xl border border-border bg-surface p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "explorer"}
            onClick={() => setTab("explorer")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all",
              tab === "explorer"
                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm"
                : "text-muted hover:text-fg"
            )}
          >
            <Network className="h-3.5 w-3.5" />
            <span>Explore Nodes, Edges &amp; Matrices</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "algorithms"}
            onClick={() => setTab("algorithms")}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all",
              tab === "algorithms"
                ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-sm"
                : "text-muted hover:text-fg"
            )}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Explore Algorithms</span>
          </button>
        </div>

        {tab === "algorithms" && (
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select algorithm demo">
            {DEMO_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDemoId(opt.id)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                  demoId === opt.id
                    ? "border-accent-cyan/70 bg-accent-cyan/15 text-accent-cyan"
                    : "border-border bg-surface text-muted hover:text-fg"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "explorer" ? (
        <GraphExplorer defaultSampleId="petersen" />
      ) : (
        <AlgorithmVisualizer demoId={demoId} />
      )}
    </div>
  );
}
