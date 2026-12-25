export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "";
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
const normalizedBasePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

export const siteConfig = {
  name: "GraphAlgo",
  title: "GraphAlgo — Advanced Graph Theory Library for Python",
  tagline: "Advanced Graph Theory Library for Python",
  description:
    "Independently implemented Python library for graph theory, graph algorithms, graph matrices, mathematical properties, transformations, and computational graph analysis.",
  siteUrl: rawSiteUrl,
  basePath: normalizedBasePath,
  navItems: [
    { label: "Home", href: "/" },
    { label: "Documentation", href: "/docs" },
    { label: "Features", href: "/features" },
    { label: "Examples", href: "/examples" },
    { label: "About", href: "/about" },
    { label: "PyPI", href: "https://pypi.org/project/graphalgo/", external: true },
  ] as NavItem[],
  footerSections: [
    {
      title: "Library",
      links: [
        { label: "Features", href: "/features" },
        { label: "Algorithms", href: "/algorithms" },
        { label: "Graph Matrices", href: "/matrices" },
        { label: "Roadmap", href: "/roadmap" },
      ],
    },
    {
      title: "Documentation",
      links: [
        { label: "Installation Guide", href: "/docs/installation" },
        { label: "Quick Start", href: "/docs/getting-started-quickstart" },
        { label: "API Reference", href: "/docs/api-reference" },
        { label: "Version Information", href: "/docs/version-info" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Interactive Explorer", href: "/#explorer" },
        { label: "Verified Examples", href: "/examples" },
        { label: "About GraphAlgo", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "PyPI Package", href: "https://pypi.org/project/graphalgo/", external: true },
        { label: "Installation Page", href: "/installation" },
        { label: "Changelog", href: "/roadmap#changelog" },
        { label: "MIT License", href: "/about#license" },
      ],
    },
  ] as FooterSection[],
};

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.basePath}${normalized}`;
}

export function absoluteUrl(path: string): string | undefined {
  if (!siteConfig.siteUrl) return undefined;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.siteUrl}${normalized}`;
}
