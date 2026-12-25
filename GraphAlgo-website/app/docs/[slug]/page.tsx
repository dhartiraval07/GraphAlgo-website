import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { docPages, getDocBySlug } from "@/content/docs";
import { DocsArticle } from "@/components/documentation/DocsArticle";
import { DocsSidebar } from "@/components/documentation/DocsSidebar";

interface DocRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return docPages.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: DocRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return { title: "Documentation Not Found" };
  return {
    title: doc.title,
    description: doc.summary,
  };
}

export default async function DocDetailPage({ params }: DocRouteProps) {
  const { slug } = await params;
  const idx = docPages.findIndex((d) => d.slug === slug);
  if (idx === -1) notFound();

  const doc = docPages[idx];
  const prev = idx > 0 ? docPages[idx - 1] : undefined;
  const next = idx < docPages.length - 1 ? docPages[idx + 1] : undefined;

  return (
    <div className="mx-auto max-w-[90rem] px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-10 lg:flex-row">
        <DocsSidebar />
        <DocsArticle doc={doc} prev={prev} next={next} />
      </div>
    </div>
  );
}
