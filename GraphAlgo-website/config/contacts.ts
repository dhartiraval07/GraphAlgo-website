export interface ContactCategory {
  id: string;
  title: string;
  description: string;
  promptHint: string;
}

const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null;
const configuredLinkedIn = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || null;

export const contactsConfig = {
  maintainerName: "Dharti Raval",
  maintainerDisplayName: "Dharti",
  maintainerRole: "Creator & Maintainer of GraphAlgo",
  primaryInterests: [
    "Mathematics",
    "Graph theory",
    "Algorithms",
    "Artificial intelligence",
    "Computational mathematics",
    "Software engineering",
  ],
  /**
   * Leave null until an email address is ready to be published.
   * Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local or Vercel environment variables,
   * or edit this value directly.
   */
  email: configuredEmail as string | null,
  /**
   * Leave null until a LinkedIn profile URL is provided.
   * Set NEXT_PUBLIC_LINKEDIN_URL in .env.local or Vercel environment variables.
   */
  linkedInUrl: configuredLinkedIn as string | null,
  /** Official PyPI package URL (verified). */
  pypiUrl: "https://pypi.org/project/graphalgo/",
  /** GitHub repository is currently private; do not publish a public link here. */
  githubStatus: "Private repository",
  githubUrl: null as string | null,
  /** Optional future contact backend endpoint (none configured yet). */
  formBackendEndpoint: null as string | null,
  categories: [
    {
      id: "general",
      title: "General Inquiries",
      description: "Questions about GraphAlgo, its goals, installation, or usage in study and projects.",
      promptHint: "Describe your question and Python environment if relevant.",
    },
    {
      id: "bug",
      title: "Bug Reports",
      description: "Unexpected behavior, exceptions, edge cases, or round-trip discrepancies.",
      promptHint: "Include minimal reproduction code, GraphAlgo version, Python version, and expected vs. actual output.",
    },
    {
      id: "feature",
      title: "Feature Requests",
      description: "Suggestions for algorithms, graph matrices, representations, or file formats.",
      promptHint: "Outline the mathematical definition, expected graph types, and use case.",
    },
    {
      id: "math",
      title: "Mathematical Corrections",
      description: "Discrepancies in definitions, loop/multiedge conventions, proofs, or exactness labels.",
      promptHint: "Reference the specific function, theorem, or convention and provide a counterexample or citation.",
    },
    {
      id: "research",
      title: "Research Collaboration",
      description: "Academic collaboration, computational graph-theory experiments, or educational use.",
      promptHint: "Share a brief overview of your research topic and how GraphAlgo relates to it.",
    },
  ] as ContactCategory[],
};
