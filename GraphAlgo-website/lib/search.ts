import { algorithms } from "@/content/algorithms";
import { docPages } from "@/content/docs";
import { examples } from "@/content/examples";
import { features } from "@/content/features";
import { matrixEntries } from "@/content/matrices";
import { roadmapPhases } from "@/content/roadmap";
import type { SearchResultItem } from "./types";

let cachedIndex: SearchResultItem[] | null = null;

export function getSearchIndex(): SearchResultItem[] {
  if (cachedIndex) return cachedIndex;

  const docItems: SearchResultItem[] = docPages.map((doc) => ({
    id: `doc-${doc.slug}`,
    title: doc.title,
    category: "Documentation",
    description: doc.summary,
    href: `/docs/${doc.slug}`,
    keywords: [doc.category, doc.moduleRef ?? "", ...doc.sections.map((s) => s.heading)],
  }));

  const algItems: SearchResultItem[] = algorithms.map((alg) => ({
    id: `alg-${alg.slug}`,
    title: alg.name,
    category: "Algorithms",
    description: alg.shortDescription,
    href: `/algorithms/${alg.slug}`,
    keywords: [alg.category, alg.symbolName, alg.modulePath, alg.timeComplexity, alg.exactness],
  }));

  const matItems: SearchResultItem[] = matrixEntries.map((m) => ({
    id: `mat-${m.id}`,
    title: `${m.name} (${m.symbol})`,
    category: "Matrices",
    description: m.definition,
    href: `/matrices#${m.id}`,
    keywords: [m.symbolName, m.modulePath, m.arithmetic, ...m.applications],
  }));

  const exItems: SearchResultItem[] = examples.map((ex) => ({
    id: `ex-${ex.id}`,
    title: ex.title,
    category: "Examples",
    description: ex.description,
    href: `/examples#${ex.id}`,
    keywords: [ex.category, ex.verifiedSource],
  }));

  const featItems: SearchResultItem[] = features.map((f) => ({
    id: `feat-${f.id}`,
    title: f.title,
    category: "Features",
    description: f.shortDescription,
    href: `/features#${f.id}`,
    keywords: [f.modulePath, f.status, ...f.highlights],
  }));

  const roadItems: SearchResultItem[] = roadmapPhases.map((r) => ({
    id: `road-${r.phase}`,
    title: `Phase ${r.phase}: ${r.title}`,
    category: "Roadmap",
    description: r.summary,
    href: `/roadmap#phase-${r.phase}`,
    keywords: [r.status, ...r.deliverables],
  }));

  cachedIndex = [...docItems, ...algItems, ...matItems, ...exItems, ...featItems, ...roadItems];
  return cachedIndex;
}

export function searchSite(query: string, limit = 16): SearchResultItem[] {
  const index = getSearchIndex();
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return [
      ...index.filter((i) => i.category === "Documentation").slice(0, 3),
      ...index.filter((i) => i.category === "Algorithms").slice(0, 4),
      ...index.filter((i) => i.category === "Matrices").slice(0, 3),
      ...index.filter((i) => i.category === "Examples").slice(0, 2),
    ];
  }

  const terms = trimmed.split(/\s+/).filter(Boolean);
  const scored: { item: SearchResultItem; score: number }[] = [];

  for (const item of index) {
    const titleLower = item.title.toLowerCase();
    const descLower = item.description.toLowerCase();
    const catLower = item.category.toLowerCase();
    const kwLower = item.keywords.join(" ").toLowerCase();
    const haystack = `${titleLower} ${descLower} ${catLower} ${kwLower}`;

    let matchedAll = true;
    let score = 0;

    for (const term of terms) {
      if (!haystack.includes(term)) {
        matchedAll = false;
        break;
      }
      if (titleLower === term) score += 100;
      else if (titleLower.startsWith(term)) score += 60;
      else if (titleLower.includes(term)) score += 40;
      if (catLower.includes(term)) score += 12;
      if (kwLower.includes(term)) score += 18;
      if (descLower.includes(term)) score += 8;
    }

    if (matchedAll) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((s) => s.item);
}
