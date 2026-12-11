import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { site } from "@/content/site";

/**
 * Full metadata for one page. Next merges `openGraph` shallowly, so each page sets the
 * whole object (title, description, url) rather than only the fields that differ.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** A page-specific share image (a real photo); defaults to app/opengraph-image.jpg */
  image?: { src: StaticImageData; alt: string };
  /** Use the title as given, without the " | IKIGAI Training Academy" suffix */
  absoluteTitle?: boolean;
}): Metadata {
  const images = image ? [{ url: image.src.src, width: image.src.width, height: image.src.height, alt: image.alt }] : undefined;
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, url: path, title: shareTitle, description, ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title: shareTitle, description, ...(images ? { images } : {}) },
  };
}
