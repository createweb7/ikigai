"use client";

import { withRupee } from "@/lib/rupee";

import { useId, useState } from "react";
import { faqCopy, faqTopics } from "@/content/faq";

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative mt-2 block size-4 shrink-0 text-ember-text">
      <span className="absolute left-0 top-[7px] h-0.5 w-4 bg-current" />
      <span className={`absolute left-[7px] top-0 h-4 w-0.5 bg-current transition-transform ${open ? "scale-y-0" : ""}`} />
    </span>
  );
}

export function Faq() {
  const baseId = useId();
  const [topicId, setTopicId] = useState(faqTopics[0].id);
  // First question open by default, as in the design.
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const topic = faqTopics.find((t) => t.id === topicId) ?? faqTopics[0];

  return (
    <section id="faq" aria-labelledby="faq-heading" className="pb-section pt-8">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="faq-heading" className="max-w-[9em] font-display text-display-l text-ink">
            {faqCopy.heading}
          </h2>
          <p className="mt-7 max-w-[17rem] text-body text-copy">{faqCopy.intro}</p>
          <div role="group" aria-label="FAQ topics" className="mt-7 flex flex-wrap gap-2.5 lg:max-w-[24rem]">
            {faqTopics.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={t.id === topicId}
                onClick={() => {
                  setTopicId(t.id);
                  setOpenIndex(0);
                }}
                className={`rounded-pill px-4 py-2 font-sans text-small font-medium transition-colors ${
                  t.id === topicId ? "bg-forest text-white" : "text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="sr-only">{topic.label}</h3>
          <ul className="border-t border-ink/80">
            {topic.items.map((item, i) => {
              const open = openIndex === i;
              const panelId = `${baseId}-${topic.id}-${i}`;
              return (
                <li key={item.q} className="border-b border-rule">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left font-sans text-title-s font-semibold text-ink hover:text-moss lg:text-[1.375rem] lg:leading-[1.3]"
                    >
                      {item.q}
                      <PlusMinus open={open} />
                    </button>
                  </h4>
                  <div id={panelId} hidden={!open} className="pb-8 pr-10">
                    <p className="max-w-[34rem] text-body text-copy">{withRupee(item.a)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
