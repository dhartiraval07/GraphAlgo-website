import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-28 text-center">
      <div className="rounded-full border border-border bg-subtle px-3 py-1 font-mono text-xs text-accent-bright">
        404 · Vertex Not Found
      </div>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-fg">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        The requested route does not exist in this documentation graph. Return home or explore the documentation index.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-bright"
        >
          Return Home
        </Link>
        <Link
          href="/docs"
          className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg hover:border-accent-bright/60"
        >
          Browse Documentation
        </Link>
      </div>
    </section>
  );
}
