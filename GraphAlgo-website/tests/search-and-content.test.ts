import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { contactsConfig } from "../config/contacts";
import { projectConfig } from "../config/project";
import { algorithms } from "../content/algorithms";
import { docPages } from "../content/docs";
import { examples } from "../content/examples";
import { features } from "../content/features";
import { matrixEntries } from "../content/matrices";
import { roadmapPhases } from "../content/roadmap";
import { getSearchIndex, searchSite } from "../lib/search";

describe("Content integrity, privacy, static export, and search", () => {
  it("enforces unique slugs/IDs across all content collections", () => {
    const checkUnique = (values: string[], label: string) => {
      assert.equal(new Set(values).size, values.length, `Duplicate ${label}`);
    };
    checkUnique(docPages.map((d) => d.slug), "doc slugs");
    checkUnique(algorithms.map((a) => a.slug), "algorithm slugs");
    checkUnique(matrixEntries.map((m) => m.id), "matrix IDs");
    checkUnique(examples.map((e) => e.id), "example IDs");
    checkUnique(features.map((f) => f.id), "feature IDs");
    checkUnique(roadmapPhases.map((r) => String(r.phase)), "roadmap phases");
  });

  it("keeps private repository hidden and does not publish fabricated contact info", () => {
    assert.equal(projectConfig.repositoryVisibility, "private");
    assert.equal(projectConfig.githubUrl, null);
    assert.equal(contactsConfig.githubUrl, null);
    assert.equal(projectConfig.pypiUrl, "https://pypi.org/project/graphalgo/");
  });

  it("remains fully compatible with Next.js static export for GitHub Pages", () => {
    const nextConfig = fs.readFileSync(path.join(process.cwd(), "next.config.ts"), "utf8");
    assert.match(nextConfig, /output:\s*"export"/);
    assert.match(nextConfig, /trailingSlash:\s*true/);

    const sitemap = fs.readFileSync(path.join(process.cwd(), "app/sitemap.ts"), "utf8");
    assert.match(sitemap, /export const dynamic = "force-static"/);

    const robots = fs.readFileSync(path.join(process.cwd(), "app/robots.ts"), "utf8");
    assert.match(robots, /export const dynamic = "force-static"/);

    const examplesPage = fs.readFileSync(path.join(process.cwd(), "app/examples/page.tsx"), "utf8");
    assert.doesNotMatch(examplesPage, /await searchParams/);

    const contactPage = fs.readFileSync(path.join(process.cwd(), "app/contact/page.tsx"), "utf8");
    assert.doesNotMatch(contactPage, /await searchParams/);

    assert.equal(fs.existsSync(path.join(process.cwd(), "public/.nojekyll")), true);
  });

  it("returns relevant cross-section results from site-wide search", () => {
    const index = getSearchIndex();
    assert.ok(index.length >= 45);

    const dijkstraResults = searchSite("dijkstra");
    assert.ok(dijkstraResults.some((r) => r.href === "/algorithms/dijkstra"));

    const laplacianResults = searchSite("laplacian");
    assert.ok(laplacianResults.some((r) => r.category === "Matrices"));

    const apiResults = searchSite("api reference");
    assert.ok(apiResults.some((r) => r.href === "/docs/api-reference"));

    const versionResults = searchSite("version");
    assert.ok(versionResults.some((r) => r.href === "/docs/version-info"));
  });

  it("ensures every feature doc link points to an existing route", () => {
    const docRoutes = new Set(docPages.map((d) => `/docs/${d.slug}`));
    const staticRoutes = new Set([
      "/algorithms",
      "/matrices",
      "/roadmap",
      "/examples",
      "/examples?category=Graph+generation",
    ]);
    for (const f of features) {
      assert.ok(
        docRoutes.has(f.docHref) || staticRoutes.has(f.docHref),
        `Invalid feature docHref: ${f.docHref}`
      );
    }
  });
});
