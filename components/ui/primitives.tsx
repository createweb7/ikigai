import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/types";

/* ---------- Buttons ---------- */

const buttonBase =
  "inline-flex items-center justify-center gap-2.5 rounded-pill px-6 py-3.5 font-sans text-small font-semibold transition-colors";

export const buttonStyles = {
  /** Deep teal on light backgrounds: the main action */
  primary: `${buttonBase} bg-teal text-white hover:bg-teal-soft`,
  /** Outline on light backgrounds */
  secondary: `${buttonBase} text-teal ring-1 ring-inset ring-teal/35 hover:bg-white hover:ring-teal`,
  /** Cream on dark teal */
  light: `${buttonBase} bg-cream text-teal hover:bg-sand`,
  /** Outline on dark teal */
  ghostLight: `${buttonBase} text-white ring-1 ring-inset ring-white/45 hover:bg-white/10 hover:ring-white`,
  /** Text link with an arrow */
  link: "group inline-flex items-center gap-2 font-sans text-small font-semibold text-teal underline decoration-teal/25 decoration-1 underline-offset-[6px] hover:decoration-teal",
  linkLight:
    "group inline-flex items-center gap-2 font-sans text-small font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-[6px] hover:decoration-white",
  plain: "",
} as const;

export type ButtonVariant = keyof typeof buttonStyles;

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 transition-transform group-hover:translate-x-0.5 ${className}`}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  arrow = false,
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonStyles[variant]} ${className}`}>
      {children}
      {arrow ? <ArrowRight /> : null}
    </Link>
  );
}

/* ---------- Type ---------- */

/** Small sentence-case label above a heading, with a sand dot (no uppercase labels). */
export function Eyebrow({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 font-sans text-small font-medium ${tone === "light" ? "text-on-teal" : "text-muted"} ${className}`}>
      <span aria-hidden className="size-2 rounded-full bg-sand" />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  heading,
  intro,
  tone = "dark",
  as: Tag = "h2",
  size = "l",
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: ReactNode;
  heading: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  size?: "xl" | "l" | "m";
  className?: string;
  children?: ReactNode;
}) {
  const sizes = { xl: "text-display-xl", l: "text-display-l", m: "text-display-m" };
  return (
    <div className={className}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={`font-display ${sizes[size]} ${eyebrow ? "mt-5" : ""} ${tone === "light" ? "text-white" : "text-teal"}`}>
        {heading}
      </Tag>
      {intro ? (
        <p className={`mt-6 max-w-[38rem] text-lead ${tone === "light" ? "text-on-teal" : "text-muted"}`}>{intro}</p>
      ) : null}
      {children}
    </div>
  );
}

/** Italic accent inside a headline: "Grow beyond <Accent>your limits</Accent>". */
export function Accent({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return <em className={`font-display italic ${tone === "light" ? "text-sand" : "text-teal-soft"}`}>{children}</em>;
}

/* ---------- Visuals ---------- */

/** Three overlapping circles from the logo: IKIGAI's signature motif. `size` is each circle's diameter in rem. */
export function CircleMotif({ className = "", size = 3.75, tone = "light" }: { className?: string; size?: number; tone?: "light" | "dark" }) {
  // Multiply blending only works on light backgrounds; on teal it turns the circles muddy.
  const blend = tone === "light" ? "mix-blend-multiply" : "";
  const circle = { width: `${size}rem`, height: `${size}rem` };
  const overlap = { ...circle, marginLeft: `-${(size * 0.28).toFixed(3)}rem` };
  return (
    <div aria-hidden className={`flex ${className}`}>
      <span style={circle} className={`shrink-0 rounded-full bg-sun/90 ${blend}`} />
      <span style={overlap} className={`shrink-0 rounded-full ${tone === "light" ? "bg-blush/85" : "bg-blush/80"} ${blend}`} />
      <span style={overlap} className={`shrink-0 rounded-full ${tone === "light" ? "bg-clay/85" : "bg-clay/75"} ${blend}`} />
    </div>
  );
}

/**
 * A real photo, or (when there is none yet) a labelled placeholder tile, as the brief asks:
 * "Use labelled placeholders when a suitable original image is unavailable."
 */
export function PhotoTile({
  photo,
  needed,
  sizes,
  className = "",
  rounded = "rounded-photo",
  preload = false,
  quality = 60,
}: {
  photo?: Photo;
  needed?: string;
  sizes: string;
  className?: string;
  rounded?: string;
  preload?: boolean;
  quality?: number;
}) {
  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-mist ${rounded} ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          quality={quality}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
    );
  }
  return (
    <div className={`relative flex flex-col justify-between overflow-hidden bg-sand-soft p-6 ${rounded} ${className}`}>
      <CircleMotif />
      <p className="max-w-[16rem] font-sans text-small text-teal">
        <span className="font-semibold">Photo to come.</span> {needed ?? "An original IKIGAI photo will go here."}
      </p>
    </div>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" width="20" height="20" className={`shrink-0 ${className}`} fill="none">
      <circle cx="10" cy="10" r="9.25" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      <path d="m6 10.2 2.6 2.6L14 7.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
