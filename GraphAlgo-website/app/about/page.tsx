import { ExternalLink, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { contactsConfig } from "@/config/contacts";
import { projectConfig } from "@/config/project";

export const metadata: Metadata = {
  title: "About",
  description:
    "About GraphAlgo: project motivation, independent implementation philosophy, technical architecture, intended users, license, and maintainer information.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          About GraphAlgo
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Independent Computational Graph Theory in Python
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          GraphAlgo is an independently implemented Python library created for mathematical clarity, algorithmic transparency, and systematic verification across finite graphs, matrices, algebraic invariants, and combinatorial algorithms.
        </p>
      </div>

      {/* Motivation & Objectives */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-fg">Project Motivation</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            Many Python workflows rely on wrapping existing graph frameworks without exposing the underlying mathematical choices—how loops contribute to degree, whether absent edges differ from zero weights, or when exact arithmetic gives way to floating-point approximation. GraphAlgo was built to implement graph algorithms directly from first principles using only the Python standard library.
          </p>
        </section>

        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-fg">Project Objectives</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
              <span>Provide a cohesive, zero-dependency Python foundation for finite graph theory.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
              <span>Enforce explicit semantic contracts for types, edge keys, losses, and weights.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
              <span>Distinguish exact, bounded-exact, approximate, and heuristic algorithms clearly.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
              <span>Support both education and reproducible research without claiming superiority over other libraries.</span>
            </li>
          </ul>
        </section>
      </div>

      {/* Philosophy */}
      <section id="philosophy" className="mt-14 scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-fg">Development Philosophy</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          The goal of GraphAlgo is not simply to wrap existing graph libraries, but to implement graph algorithms independently with transparent mathematical conventions and verifiable tests.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projectConfig.philosophy.map((item) => (
            <div key={item.title} className="surface-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="mt-14 surface-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-fg">Technical Architecture</h2>
          <Link href="/docs/getting-started-structure" className="text-xs font-medium text-accent-bright hover:underline">
            Full architecture reference →
          </Link>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          GraphAlgo follows a strictly acyclic 11-layer package architecture: Layer 0 stdlib-only <code className="font-mono text-fg">utils</code> and <code className="font-mono text-fg">data_structures</code>; Layer 1 <code className="font-mono text-fg">core</code>; Layer 2 <code className="font-mono text-fg">matrices</code>; Layer 3 <code className="font-mono text-fg">representations</code>; Layer 4 <code className="font-mono text-fg">conversions</code>; Layer 5 <code className="font-mono text-fg">algorithms</code>; Layer 6 <code className="font-mono text-fg">properties</code>; Layer 7 <code className="font-mono text-fg">operations</code> and <code className="font-mono text-fg">generators</code>; Layer 8 <code className="font-mono text-fg">special_graphs</code>; Layer 9 <code className="font-mono text-fg">advanced</code>; and Layer 10 <code className="font-mono text-fg">visualization</code> and <code className="font-mono text-fg">io</code>.
        </p>
      </section>

      {/* Intended Users */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold tracking-tight text-fg">Intended Users</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectConfig.intendedUsers.map((u) => (
            <div key={u.title} className="surface-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-fg">{u.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{u.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Maintainer & License */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <section className="surface-card rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-fg">Project Maintainer</h2>
          <p className="mt-3 text-sm font-semibold text-fg">{contactsConfig.maintainerName}</p>
          <p className="text-xs text-muted">{contactsConfig.maintainerRole}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {contactsConfig.primaryInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] text-muted"
              >
                {interest}
              </span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <a
              href={projectConfig.pypiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-accent-bright hover:underline"
            >
              PyPI Package <ExternalLink className="h-3 w-3" />
            </a>
            <span className="inline-flex items-center gap-1 text-muted">
              <Lock className="h-3 w-3" /> GitHub repository currently private
            </span>
          </div>
        </section>

        <section id="license" className="surface-card scroll-mt-24 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-fg">License</h2>
          <p className="mt-3 text-sm text-fg">{projectConfig.license}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Copyright (c) {projectConfig.copyrightYear} {projectConfig.copyrightHolder}. Permission is granted free of charge under the terms of the MIT License to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software.
          </p>
        </section>
      </div>
    </div>
  );
}
