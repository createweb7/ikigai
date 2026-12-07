"use client";

import type { MouseEvent, ReactNode } from "react";
import { ENQUIRY_ID, useEnquiry } from "@/components/enquiry/EnquiryContext";
import type { EnquiryPrefill } from "@/content/types";

const variants = {
  ember:
    "inline-flex items-center justify-center rounded-pill bg-ember px-6 py-3 font-sans text-small font-semibold text-white transition-colors hover:bg-forest",
  white:
    "inline-flex items-center justify-center rounded-pill bg-white px-7 py-4 font-sans text-small font-semibold text-ink transition-colors hover:bg-butter",
  underline:
    "font-sans font-semibold text-ink underline decoration-ember decoration-2 underline-offset-[6px] hover:decoration-ink",
  plain: "",
} as const;

type Props = {
  prefill?: EnquiryPrefill;
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

/**
 * Every "Enquire" action on the page. It is a real link to #enquire (works
 * without JavaScript); with JS it also pre-selects the programme/location.
 */
export function EnquireLink({ prefill, variant = "ember", className = "", children, ...rest }: Props) {
  const { openEnquiry } = useEnquiry();
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openEnquiry(prefill);
  }
  return (
    <a href={`#${ENQUIRY_ID}`} onClick={onClick} className={`${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
