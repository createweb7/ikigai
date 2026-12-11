"use client";

import type { MouseEvent, ReactNode } from "react";
import { ENQUIRY_ID, useEnquiry } from "@/components/enquiry/EnquiryContext";
import type { EnquiryPrefill } from "@/content/types";
import { ArrowRight, buttonStyles, type ButtonVariant } from "./primitives";

type Props = {
  prefill?: EnquiryPrefill;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
};

/**
 * Every "Enquire" action. A real link to the page's enquiry form (#enquire), so it works
 * without JavaScript; with JS it also pre-selects the programme, location and audience.
 * There is no booking and no payment anywhere: every button leads here.
 */
export function EnquireLink({ prefill, variant = "primary", arrow = false, className = "", children, ...rest }: Props) {
  const { openEnquiry } = useEnquiry();
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openEnquiry(prefill);
  }
  return (
    <a href={`#${ENQUIRY_ID}`} onClick={onClick} className={`${buttonStyles[variant]} ${className}`} {...rest}>
      {children}
      {arrow ? <ArrowRight /> : null}
    </a>
  );
}
