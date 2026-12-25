"use client";

import { useState } from "react";

interface HeroNode {
  id: string;
  label: string;
  x: number;
  y: number;
  ring: "outer" | "inner";
  color: string;
}

const OUTER_COLORS = ["#60A5FA", "#A78BFA", "#22D3EE", "#3B82F6", "#A78BFA"];
const INNER_COLORS = ["#22D3EE", "#60A5FA", "#A78BFA", "#22D3EE", "#60A5FA"];

const OUTER: HeroNode[] = [0, 1, 2, 3, 4].map((i) => {
  const angle = -Math.PI / 2 + (2 * Math.PI * i) / 5;
  return {
    id: `v${i}`,
    label: `v${i}`,
    x: Math.round(220 + 148 * Math.cos(angle)),
    y: Math.round(190 + 148 * Math.sin(angle)),
    ring: "outer",
    color: OUTER_COLORS[i],
  };
});

const INNER: HeroNode[] = [0, 1, 2, 3, 4].map((i) => {
  const angle = -Math.PI / 2 + (2 * Math.PI * i) / 5;
  return {
    id: `u${i}`,
    label: `u${i}`,
    x: Math.round(220 + 70 * Math.cos(angle)),
    y: Math.round(190 + 70 * Math.sin(angle)),
    ring: "inner",
    color: INNER_COLORS[i],
  };
});

const NODES: HeroNode[] = [...OUTER, ...INNER];
const NODE_MAP = new Map(NODES.map((n) => [n.id, n]));

const EDGES: Array<[string, string, number, string]> = [
  ["v0", "v1", 0, "outer"],
  ["v1", "v2", 1, "outer"],
  ["v2", "v3", 2, "outer"],
  ["v3", "v4", 3, "outer"],
  ["v4", "v0", 4, "outer"],
  ["v0", "u0", 5, "spoke"],
  ["v1", "u1", 6, "spoke"],
  ["v2", "u2", 7, "spoke"],
  ["v3", "u3", 8, "spoke"],
  ["v4", "u4", 9, "spoke"],
  ["u0", "u2", 10, "inner"],
  ["u2", "u4", 11, "inner"],
  ["u4", "u1", 12, "inner"],
  ["u1", "u3", 13, "inner"],
  ["u3", "u0", 14, "inner"],
];

export function HeroGraphCanvas() {
  const [hovered, setHovered] = useState<string | null>(null);

  const incident = new Set<string>();
  if (hovered) {
    for (const [a, b] of EDGES) {
      if (a === hovered) incident.add(b);
      if (b === hovered) incident.add(a);
    }
  }

  return (
    <div className="ga-float relative mx-auto w-full max-w-[460px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-500/20 via-purple-500/15 to-cyan-400/20 blur-2xl"
      />
      <div className="surface-glass relative rounded-2xl p-4">
        <div className="flex items-center justify-between border-b border-border/70 px-2 pb-2.5 text-[11px] font-mono text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-cyan" aria-hidden="true" />
            Petersen G(5, 2) · SRG(10, 3, 0, 1)
          </span>
          <span className="text-accent-purple">
            {hovered ? `N(${hovered}) = {${[...incident].join(", ")}}` : "|V|=10 · |E|=15"}
          </span>
        </div>

        <svg
          viewBox="0 0 440 380"
          className="h-auto w-full"
          role="img"
          aria-label="Animated mathematical visualization of the Petersen graph with 10 vertices and 15 connected edges"
        >
          <defs>
            <linearGradient id="hero-grad-outer" x1="30" y1="20" x2="410" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
            <linearGradient id="hero-grad-inner" x1="410" y1="30" x2="40" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="55%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>

          {/* Subtle rotating coordinate rings */}
          <g className="ga-orbit-slow" opacity="0.55">
            <circle
              cx="220"
              cy="190"
              r="168"
              fill="none"
              stroke="#60A5FA"
              strokeOpacity="0.22"
              strokeDasharray="2 10"
              strokeWidth="1.2"
            />
            <circle
              cx="220"
              cy="190"
              r="148"
              fill="none"
              stroke="#A78BFA"
              strokeOpacity="0.25"
              strokeDasharray="4 7"
              strokeWidth="1"
            />
            <circle
              cx="220"
              cy="190"
              r="70"
              fill="none"
              stroke="#22D3EE"
              strokeOpacity="0.28"
              strokeDasharray="3 6"
              strokeWidth="1"
            />
          </g>

          {EDGES.map(([a, b, idx, kind]) => {
            const na = NODE_MAP.get(a)!;
            const nb = NODE_MAP.get(b)!;
            const isHighlighted = hovered !== null && (a === hovered || b === hovered);
            const isDimmed = hovered !== null && !isHighlighted;
            return (
              <line
                key={`${a}-${b}`}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={
                  isHighlighted
                    ? "#22D3EE"
                    : kind === "inner"
                      ? "url(#hero-grad-inner)"
                      : "url(#hero-grad-outer)"
                }
                strokeWidth={isHighlighted ? 3 : kind === "outer" ? 2.1 : 1.75}
                strokeOpacity={isDimmed ? 0.14 : undefined}
                strokeLinecap="round"
                className={hovered === null ? "ga-edge-pulse" : "transition-all duration-200"}
                style={hovered === null ? { animationDelay: `${(idx % 5) * 0.4}s` } : undefined}
              />
            );
          })}

          {NODES.map((node, idx) => {
            const active = hovered === node.id;
            const neighbor = incident.has(node.id);
            return (
              <g
                key={node.id}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(node.id)}
                onBlur={() => setHovered(null)}
                tabIndex={0}
                role="button"
                aria-label={`Vertex ${node.label}, degree 3`}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 22 : 17}
                  fill={node.color}
                  className={hovered === null ? "ga-node-ring" : "transition-all duration-200"}
                  opacity={active ? 0.34 : neighbor ? 0.22 : 0.14}
                  style={hovered === null ? { animationDelay: `${(idx % 5) * 0.45}s` } : undefined}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 11.5 : node.ring === "outer" ? 10 : 8.5}
                  className="fill-surface transition-all duration-200"
                  stroke={active ? "#22D3EE" : node.color}
                  strokeWidth={active ? 3 : 2.3}
                />
                <text
                  x={node.x}
                  y={node.y + 3.2}
                  textAnchor="middle"
                  className="pointer-events-none select-none fill-fg font-mono text-[8.5px] font-semibold"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="flex items-center justify-between border-t border-border/70 px-2 pt-2.5 text-[11px] text-muted">
          <span>Hover or focus any node to inspect neighbors</span>
          <span className="font-mono text-[10px] text-accent-cyan">λ ∈ &#123;3, 1⁵, -2⁴&#125;</span>
        </div>
      </div>
    </div>
  );
}
