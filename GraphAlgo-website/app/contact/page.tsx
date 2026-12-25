import { ExternalLink, Lock, Mail, User } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { contactsConfig } from "@/config/contacts";
import { projectConfig } from "@/config/project";
import { ContactComposer } from "@/components/contact/ContactComposer";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact GraphAlgo maintainer for general inquiries, bug reports, feature requests, mathematical corrections, and research collaboration.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-purple">
          Contact &amp; Inquiries
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-fg">
          Get in Touch
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Questions, mathematical corrections, bug reports, feature proposals, and research collaborations are welcome. Personal contact links remain configurable and are hidden until explicitly provided.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <aside className="space-y-5 lg:col-span-5">
          <div className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/10 text-accent-purple">
                <User className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-fg">{contactsConfig.maintainerName}</h2>
                <p className="text-xs text-muted">{contactsConfig.maintainerRole}</p>
              </div>
            </div>

            <dl className="space-y-3 border-t border-border pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">PyPI Package</dt>
                <dd>
                  <a
                    href={contactsConfig.pypiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent-cyan hover:underline"
                  >
                    {projectConfig.packageName}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">GitHub Repository</dt>
                <dd className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Lock className="h-3.5 w-3.5 text-accent-purple" />
                  {contactsConfig.githubStatus}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Email</dt>
                <dd className="text-xs">
                  {contactsConfig.email ? (
                    <a
                      href={`mailto:${contactsConfig.email}`}
                      className="inline-flex items-center gap-1 font-medium text-accent-bright hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {contactsConfig.email}
                    </a>
                  ) : (
                    <span className="text-muted">Not configured yet</span>
                  )}
                </dd>
              </div>
              {contactsConfig.linkedInUrl && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">LinkedIn</dt>
                  <dd>
                    <a
                      href={contactsConfig.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent-bright hover:underline"
                    >
                      View Profile
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-fg">Inquiry Categories</h2>
            <ul className="mt-3 space-y-3 text-xs">
              {contactsConfig.categories.map((cat) => (
                <li key={cat.id}>
                  <div className="font-semibold text-fg">{cat.title}</div>
                  <p className="mt-0.5 text-muted">{cat.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-7">
          <Suspense fallback={<div className="surface-card rounded-2xl p-8 text-sm text-muted">Loading form…</div>}>
            <ContactComposer />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
