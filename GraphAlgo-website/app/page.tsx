import {
  Activity,
  ArrowRight,
  BookOpen,
  Combine,
  ExternalLink,
  GitBranch,
  Grid3X3,
  Layers,
  Lock,
  Rocket,
  Sigma,
  Sparkles,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { projectConfig } from "@/config/project";
import { GraphWorkbench } from "@/components/graph/GraphWorkbench";
import { HeroGraphCanvas } from "@/components/graph/HeroGraphCanvas";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { CopyButton } from "@/components/ui/CopyButton";
import { GraphAlgoLogo } from "@/components/ui/Logo";
import { PrivateRepoButton } from "@/components/ui/PrivateRepoButton";
import { StatusBadge } from "@/components/ui/StatusBadge";

const QUICKSTART_SNIPPET = `from graphalgo.algorithms.shortest_path import dijkstra
from graphalgo.core.undirected_graph import UndirectedGraph

g = UndirectedGraph(weighted=True)
g.add_vertices_from(["A", "B", "C"])
g.add_edge("A", "B", weight=2.0)
g.add_edge("B", "C", weight=3.0)
g.add_edge("A", "C", weight=10.0)

result = dijkstra(g, "A")
print(result.distances)  # {'A': 0.0, 'B': 2.0, 'C': 5.0}`;

const HOME_FEATURES = [
  {
    title: "Graph Representations",
    icon: Layers,
    accent: "text-accent-bright border-accent/30 bg-accent/10",
    module: "graphalgo.representations",
    summary: "Immutable adjacency list, dict, matrix, incidence, edge list, and pure-Python CSR sparse snapshots.",
    tags: ["CSR Sparse", "Adjacency", "Incidence", "Loss-Aware"],
    href: "/docs/representation-adjacency-list",
    status: "Implemented" as const,
  },
  {
    title: "Graph Algorithms",
    icon: GitBranch,
    accent: "text-accent-purple border-accent-purple/30 bg-accent-purple/10",
    module: "graphalgo.algorithms",
    summary: "BFS/DFS, Dijkstra, Bellman-Ford, Floyd-Warshall, Johnson, A*, MST, SCC, Blossom, Dinic, coloring, and centrality.",
    tags: ["Shortest Path", "MST", "Max Flow", "Matching"],
    href: "/algorithms",
    status: "Implemented" as const,
  },
  {
    title: "Graph Matrices",
    icon: Grid3X3,
    accent: "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10",
    module: "graphalgo.matrices",
    summary: "Adjacency, degree, incidence, Laplacians, distance, reachability, transition, Seidel, and walk-count matrices.",
    tags: ["Bareiss Det", "Laplacian", "Jacobi Eigen", "Exact int/Fraction"],
    href: "/matrices",
    status: "Implemented" as const,
  },
  {
    title: "Mathematical Properties",
    icon: Sigma,
    accent: "text-accent-bright border-accent/30 bg-accent/10",
    module: "graphalgo.properties",
    summary: "Degree sequences, Havel-Hakimi, distance metrics, trees, cycles, bipartiteness, regularity, and DMP planarity.",
    tags: ["Planarity", "Girth", "Bipartite", "Invariants"],
    href: "/docs/property-degree",
    status: "Implemented" as const,
  },
  {
    title: "Graph Transformations",
    icon: Combine,
    accent: "text-accent-purple border-accent-purple/30 bg-accent-purple/10",
    module: "graphalgo.operations",
    summary: "Union, intersection, difference, complement, join, four graph products, subgraphs, contraction, and line graphs.",
    tags: ["Products", "Line Graph", "Contraction", "Complement"],
    href: "/docs/op-set-operations",
    status: "Implemented" as const,
  },
  {
    title: "Computational Graph Analysis",
    icon: Activity,
    accent: "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/10",
    module: "graphalgo.advanced",
    summary: "Exact Faddeev-LeVerrier polynomials, Fiedler connectivity, isomorphism, decompositions, Turán, Ramsey, and domination.",
    tags: ["Spectral", "Isomorphism", "Community", "Bounded-Exact"],
    href: "/docs/adv-algebraic",
    status: "Implemented" as const,
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-backdrop border-b border-border/80">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-accent-purple/35 bg-accent-purple/10 px-3.5 py-1 text-xs font-medium text-accent-purple">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Pre-Alpha {projectConfig.version}</span>
              <span className="text-border">•</span>
              <span className="text-accent-cyan">Python &gt;=3.11 · Zero Core Deps</span>
            </div>

            <div className="mt-6">
              <GraphAlgoLogo size="lg" />
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-fg sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              <span className="text-gradient-brand">Advanced Graph Theory</span>{" "}
              Library for Python
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {projectConfig.shortDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#installation"
                className="btn-brand inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Rocket className="h-4 w-4" />
                Get Started
              </a>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface/90 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan"
              >
                <BookOpen className="h-4 w-4" />
                View Documentation
              </Link>
              <a
                href={projectConfig.pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-accent-cyan/40 bg-accent-cyan/10 px-5 py-3 text-sm font-semibold text-accent-cyan transition-colors hover:bg-accent-cyan/20"
              >
                <span>View on PyPI</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <PrivateRepoButton />
            </div>

            {/* Verified Fact Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                MIT License
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
                Stdlib-only core (no NetworkX wrapper)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-accent-purple" />
                Repository currently private
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroGraphCanvas />
          </div>
        </div>
      </section>

      {/* Installation & Verified Quickstart */}
      <section id="installation" className="section-glow-purple scroll-mt-16 border-b border-border/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                  Quick Installation
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg">
                  Install in seconds
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Zero mandatory runtime dependencies. Requires Python{" "}
                  <span className="font-mono text-fg">{projectConfig.pythonRequires}</span>.
                </p>
              </div>

              {/* Styled Terminal */}
              <div className="overflow-hidden rounded-2xl border border-[var(--code-border)] bg-[var(--code-bg)] shadow-lg">
                <div className="flex items-center justify-between border-b border-[var(--code-border)] bg-[var(--code-header)] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                    <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <Terminal className="h-3 w-3 text-accent-cyan" />
                      terminal
                    </span>
                  </div>
                  <CopyButton text={projectConfig.installCommand} label="Copy" />
                </div>
                <div className="flex items-center gap-2.5 px-5 py-4 font-mono text-sm text-[var(--code-text)] sm:text-base">
                  <span className="select-none text-accent-purple">$</span>
                  <span className="text-accent-cyan">pip</span>
                  <span>install</span>
                  <span className="font-semibold text-white">graphalgo</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-muted">Optional extras:</span>
                {["numerical", "viz", "property", "dev"].map((extra) => (
                  <Link
                    key={extra}
                    href="/installation"
                    className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-accent-bright transition-colors hover:border-accent-cyan/60"
                  >
                    [{extra}]
                  </Link>
                ))}
              </div>
              <p className="text-xs text-muted">
                Pre-release note: while on <code className="font-mono text-fg">{projectConfig.version}</code>, pip may require <code className="font-mono text-fg">--pre</code>.{" "}
                <Link href="/installation" className="font-medium text-accent-cyan hover:underline">
                  Full setup guide →
                </Link>
              </p>
            </div>

            <div className="space-y-3 lg:col-span-7">
              <CodeBlock
                code={QUICKSTART_SNIPPET}
                language="python"
                filename="quickstart.py"
                showLineNumbers
              />
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/80 px-4 py-2.5 text-xs">
                <span className="font-mono text-emerald-500 dark:text-emerald-300">
                  → &#123;&apos;A&apos;: 0.0, &apos;B&apos;: 2.0, &apos;C&apos;: 5.0&#125;
                </span>
                <Link href="/examples" className="font-medium text-accent-bright hover:underline">
                  More verified examples →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section (6 Requested Pillars) */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-purple">
              Core Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Engineered for research &amp; production Python
            </h2>
          </div>
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright hover:text-accent-cyan"
          >
            All 10 feature modules <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HOME_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                href={feat.href}
                className="surface-card group flex flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-purple/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${feat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <StatusBadge status={feat.status} />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-fg transition-colors group-hover:text-accent-cyan">
                  {feat.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-accent-purple/90">{feat.module}</p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {feat.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {feat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-subtle px-2 py-0.5 text-[11px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Clear distinction: Planned / Pre-Alpha Boundaries */}
        <div className="mt-6 grid gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3">
            <StatusBadge status="Planned" />
            <h3 className="mt-2 text-sm font-semibold text-fg">
              Planned / Out of Core Scope
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-muted md:col-span-9">
            <span className="rounded-lg border border-amber-500/30 bg-bg/70 px-3 py-1.5">
              1.0.0 stable API freeze
            </span>
            <span className="rounded-lg border border-amber-500/30 bg-bg/70 px-3 py-1.5">
              Non-symmetric eigensolver (via optional NumPy/SciPy)
            </span>
            <span className="rounded-lg border border-amber-500/30 bg-bg/70 px-3 py-1.5">
              Composite prime-power Paley graphs
            </span>
            <span className="rounded-lg border border-amber-500/30 bg-bg/70 px-3 py-1.5">
              Public GitHub source release
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Graph & Algorithm Explorer */}
      <section id="explorer" className="section-glow-cyan scroll-mt-16 border-y border-border/80 bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-cyan">
                Interactive Workbench
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                Explore graphs, matrices &amp; algorithms live
              </h2>
            </div>
            <Link
              href="/algorithms"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright hover:text-accent-cyan"
            >
              Browse all 18 algorithms <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GraphWorkbench />
        </div>
      </section>

      {/* Verified Metrics Snapshot */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            value={String(projectConfig.verifiedMetrics.packageModules)}
            label="Python Package Modules"
            note="14 acyclic subpackages"
            accent="text-accent-bright"
          />
          <MetricCard
            value="0"
            label="Mandatory Runtime Deps"
            note="Python stdlib only"
            accent="text-accent-cyan"
          />
          <MetricCard
            value={projectConfig.verifiedMetrics.branchCoverage}
            label="Branch Coverage"
            note={`${projectConfig.verifiedMetrics.passingTests} passing tests (audit)`}
            accent="text-accent-purple"
          />
          <MetricCard
            value={projectConfig.matmulOptimization.speedupMedian}
            label="Matrix.__matmul__ Speedup"
            note={`n=80 median: ${projectConfig.matmulOptimization.beforeMedianMs}→${projectConfig.matmulOptimization.afterMedianMs} ms`}
            accent="text-emerald-400"
          />
        </div>
        <p className="mt-3 text-center text-[11px] text-muted">
          All figures taken directly from GraphAlgo&apos;s <code className="font-mono">README.md</code>, <code className="font-mono">DEVELOPMENT_STATUS.md</code>, and <code className="font-mono">docs/benchmarks.md</code> (Python {projectConfig.benchmarkEnvironment.python}, {projectConfig.benchmarkEnvironment.os}).
        </p>

        {/* Bottom CTA Card */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-accent-purple/30 bg-gradient-to-br from-blue-600/15 via-purple-600/12 to-cyan-500/15 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            Start exploring mathematical graph theory in Python
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted">
            Jump into the structured documentation, inspect verified API references, or run copy-ready examples.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs"
              className="btn-brand inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <BookOpen className="h-4 w-4" />
              Open Documentation
            </Link>
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg hover:border-accent-cyan/60"
            >
              Explore Examples
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/api-reference"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg hover:border-accent-purple/60"
            >
              API Reference
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  value,
  label,
  note,
  accent,
}: {
  value: string;
  label: string;
  note: string;
  accent: string;
}) {
  return (
    <div className="surface-card rounded-2xl p-6 text-center">
      <div className={`font-mono text-3xl font-bold ${accent}`}>{value}</div>
      <div className="mt-1.5 text-sm font-semibold text-fg">{label}</div>
      <div className="mt-1 text-xs text-muted">{note}</div>
    </div>
  );
}
