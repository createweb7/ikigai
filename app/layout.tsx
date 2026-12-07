import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Newsreader } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

// Archivo: all sans text. The wdth axis gives the expanded display headlines
// (font-stretch 125%) and the condensed date numerals (75%) from one file.
// Self-hosted, trimmed to the weights and widths in use: see app/fonts/README.md.
const archivo = localFont({
  src: "./fonts/archivo-latin-var.woff2",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

// Newsreader: serif body, lead and the italic founder quote.
// Named in the design deck (docs/IKIGAI_Design_A_deck.pdf, p.2).
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "400",
  style: ["normal"],
  variable: "--font-newsreader",
  display: "swap",
});
// Italic is only used for the founder quote, far down the page: not preloaded.
const newsreaderItalic = Newsreader({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-newsreader-italic",
  display: "swap",
  preload: false,
});

// Read once at build time (reading env during render makes the /studio shell dynamic).
const ON_VERCEL = Boolean(process.env.VERCEL);

const description =
  "Experiential learning through theatre, games, outbound training and camps in Chennai. Programmes for schools, colleges, corporates and individuals, plus weekend camps at Aare Base Camp.";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#13281f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} ${newsreader.variable} ${newsreaderItalic.variable}`}>
      <body>
        {children}
        {/* Only on Vercel: elsewhere the script URL does not exist. */}
        {ON_VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
