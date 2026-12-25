import {
  Activity,
  ArrowRight,
  Combine,
  Database,
  Eye,
  GitBranch,
  Grid3X3,
  Layers,
  ShieldCheck,
  Sigma,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { projectConfig } from "@/config/project";
import { features } from "@/content/features";
import type { FeatureItem } from "@/lib/types";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Verified capabilities of GraphAlgo across data structures, representations, algorithms, matrices, properties, operations, generators, algebraic graph theory, visualization, and verification.",
};

const ICON_MAP: Record<FeatureItem["icon"], React.ElementType> = {
  database: Database,
  layers: Layers,
  "git-branch": GitBranch,
  "grid-3x3": Grid3X3,
  sigma: Sigma,
  combine: Combine,
  sparkles: Sparkles,
  activity: Activity,
  eye: Eye,
  "shield-check": ShieldCheck,
};

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          Feature Matrix · {projectConfig.version}
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Verified Library Capabilities
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Every feature listed below maps directly to GraphAlgo&apos;s implemented Python modules. Pre-alpha scope limits and optional-dependency boundaries are documented honestly alongside each area.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {features.map((feat) => {
          const Icon = ICON_MAP[feat.icon];
          return (
            <article key={feat.id} id={feat.id} className="surface-card scroll-mt-24 flex flex-col rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-bright">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-fg">{feat.title}</h2>
                    <p className="font-mono text-[11px] text-muted">{feat.modulePath}</p>
                  </div>
                </div>
                <StatusBadge status={feat.status} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{feat.shortDescription}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-muted">
                {feat.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                <span className="text-xs text-muted">{feat.statusNote}</span>
                <Link
                  href={feat.docHref}
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent-bright hover:underline whitespace-nowrap"
                >
                  Open docs <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Known Pre-Alpha Limitations */}
      <section className="mt-16 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6">
        <h2 className="text-lg font-semibold text-fg">
          Known Limitations &amp; Planned Refinements ({projectConfig.version})
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {projectConfig.knownLimitations.map((lim) => (
            <li key={lim} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{lim}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
