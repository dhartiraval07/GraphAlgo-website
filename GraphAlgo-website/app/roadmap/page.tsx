import type { Metadata } from "next";
import { projectConfig } from "@/config/project";
import { changelogHighlights, roadmapPhases } from "@/content/roadmap";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Ten-phase development roadmap for GraphAlgo reflecting verified implementation, testing, documentation, and pre-alpha status without fabricated deadlines or percentages.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          Project Roadmap · {projectConfig.version}
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Development Phases &amp; Maturity
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Status labels below are derived directly from GraphAlgo&apos;s <code className="font-mono text-fg">DEVELOPMENT_STATUS.md</code> and package audit. No artificial completion percentages or speculative deadlines are listed.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <StatusBadge status="Planned" />
          <StatusBadge status="In Development" />
          <StatusBadge status="Implemented" />
          <StatusBadge status="Testing" />
          <StatusBadge status="Documented" />
          <StatusBadge status="Released" />
        </div>
      </div>

      <div className="mt-12 space-y-5">
        {roadmapPhases.map((phase) => (
          <article key={phase.phase} id={`phase-${phase.phase}`} className="surface-card scroll-mt-24 rounded-2xl p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
                  Phase {phase.phase}
                </span>
                <h2 className="mt-1 text-xl font-semibold text-fg">{phase.title}</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <StatusBadge status={phase.status} />
                {phase.secondaryStatuses?.map((s) => (
                  <StatusBadge key={s} status={s} />
                ))}
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">{phase.summary}</p>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-fg">
                  Verified Deliverables
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-muted">
                  {phase.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-fg">
                  Verification &amp; Planned for 1.0
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{phase.verificationNote}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-muted">
                  {phase.plannedForStable.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Changelog Highlights */}
      <section id="changelog" className="mt-16 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-fg">Changelog Summary</h2>
        <div className="mt-5 space-y-4">
          {changelogHighlights.map((release) => (
            <div key={release.version} className="surface-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-mono text-lg font-semibold text-fg">{release.version}</h3>
                <span className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  {release.tag}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {release.changes.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
