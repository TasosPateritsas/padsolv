import type { Metadata } from "next";
import { site } from "@/config/site";
import { dictionaries, type Locale } from "@/data/content";
import type { Project } from "@/data/projects";
import { localizePath, type PublicPath } from "@/lib/routes";

const HOME = {
  en: {
    title: "PADsolv — Software Agency in Athens | Websites, Apps & AI",
    description:
      "Three engineers in Athens building websites, eshops, apps, AI agents and AI workflows — and running the tech behind them as your in-house team.",
  },
  el: {
    title: "PADsolv — Κατασκευή ιστοσελίδων, εφαρμογών & AI | Αθήνα",
    description:
      "Κατασκευή ιστοσελίδων, eshop, εφαρμογών και AI agents στην Αθήνα. Τρεις μηχανικοί που χτίζουν και υποστηρίζουν το προϊόν σας σαν in-house ομάδα.",
  },
} as const;

// Alt text of the site share card, one per locale. `src/app/opengraph-image.tsx` and `src/app/el/opengraph-image.tsx`
// export the same strings as their `alt`, so the card and the page metadata can't drift apart.
export const siteCardAlt: Record<Locale, string> = {
  en: "PADsolv — Three engineers. One agency.",
  el: "PADsolv — Τρεις μηχανικοί. Ένα agency.",
};

// Alt text of a project's share card: `{Project} — {what we built} by PADsolv`. The card shows "Techne" in Latin
// letters in both locales, so the alt does too.
export function projectCardAlt(project: Project, locale: Locale) {
  const name = project.slug === "techne" ? "Techne" : project.name[locale];
  const built = project.meta?.share[locale];
  if (!built) return siteCardAlt[locale];
  return locale === "el" ? `${name} — ${built}, από τη ${site.name}` : `${name} — ${built} by ${site.name}`;
}

function titled(title: string): Metadata["title"] {
  if (title.startsWith("PADsolv —") || title.endsWith(" | PADsolv")) return { absolute: title };
  if (title.endsWith(" - PADsolv")) return title.slice(0, -" - PADsolv".length);
  return title;
}

export async function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogTitle,
  imageAlt,
}: {
  locale: Locale;
  path: PublicPath;
  title: string;
  description: string;
  ogTitle?: string;
  /** Alt text of the share image, when it should differ from the site card's. */
  imageAlt?: string;
}): Promise<Metadata> {
  const canonical = localizePath(path, locale);
  const socialTitle = ogTitle ?? title;
  // Home and project pages have their own opengraph-image / twitter-image files. A page that sets `openGraph` or
  // `twitter` does not inherit the root images, so every other page points at the site card of its locale.
  const ownImage = path === "/" || path.startsWith("/work/");
  const base = locale === "el" ? "/el" : "";
  const alt = imageAlt ?? siteCardAlt[locale];
  const openGraphImages = ownImage
    ? undefined
    : [{ url: `${base}/opengraph-image`, width: 1200, height: 630, alt, type: "image/png" }];
  const twitterImages = ownImage ? undefined : [{ url: `${base}/twitter-image`, alt }];

  return {
    title: titled(title),
    description,
    alternates: {
      canonical,
      languages: {
        en: localizePath(path, "en"),
        el: localizePath(path, "el"),
        "x-default": localizePath(path, "en"),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "el" ? "el_GR" : "en_US",
      alternateLocale: locale === "el" ? ["en_US"] : ["el_GR"],
      url: canonical,
      siteName: site.name,
      title: socialTitle,
      description,
      ...(openGraphImages ? { images: openGraphImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(twitterImages ? { images: twitterImages } : {}),
    },
  };
}

export function homeMetadata(locale: Locale) {
  return buildPageMetadata({ locale, path: "/", ...HOME[locale] });
}

export function servicesMetadata(locale: Locale) {
  const page = dictionaries[locale].servicesPage;
  return buildPageMetadata({
    locale,
    path: "/services",
    title: page.metaTitle,
    description: page.metaDescription,
  });
}

export function teamMetadata(locale: Locale) {
  const page = dictionaries[locale].teamPage;
  return buildPageMetadata({
    locale,
    path: "/team",
    title: page.metaTitle,
    description: page.metaDescription,
    ogTitle: page.ogTitle,
    imageAlt: page.imageAlt,
  });
}

export function workMetadata(locale: Locale) {
  const page = dictionaries[locale].workPage;
  return buildPageMetadata({
    locale,
    path: "/work",
    title: page.metaTitle,
    description: page.metaDescription,
  });
}

export function projectMetadata(locale: Locale, project: Project) {
  const meta = project.meta;
  return buildPageMetadata({
    locale,
    path: `/work/${project.slug}` as PublicPath,
    title: meta?.title[locale] ?? `${project.name[locale]} - PADsolv`,
    description: meta?.description?.[locale] ?? project.intro[locale],
  });
}

export function legalMetadata(locale: Locale, kind: "privacy" | "cookies") {
  const page = dictionaries[locale].legal[kind];
  return buildPageMetadata({
    locale,
    path: kind === "privacy" ? "/privacy" : "/cookies",
    title: `${page.title} - ${site.name}`,
    description: page.description,
  });
}

export function contactMetadata(locale: Locale) {
  const page = dictionaries[locale].contactPage;
  return buildPageMetadata({
    locale,
    path: "/contact",
    title: page.metaTitle,
    description: page.metaDescription,
  });
}
