import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { headers } from "next/headers";
import type { CSSProperties } from "react";
import { CursorFollower } from "@/components/CursorFollower";
import { ScrollReset } from "@/components/ScrollReset";
import { mainPhones, site } from "@/config/site";
import { SITE_URL } from "@/lib/routes";
import { isProductionIndexable } from "@/lib/indexing";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-600.woff2",
  variable: "--font-logo-mono",
  weight: "600",
  display: "swap",
});

const colorTokens = {
  "--g-dark": site.colors.dark,
  "--g-brand": site.colors.brand,
  "--g-brand-hover": site.colors.brandHover,
  "--g-mint": site.colors.mint,
  "--g-light": site.colors.light,
  "--g-tint": site.colors.tint,
  "--g-tint-footer": site.colors.tintFooter,
  "--g-tint-soft": site.colors.tintSoft,
  "--g-white": site.colors.white,
  "--g-heading": site.colors.heading,
  "--g-body": site.colors.body,
  "--g-meta": site.colors.meta,
  "--g-border": site.colors.border,
} as CSSProperties;

const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
  },
  authors: [{ name: site.name }],
  creator: site.name,
};

export const viewport: Viewport = { themeColor: site.colors.brand };

export async function generateMetadata(): Promise<Metadata> {
  const indexable = await isProductionIndexable();

  return {
    ...siteMetadata,
    robots: { index: indexable, follow: indexable },
  };
}

function organizationJsonLd(includeWebsite: boolean) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#org`,
        name: site.name,
        url: site.url,
        logo: new URL("/apple-icon.png", SITE_URL).href,
        image: new URL("/opengraph-image", SITE_URL).href,
        description: "Software agency in Athens building websites, eshops, apps, AI agents and AI workflows.",
        email: site.email,
        telephone: mainPhones[0]?.phone,
        contactPoint: mainPhones.map((entry) => ({
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: entry.phone,
          email: site.email,
          availableLanguage: ["en", "el"],
        })),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Athens",
          addressCountry: "GR",
        },
        areaServed: "Worldwide",
        sameAs: [site.google.profileUrl],
        knowsAbout: ["Web development", "Eshops", "App development", "AI agents", "AI workflows"],
        founder: site.founders.map((name) => ({ "@type": "Person", name })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "10:00",
            closes: "14:00",
          },
        ],
      },
      ...(includeWebsite
        ? [{ "@type": "WebSite", name: site.name, url: SITE_URL }]
        : []),
    ],
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const headerStore = await headers();
  const locale = headerStore.get("x-locale") === "el" ? "el" : "en";
  const pathname = headerStore.get("x-pathname") ?? "";
  const isHome = pathname === "/" || pathname === "/el";

  return (
    <html lang={locale} className={`${inter.variable} ${jetbrainsMono.variable} h-full`} style={colorTokens} data-scroll-behavior="smooth">
      <body className="min-h-full font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(isHome)) }}
        />
        {children}
        <ScrollReset />
        <CursorFollower />
      </body>
    </html>
  );
}
