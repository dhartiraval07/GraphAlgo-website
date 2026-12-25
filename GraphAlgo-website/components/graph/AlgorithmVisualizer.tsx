"use client";

import { ChevronLeft, ChevronRight, Info, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getAlgorithmDemo, type DemoAlgorithmId } from "@/lib/algorithm-demos";
import { cn } from "@/lib/utils";

const PALETTE = ["#3b82f6", "#22d3ee", "#10b981", "#f59e0b", "#a78bfa", "#fb7185"];

export function AlgorithmVisualizer({ demoId }: { demoId: DemoAlgorithmId }) {
  const demo = useMemo(() => getAlgorithmDemo(demoId), [demoId]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [demoId]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= demo.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);
    return () => window.clearInterval(timer);
  }, [demo.steps.length, playing]);

  const step = demo.steps[stepIdx] ?? demo.steps[0];
  const vertexMap = useMemo(() => new Map(demo.vertices.map((v) => [v.id, v])), [demo.vertices]);
  const visitedSet = new Set(step.visitedVertices);
  const frontierSet = new Set(step.frontierVertices ?? []);
  const activeEdgeSet = new Set(step.activeEdges ?? []);
  const selectedEdgeSet = new Set(step.selectedEdges ?? []);

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-subtle/50 px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-fg">{demo.title}</h3>
          <p className="text-[11px] text-muted">
            Step {stepIdx + 1} of {demo.steps.length} · Client-side browser simulation
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            disabled={stepIdx === 0}
            aria-label="Previous step"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg transition-colors hover:bg-subtle disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= demo.steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="btn-brand inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(demo.steps.length - 1, i + 1));
            }}
            disabled={stepIdx === demo.steps.length - 1}
            aria-label="Next step"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg transition-colors hover:bg-subtle disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset animation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg transition-colors hover:bg-subtle"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="bg-bg/80 p-3">
        <svg viewBox="0 0 510 300" className="h-auto w-full" role="img" aria-label={`${demo.title} interactive step diagram`}>
          <defs>
            <marker id={`arrow-${demoId}`} markerWidth="8" markerHeight="8" refX="21" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#60a5fa" />
            </marker>
            <marker id={`arrow-active-${demoId}`} markerWidth="8" markerHeight="8" refX="21" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 Z" fill="#22d3ee" />
            </marker>
          </defs>

          {demo.edges.map((edge) => {
            const u = vertexMap.get(edge.source)!;
            const v = vertexMap.get(edge.target)!;
            const isActive = activeEdgeSet.has(edge.id);
            const isSelected = selectedEdgeSet.has(edge.id);
            const mx = (u.x + v.x) / 2;
            const my = (u.y + v.y) / 2;

            return (
              <g key={edge.id}>
                <line
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  stroke={isActive ? "#22d3ee" : isSelected ? "#34d399" : "#475569"}
                  strokeWidth={isActive ? 3.5 : isSelected ? 2.8 : 1.7}
                  strokeOpacity={isActive ? 1 : isSelected ? 0.9 : 0.45}
                  markerEnd={
                    demo.directed
                      ? isActive
                        ? `url(#arrow-active-${demoId})`
                        : `url(#arrow-${demoId})`
                      : undefined
                  }
                />
                {demo.weighted && edge.weight !== undefined && (
                  <g>
                    <rect
                      x={mx - 12}
                      y={my - 9}
                      width="24"
                      height="18"
                      rx="4"
                      className="fill-surface stroke-border"
                      strokeWidth="1"
                    />
                    <text
                      x={mx}
                      y={my + 4}
                      textAnchor="middle"
                      className={cn(
                        "font-mono text-[10px] font-semibold",
                        edge.weight < 0 ? "fill-rose-400" : "fill-fg"
                      )}
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {demo.vertices.map((vertex) => {
            const isCurrent = step.activeVertex === vertex.id;
            const isVisited = visitedSet.has(vertex.id);
            const isFrontier = frontierSet.has(vertex.id);
            const colorIdx = step.vertexColors?.[vertex.id];
            const fillColor =
              colorIdx !== undefined ? PALETTE[colorIdx % PALETTE.length] : undefined;

            return (
              <g key={vertex.id}>
                <circle
                  cx={vertex.x}
                  cy={vertex.y}
                  r={isCurrent ? 21 : 18}
                  fill={fillColor ?? undefined}
                  className={cn(!fillColor && "fill-surface", "transition-all duration-200")}
                  stroke={
                    isCurrent
                      ? "#22d3ee"
                      : isVisited
                        ? "#34d399"
                        : isFrontier
                          ? "#fbbf24"
                          : "#64748b"
                  }
                  strokeWidth={isCurrent ? 3.5 : 2.3}
                />
                <text
                  x={vertex.x}
                  y={vertex.y + 4}
                  textAnchor="middle"
                  className={cn(
                    "font-mono text-[12px] font-bold",
                    fillColor ? "fill-white" : "fill-fg"
                  )}
                >
                  {vertex.id}
                </text>
                {step.vertexLabels?.[vertex.id] && (
                  <text
                    x={vertex.x}
                    y={vertex.y + 33}
                    textAnchor="middle"
                    className="fill-accent-bright font-mono text-[10px] font-semibold"
                  >
                    {step.vertexLabels[vertex.id]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="space-y-2 border-t border-border px-4 py-3.5 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-fg">{step.title}</span>
          <code className="rounded-md border border-border bg-subtle px-2 py-0.5 font-mono text-[11px] text-accent-bright">
            {step.stateSummary}
          </code>
        </div>
        <p className="text-xs leading-relaxed text-muted">{step.description}</p>
        <p className="flex items-center gap-1.5 pt-1 text-[11px] text-muted">
          <Info className="h-3.5 w-3.5 shrink-0" />
          Step trace runs in TypeScript in the browser to illustrate the algorithm&apos;s exact steps; GraphAlgo runs in Python.
        </p>
      </div>
    </div>
  );
}
