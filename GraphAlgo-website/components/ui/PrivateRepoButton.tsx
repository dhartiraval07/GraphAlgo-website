"use client";

import { BookOpen, ExternalLink, Lock, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projectConfig } from "@/config/project";
import { cn } from "@/lib/utils";

interface PrivateRepoButtonProps {
  className?: string;
  label?: string;
}

export function PrivateRepoButton({
  className,
  label = "GitHub (Private)",
}: PrivateRepoButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (projectConfig.githubUrl && projectConfig.repositoryVisibility !== "private") {
    return (
      <a
        href={projectConfig.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent-purple/60 hover:text-accent-purple",
          className
        )}
      >
        <span>GitHub</span>
        <ExternalLink className="h-4 w-4" />
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border border-border bg-surface/80 px-4 py-2.5 text-sm font-medium text-muted transition-all hover:border-accent-purple/50 hover:text-fg",
          className
        )}
      >
        <Lock className="h-4 w-4 text-accent-purple" />
        <span>{label}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-repo-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="surface-card w-full max-w-md rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/10 text-accent-purple">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="private-repo-title" className="text-base font-semibold text-fg">
                    Source Repository Is Private
                  </h2>
                  <p className="text-xs text-muted">GitHub access restricted during pre-alpha</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="rounded-lg p-1 text-muted hover:bg-subtle hover:text-fg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              The GraphAlgo Python library source repository is currently private while <span className="font-mono text-fg">{projectConfig.version}</span> is under active development. No public GitHub link is published yet.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              You can install the package from PyPI or explore the full technical documentation and verified examples here.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={projectConfig.pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium"
              >
                <span>View on PyPI</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/docs"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-subtle px-4 py-2 text-xs font-medium text-fg hover:border-accent-cyan/60"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Documentation</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
