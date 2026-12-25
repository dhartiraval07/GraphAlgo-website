import "katex/dist/katex.min.css";
import type { Metadata, Viewport } from "next";
import { projectConfig } from "@/config/project";
import { absoluteUrl, siteConfig, withBasePath } from "@/config/site";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import "./globals.css";

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('graphalgo-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050811" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

const ogImagePath = withBasePath("/images/og-preview.svg");

export const metadata: Metadata = {
  ...(siteConfig.siteUrl ? { metadataBase: new URL(siteConfig.siteUrl) } : {}),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "GraphAlgo",
    "Python graph theory",
    "graph algorithms",
    "graph matrices",
    "computational graph analysis",
    "discrete mathematics",
    "Laplacian matrix",
    "algebraic graph theory",
  ],
  authors: [{ name: projectConfig.copyrightHolder }],
  creator: projectConfig.copyrightHolder,
  ...(absoluteUrl("/") ? { alternates: { canonical: absoluteUrl("/") } } : {}),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    siteName: siteConfig.name,
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: "GraphAlgo — Advanced Graph Theory Library for Python",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImagePath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: projectConfig.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform (Python >=3.11)",
    softwareVersion: projectConfig.version,
    description: projectConfig.description,
    license: "https://opensource.org/licenses/MIT",
    downloadUrl: projectConfig.pypiUrl,
    author: {
      "@type": "Person",
      name: projectConfig.copyrightHolder,
    },
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
