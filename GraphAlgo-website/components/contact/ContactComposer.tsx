"use client";

import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { contactsConfig } from "@/config/contacts";
import { buildMailtoUrl } from "@/lib/utils";

export function ContactComposer({ initialCategory = "general" }: { initialCategory?: string }) {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category");
  const resolvedInitial =
    paramCat && contactsConfig.categories.some((c) => c.id === paramCat)
      ? paramCat
      : contactsConfig.categories.some((c) => c.id === initialCategory)
        ? initialCategory
        : "general";

  const [categoryId, setCategoryId] = useState(resolvedInitial);

  useEffect(() => {
    if (paramCat && contactsConfig.categories.some((c) => c.id === paramCat)) {
      setCategoryId(paramCat);
    }
  }, [paramCat]);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const selectedCategory = useMemo(
    () => contactsConfig.categories.find((c) => c.id === categoryId) ?? contactsConfig.categories[0],
    [categoryId]
  );

  function validate(): string[] {
    const errs: string[] = [];
    if (!subject.trim() || subject.trim().length < 4) {
      errs.push("Please provide a subject of at least 4 characters.");
    }
    if (!message.trim() || message.trim().length < 15) {
      errs.push("Please include a message of at least 15 characters.");
    }
    return errs;
  }

  const formattedSubject = `[GraphAlgo · ${selectedCategory.title}] ${subject.trim()}`;
  const formattedBody = [
    name.trim() ? `From: ${name.trim()}` : null,
    `Category: ${selectedCategory.title}`,
    "",
    message.trim(),
  ]
    .filter((line) => line !== null)
    .join("\n");

  async function handleCopyDraft() {
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0) return;

    const draft = `Subject: ${formattedSubject}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(draft);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = draft;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleMailto(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (errs.length > 0 || !contactsConfig.email) return;
    window.location.href = buildMailtoUrl(contactsConfig.email, formattedSubject, formattedBody);
  }

  return (
    <form onSubmit={handleMailto} noValidate className="surface-card space-y-5 rounded-2xl p-6">
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
        <strong className="font-semibold">No backend form endpoint configured.</strong>{" "}
        {contactsConfig.email
          ? "Use the validated draft composer below to open your email client with a pre-filled message, or copy the formatted text."
          : "No public maintainer email address has been configured yet. You can compose and copy a structured inquiry draft now, and email submission will activate automatically once NEXT_PUBLIC_CONTACT_EMAIL (or config/contacts.ts) is set."}
      </div>

      <div>
        <label htmlFor="contact-category" className="block text-xs font-semibold uppercase tracking-wider text-fg">
          Inquiry Category
        </label>
        <select
          id="contact-category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-fg focus:border-accent-bright focus:outline-none"
        >
          {contactsConfig.categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.title}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted">{selectedCategory.promptHint}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-fg">
            Your Name (optional)
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-fg">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary of your inquiry"
            className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-fg">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={selectedCategory.promptHint}
          className="mt-1.5 w-full rounded-xl border border-border bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent-bright focus:outline-none"
        />
      </div>

      {errors.length > 0 && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <ul className="space-y-1">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {contactsConfig.email ? (
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-bright"
          >
            <Mail className="h-4 w-4" />
            Open Email Draft
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-border bg-subtle px-4 py-2.5 text-sm font-medium text-muted opacity-70"
            title="Configure NEXT_PUBLIC_CONTACT_EMAIL to enable mailto drafts."
          >
            <Mail className="h-4 w-4" />
            Email Not Configured
          </button>
        )}

        <button
          type="button"
          onClick={handleCopyDraft}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent-bright/60 hover:text-accent-bright"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
          {copied ? "Draft Copied" : "Copy Formatted Draft"}
        </button>
      </div>
    </form>
  );
}
