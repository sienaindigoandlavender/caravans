import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/700.css";
import "mapbox-gl/dist/mapbox-gl.css";
import "./globals.css";
import type { Metadata } from "next";
import Bar from "@/components/site/Bar";
import { Foot } from "@/components/site/Parts";
import { NAME, OPEN, OG, SITE, TAGLINE, TITLE } from "@/lib/site";
import { JsonLd, WEBSITE } from "@/lib/schema";
import PhotoGuard from "@/components/PhotoGuard";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: `%s, ${NAME}` },
  description: TAGLINE,
  authors: [{ name: "Jacqueline P. Ng", url: "https://www.slowmorocco.com/about#founder" }],
  publisher: "Slow Morocco",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: NAME, locale: "en_GB", title: NAME, description: TAGLINE, images: [OG] },
  twitter: { card: "summary_large_image" },
  robots: { index: OPEN, follow: OPEN },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><PhotoGuard /><JsonLd data={WEBSITE} /><Bar /><main>{children}</main><Foot /></body></html>;
}
