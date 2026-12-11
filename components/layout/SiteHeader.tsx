import { categories } from "@/content/categories";
import { programmesIn } from "@/content/programmes";
import { HeaderClient, type MenuCategory } from "./HeaderClient";

/** Builds the Programmes menu on the server (plain data, no photos) for the client header. */
export function SiteHeader() {
  const menu: MenuCategory[] = categories.map((c) => ({
    id: c.id,
    letter: c.letter,
    title: c.title,
    mode: c.mode,
    href: c.href,
    programmes: programmesIn(c.id).map((p) => ({ href: `/programmes/${p.slug}`, title: p.shortTitle })),
  }));
  return <HeaderClient menu={menu} />;
}
