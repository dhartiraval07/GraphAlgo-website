import type { ExactnessLabel, ImplementationStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ImplementationStatus, string> = {
  Implemented:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Documented:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  Testing:
    "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  "In Development":
    "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  Planned:
    "border-slate-400/40 bg-slate-500/10 text-slate-700 dark:text-slate-300",
  Released:
    "border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
};

const EXACTNESS_STYLES: Record<ExactnessLabel, string> = {
  exact: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "bounded-exact": "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300",
  approximate: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  heuristic: "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300",
};

export function StatusBadge({
  status,
  className,
}: {
  status: ImplementationStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap",
        STATUS_STYLES[status],
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}

export function ExactnessBadge({
  exactness,
  className,
}: {
  exactness: ExactnessLabel;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap",
        EXACTNESS_STYLES[exactness],
        className
      )}
    >
      {exactness}
    </span>
  );
}
