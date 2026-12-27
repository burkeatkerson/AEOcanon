import type { Metadata } from "next";
import { absoluteUrl, ogImageUrl, OG_IMAGE_SIZE, siteConfig } from "@/lib/site";

/**
 * Central metadata builder. Every route derives its Next `Metadata` from
 * frontmatter through this helper so title/description/canonical/OG/Twitter are
 * consistent and the canonical URL is always set (and always absolute, recomputed
 * from NEXT_PUBLIC_SITE_URL at request time rather than baked at content build).
 */
const SUFFIX = ` — ${siteConfig.name}`;
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

/**
 * Meta descriptions over ~160 characters get cut off in results. Prefer whole
 * sentences that fit; otherwise end at a clause or word boundary with an ellipsis.
 * An explicit frontmatter `description` should be preferred over this.
 */
export function metaDescription(input: string, max = MAX_DESCRIPTION): string {
  const text = input.replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  let sentenceEnd = -1;
  for (const m of text.matchAll(/[.!?](?=\s|$)/g)) {
    if (m.index + 1 <= max) sentenceEnd = m.index + 1;
  }
  if (sentenceEnd >= 90) return text.slice(0, sentenceEnd);
  const cut = text.slice(0, max - 1);
  const clause = Math.max(
    cut.lastIndexOf(" — "),
    cut.lastIndexOf("; "),
    cut.lastIndexOf(", "),
    cut.lastIndexOf(": "),
  );
  const end = clause >= 100 ? clause : cut.lastIndexOf(" ");
  return text.slice(0, end).replace(/[,;:\s—-]+$/, "") + "…";
}

/**
 * Titles get the " — AEO Canon" suffix from the root layout's template unless
 * that pushes them past ~60 characters, where results would truncate them.
 * Google shows the site name separately, so long titles drop the suffix.
 */
function titleWithSuffix(title: string): Metadata["title"] {
  return title.length + SUFFIX.length > MAX_TITLE ? { absolute: title } : title;
}

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  /** Short kicker rendered on the generated social card, e.g. "AEO School". */
  eyebrow,
  publishedTime,
  modifiedTime,
  authors,
  images,
}: {
  title: string;
  description: string;
  /** Site-relative canonical path, e.g. "/learn/what-is-aeo". */
  path: string;
  type?: "website" | "article" | "profile";
  eyebrow?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  images?: string[];
}): Metadata {
  const url = absoluteUrl(path);
  description = metaDescription(description);
  // Prefer an explicit image (e.g. an article cover); otherwise fall back to the
  // dynamically generated branded card so EVERY page has a large social image.
  const ogImages = images?.length
    ? images.map((src) => ({ url: absoluteUrl(src) }))
    : [
        {
          url: ogImageUrl({ title, eyebrow }),
          width: OG_IMAGE_SIZE.width,
          height: OG_IMAGE_SIZE.height,
          alt: title,
        },
      ];

  return {
    title: titleWithSuffix(title),
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: ogImages,
      ...(type === "article" ? { publishedTime, modifiedTime, authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: siteConfig.twitter,
      images: ogImages.map((img) => img.url),
    },
  };
}
