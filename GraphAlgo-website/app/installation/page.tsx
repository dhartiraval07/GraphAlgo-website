import { ExternalLink, Terminal } from "lucide-react";
import type { Metadata } from "next";
import { projectConfig } from "@/config/project";
import { CodeBlock } from "@/components/ui/CodeBlock";

export const metadata: Metadata = {
  title: "Installation",
  description:
    "Install GraphAlgo from PyPI, verify Python 3.11+ requirements, set up virtual environments on Windows/Linux/macOS, and use optional extras or notebooks.",
};

export default function InstallationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-bright">
          Setup Guide
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Installing GraphAlgo
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Core GraphAlgo requires Python <span className="font-mono text-fg">{projectConfig.pythonRequires}</span> and has zero mandatory runtime dependencies. Tested classifiers cover Python {projectConfig.testedPythonVersions.join(", ")}.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={projectConfig.pypiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-bright"
          >
            <Terminal className="h-4 w-4" />
            View graphalgo on PyPI
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <span className="rounded-xl border border-border bg-subtle px-3.5 py-2.5 font-mono text-xs text-muted">
            Current metadata: {projectConfig.version} ({projectConfig.releaseStage})
          </span>
        </div>
      </div>

      <div className="mt-12 space-y-10">
        {/* PyPI */}
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-fg">1. Install from PyPI</h2>
          <p className="text-sm text-muted">Recommended for users who want the core stdlib-only library:</p>
          <CodeBlock code="pip install graphalgo" language="bash" filename="PyPI" />
          <p className="text-xs text-muted">
            If the release on PyPI is still a pre-release (<code className="font-mono">{projectConfig.version}</code>), pip may require <code className="font-mono">pip install --pre graphalgo</code>.
          </p>
        </section>

        {/* Optional Extras */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-fg">2. Optional Extras</h2>
          <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-subtle/80 text-xs font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="border-b border-border px-4 py-3">Extra</th>
                  <th className="border-b border-border px-4 py-3">Packages</th>
                  <th className="border-b border-border px-4 py-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {projectConfig.optionalExtras.map((extra) => (
                  <tr key={extra.name}>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-accent-bright">
                      {extra.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-fg">{extra.packages}</td>
                    <td className="px-4 py-3 text-xs text-muted">{extra.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`pip install "graphalgo[numerical]"  # NumPy / SciPy adapters
pip install "graphalgo[viz]"        # Matplotlib plotting adapters
pip install "graphalgo[property]"   # Hypothesis property-testing extra`}
            language="bash"
            filename="optional-extras.sh"
          />
          <p className="text-xs text-muted">
            Note: pure-Python layouts, standalone SVG export, ASCII matrix previews, and all I/O formats (JSON, GraphML, edge list, adjacency list, CSV, Matrix Market) work without installing any optional extra.
          </p>
        </section>

        {/* Virtual environments */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-fg">3. Virtual Environment Setup</h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-fg">Windows (PowerShell)</h3>
              <CodeBlock
                language="bash"
                filename="windows"
                code={`py -3.12 -m venv .venv
.venv\\Scripts\\Activate.ps1
python -m pip install graphalgo`}
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-fg">macOS</h3>
              <CodeBlock
                language="bash"
                filename="macos"
                code={`python3 -m venv .venv
source .venv/bin/activate
python -m pip install graphalgo`}
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-fg">Linux</h3>
              <CodeBlock
                language="bash"
                filename="linux"
                code={`python3 -m venv .venv
source .venv/bin/activate
python -m pip install graphalgo`}
              />
            </div>
          </div>
        </section>

        {/* Notebooks */}
        <section className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-fg">4. Google Colab</h2>
            <CodeBlock
              language="bash"
              filename="colab cell"
              code={`!pip install graphalgo`}
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-fg">5. Jupyter Notebook</h2>
            <CodeBlock
              language="python"
              filename="jupyter cell"
              code={`%pip install graphalgo`}
            />
          </div>
        </section>

        {/* Verify */}
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-fg">6. Verify Import</h2>
          <CodeBlock
            language="python"
            filename="verify_install.py"
            code={`import graphalgo
from graphalgo.core.undirected_graph import UndirectedGraph

print("GraphAlgo version:", graphalgo.__version__)
g = UndirectedGraph()
g.add_vertices_from(["A", "B"])
g.add_edge("A", "B")
print("Vertices:", g.vertex_count, "Edges:", g.edge_count)`}
          />
        </section>

        {/* Troubleshooting */}
        <section className="surface-card rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold text-fg">Troubleshooting</h2>
          <ul className="space-y-3 text-sm text-muted">
            <li>
              <strong className="text-fg">Python version error:</strong> Verify <code className="font-mono text-fg">python --version</code> prints <code className="font-mono text-fg">3.11</code> or newer.
            </li>
            <li>
              <strong className="text-fg">Pre-release not found:</strong> While GraphAlgo is in Pre-Alpha (<code className="font-mono text-fg">{projectConfig.version}</code>), pass <code className="font-mono text-fg">--pre</code> to pip if a stable release is not yet published.
            </li>
            <li>
              <strong className="text-fg">OptionalDependencyError on plotting:</strong> Matplotlib plotting helpers require <code className="font-mono text-fg">pip install &quot;graphalgo[viz]&quot;</code>. Pure-Python <code className="font-mono text-fg">export_graph_svg()</code> needs no extra packages.
            </li>
            <li>
              <strong className="text-fg">Installing from local source:</strong> Run <code className="font-mono text-fg">{projectConfig.sourceInstallCommand}</code> (or <code className="font-mono text-fg">{projectConfig.editableDevCommand}</code> for development tooling).
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
