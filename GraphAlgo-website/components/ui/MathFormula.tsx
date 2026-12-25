import katex from "katex";
import { cn } from "@/lib/utils";

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export function MathFormula({ latex, display = false, className }: MathFormulaProps) {
  const html = katex.renderToString(latex, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
    trust: false,
  });

  if (display) {
    return (
      <div
        className={cn(
          "my-4 overflow-x-auto rounded-lg border border-border bg-subtle/70 px-4 py-3 text-fg",
          className
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span className={cn("inline", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
