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
}: {
  locale: Locale;
  path: PublicPath;
  title: string;
  description: string;
  ogTitle?: string;
}): Promise<Metadata> {
  const canonical = localizePath(path, locale);
  const socialTitle = ogTitle ?? title;
  // Home and project pages have their own opengraph-image file. A page that sets `openGraph` does not inherit the
  // root image, so every other page points at the site card explicitly.
  const ownImage = path === "/" || path.startsWith("/work/");
  const card = locale === "el" ? "/el/opengraph-image" : "/opengraph-image";
  const images = ownImage ? undefined : [{ url: card, width: 1200, height: 630, alt: "PADsolv — Three engineers. One agency." }];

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
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(images ? { images: [card] } : {}),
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
