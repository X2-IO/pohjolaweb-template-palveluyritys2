"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { Container, SectionHeading } from "@/components/ui";

export function Contact() {
  const { t } = useLang();
  const { contact } = site;
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // ───────────────────────────────────────────────────────────────────
    // BACKEND SLOT: wire this up to Formspree / Resend / your API route.
    // Example (Formspree):
    //   await fetch("https://formspree.io/f/XXXXXXX", {
    //     method: "POST",
    //     headers: { Accept: "application/json" },
    //     body: new FormData(e.currentTarget),
    //   });
    // For now this is a demo-only form and does not send anything.
    // ───────────────────────────────────────────────────────────────────
    setSent(true);
  };

  const fieldClass =
    "w-full rounded-xl border border-border bg-bg px-4 py-3 text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionHeading
          header={{
            eyebrow: contact.eyebrow,
            heading: contact.heading,
            subheading: contact.subheading,
          }}
          align="left"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Details */}
          <ul className="flex flex-col gap-6">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 text-fg transition-colors hover:text-accent"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 text-fg transition-colors hover:text-accent"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-4 text-fg">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              {t(contact.address)}
            </li>
          </ul>

          {/* Form (visual only — see BACKEND SLOT above) */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-muted">
                {t(contact.form.name)}
              </label>
              <input id="name" name="name" required className={fieldClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-muted">
                {t(contact.form.email)}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={fieldClass}
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm text-muted"
              >
                {t(contact.form.message)}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className={`${fieldClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              {t(contact.form.submit)}
            </button>

            <p
              role="status"
              className="text-center text-sm text-muted"
              aria-live="polite"
            >
              {sent ? `✓ ${t(contact.form.note)}` : t(contact.form.note)}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
