import { ExternalLink, Lock } from "lucide-react";
import Link from "next/link";
import { projectConfig } from "@/config/project";
import { siteConfig } from "@/config/site";
import { GraphAlgoLogo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <GraphAlgoLogo />
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              GraphAlgo — Python Graph Theory Library. Independently implemented using only the Python standard library.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-subtle px-2.5 py-1 text-muted">
                <Lock className="h-3 w-3" />
                GitHub repository currently private.
              </span>
              <a
                href={projectConfig.pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-2.5 py-1 font-medium text-accent-cyan hover:bg-accent-cyan/20 transition-colors"
              >
                PyPI: {projectConfig.packageName}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {siteConfig.footerSections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-fg">
                  {section.title}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent-bright"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-muted transition-colors hover:text-accent-bright"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {projectConfig.copyrightYear} {projectConfig.copyrightHolder} · {projectConfig.license} · Package version{" "}
            <span className="font-mono text-fg">{projectConfig.version}</span>
          </p>
          <p>Python {projectConfig.pythonRequires} · Zero mandatory runtime dependencies</p>
        </div>
      </div>
    </footer>
  );
}
