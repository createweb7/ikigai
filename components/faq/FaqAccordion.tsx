"use client";

import { useId, useState } from "react";
import type { FaqItem, FaqTopic } from "@/content/types";
import { withRupee } from "@/lib/rupee";

function PlusMinus({ open }: { open: boolean }) {
  return (
    <span aria-hidden className={`relative mt-1 grid size-8 shrink-0 place-items-center rounded-full transition-colors ${open ? "bg-teal text-white" : "bg-mist text-teal"}`}>
      <span className="absolute h-0.5 w-3 bg-current" />
      <span className={`absolute h-3 w-0.5 bg-current transition-transform ${open ? "scale-y-0" : ""}`} />
    </span>
  );
}

/** Accordion of questions. Real buttons with aria-expanded; first item open. */
export function FaqList({ items, headingLevel = 3 }: { items: FaqItem[]; headingLevel?: 3 | 4 }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const H = headingLevel === 3 ? "h3" : "h4";
  return (
    <ul className="border-t border-rule">
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `${baseId}-${i}`;
        return (
          <li key={item.q} className="border-b border-rule">
            <H>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left font-sans text-title-s font-semibold text-ink transition-colors hover:text-teal-soft"
              >
                {item.q}
                <PlusMinus open={open} />
              </button>
            </H>
            <div id={panelId} hidden={!open} className="pb-6 pr-12">
              <p className="max-w-[40rem] text-body text-muted">{withRupee(item.a)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Topic pills over one accordion (homepage FAQ). */
export function FaqTopics({ topics }: { topics: FaqTopic[] }) {
  const [topicId, setTopicId] = useState(topics[0].id);
  const topic = topics.find((t) => t.id === topicId) ?? topics[0];
  return (
    <div>
      <div role="group" aria-label="FAQ topics" className="mb-6 flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === topicId}
            onClick={() => setTopicId(t.id)}
            className={`rounded-pill px-4 py-2 font-sans text-small font-medium transition-colors ${
              t.id === topicId ? "bg-teal text-white" : "text-teal ring-1 ring-inset ring-teal/25 hover:ring-teal"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <h3 className="sr-only">{topic.label}</h3>
      <FaqList key={topic.id} items={topic.items} headingLevel={4} />
    </div>
  );
}
