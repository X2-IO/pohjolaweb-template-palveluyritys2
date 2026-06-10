"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/lib/i18n/useLang";
import { Container, SectionHeading } from "@/components/ui";

function FaqRow({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className="border-b border-border">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 py-6 text-left"
        >
          <span className="text-lg font-medium text-fg">{question}</span>
          <Plus
            aria-hidden="true"
            className={`size-5 shrink-0 text-accent transition-transform duration-300 motion-reduce:transition-none ${
              open ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      {/* grid 0fr→1fr gives a smooth, height-agnostic reveal. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 text-pretty text-muted">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  const { t } = useLang();

  return (
    <section id="faq" className="py-24">
      <Container>
        <SectionHeading header={site.faq.header} />
        <div className="mx-auto mt-12 max-w-3xl">
          {site.faq.items.map((item, i) => (
            <FaqRow
              key={i}
              question={t(item.question)}
              answer={t(item.answer)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
