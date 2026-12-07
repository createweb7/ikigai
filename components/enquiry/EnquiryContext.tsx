"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { EnquiryPrefill } from "@/content/types";

export const ENQUIRY_ID = "enquire";

type EnquiryContextValue = {
  prefill: EnquiryPrefill;
  /** Bumps on every request, so the form re-applies the same prefill twice in a row. */
  version: number;
  openEnquiry: (prefill?: EnquiryPrefill) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<EnquiryPrefill>({});
  const [version, setVersion] = useState(0);

  const openEnquiry = useCallback((next: EnquiryPrefill = {}) => {
    setPrefill(next);
    setVersion((v) => v + 1);
    const form = document.getElementById(ENQUIRY_ID);
    if (!form) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${ENQUIRY_ID}`);
    // Move focus to the first field without jumping the scroll position.
    window.setTimeout(() => {
      document.getElementById("enquiry-name")?.focus({ preventScroll: true });
    }, reduce ? 0 : 500);
  }, []);

  const value = useMemo(() => ({ prefill, version, openEnquiry }), [prefill, version, openEnquiry]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}
