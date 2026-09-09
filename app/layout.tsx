import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { email, links, site, social } from "@/lib/site";
import { CalendlyPopup } from "@/components/ui/CalendlyPopup";
import { MotionProvider } from "@/components/ui/MotionProvider";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-outfit",
  // Metric-compatible fallback keeps the pre-swap paint the same size (no CLS).
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // "./" resolves to the current route, so every page gets its own canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "./",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

/* Organization schema so search engines can connect the site, logo, and profiles. */
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logoPng}`,
  email,
  description: site.description,
  sameAs: social.map((s) => s.href),
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email, url: `${site.url}${links.contact}` }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable}>
      <head>
        {/* Avatars in the hero card load from Unsplash; warm the connection early. */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <CalendlyPopup />
      </body>
    </html>
  );
}
