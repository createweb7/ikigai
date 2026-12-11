import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

// Fraunces: headlines and italic accents. Self-hosted, trimmed to the one weight the site uses
// (420) with the optical-size axis kept for the display cut: about half the size of the Google
// files. Rebuild steps: app/fonts/README.md.
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-opsz.woff2", weight: "420", style: "normal" },
    { path: "./fonts/fraunces-italic-latin-opsz.woff2", weight: "420", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

// Hanken Grotesk: body text, navigation, labels and buttons.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

// Read once at build time (reading env during render makes the /studio shell dynamic).
const ON_VERCEL = Boolean(process.env.VERCEL);

const description =
  "IKIGAI Training Academy, Chennai: experiential learning and life skills through theatre, games, outbound camps and practical training, for schools, colleges, corporates and business groups.";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#183b43",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${hanken.variable}`}>
      <body>
        {children}
        {/* Only on Vercel: elsewhere the script URL does not exist. */}
        {ON_VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
