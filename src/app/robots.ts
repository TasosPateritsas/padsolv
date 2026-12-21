import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/routes";
import { isProductionIndexable } from "@/lib/indexing";

export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!(await isProductionIndexable())) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      // Rule: never add an AI bot (GPTBot, ClaudeBot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User,
      // PerplexityBot, ...) to a `disallow` rule. We want PADsolv to be known by AI models.
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
