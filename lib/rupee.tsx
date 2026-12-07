import { Fragment, type ReactNode } from "react";

/**
 * Renders "₹" in the system font. The rupee sign is not in the Latin subset of
 * Archivo or Newsreader, so showing it in those fonts downloads two extra font
 * files (~150 KB) for one character.
 */
export function withRupee(text: string): ReactNode {
  if (!text.includes("₹")) return text;
  return text.split("₹").map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? <span className="font-rupee">₹</span> : null}
      {part}
    </Fragment>
  ));
}
