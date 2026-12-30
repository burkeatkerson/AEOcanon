import { defineConfig, defineCollection, s } from "velite";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";
import type { PluggableList } from "unified";

import {
  TOPIC_SLUGS,
  VERTICAL_SLUGS,
  ARTICLE_SCHEMA_TYPES,
  NEWS_CATEGORIES,
} from "./src/lib/taxonomy";

// Velite runs in its own Node process and does not load Next's .env, so this
// falls back to the production domain. The runtime SEO layer (src/lib/seo.ts)
// recomputes absolute URLs from NEXT_PUBLIC_SITE_URL, so a different deploy
// host still gets correct canonicals; this baked value is the safe default.
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aeocanon.com"
).replace(/\/$/, "");

const prettyCodeOptions: PrettyCodeOptions = {
  theme: "github-dark-dimmed",
  keepBackground: false,
};

type ContentNode = {
  type: string;
  name?: string | null;
  tagName?: string;
  children?: ContentNode[];
};

/**
 * Unwrap hand-written `<p>` tags that hold markdown paragraphs.
 *
 * MDX turns text on its own line inside `<Callout><p>…</p></Callout>` into a
 * second paragraph, giving `<p><p>`. Browsers reject that, so React fails to
 * hydrate (error #418), re-renders the page, and drops the `data-theme` that
 * the layout script set on `<html>`, leaving the page unstyled.
 */
function rehypeUnwrapNestedParagraphs() {
  const unwrap = (node: ContentNode) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      unwrap(child);
      const isLiteralParagraph =
        child.type === "mdxJsxFlowElement" && child.name === "p";
      const holdsParagraph = child.children?.some((c) => c.tagName === "p");
      return isLiteralParagraph && holdsParagraph
        ? (child.children ?? [])
        : [child];
    });
  };
  return unwrap;
}

// rehypeSlug must precede autolink so headings have ids to link to.
const rehypePlugins: PluggableList = [
  rehypeUnwrapNestedParagraphs,
  rehypeSlug,
  [rehypePrettyCode, prettyCodeOptions],
  [
    rehypeAutolinkHeadings,
    {
      behavior: "append",
      properties: {
        className: ["heading-anchor"],
        ariaLabel: "Permalink to this section",
      },
    },
  ],
];

/**
 * True when an article's first paragraph already says what its summary says, so
 * the page can show that answer once. The summary still feeds the meta
 * description, listings and llms.txt.
 */
function introRepeatsSummary(summary: string, content = ""): boolean {
  const longWords = (text: string) =>
    new Set(
      text
        .toLowerCase()
        .replace(/\]\([^)]*\)/g, " ")
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 3),
    );
  const wanted = longWords(summary);
  const intro = longWords(content.trim().split(/\r?\n\r?\n/)[0] ?? "");
  const shared = [...wanted].filter((word) => intro.has(word)).length;
  return wanted.size > 0 && shared / wanted.size >= 0.7;
}

const articles = defineCollection({
  name: "Article",
  pattern: "articles/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("articles"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      topics: s.array(s.enum(TOPIC_SLUGS)).min(1),
      verticals: s.array(s.enum(VERTICAL_SLUGS)).default([]),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      schemaType: s.enum(ARTICLE_SCHEMA_TYPES).default("Article"),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      featured: s.boolean().default(false),
      cover: s.image().optional(),
      coverAlt: s.string().optional(),
      // Computed from the body:
      metadata: s.metadata(), // { readingTime, wordCount }
      toc: s.toc(),
    })
    .transform((data, { meta }) => ({
      ...data,
      introRepeatsSummary: introRepeatsSummary(data.summary, meta.content),
      url: `/learn/${data.slug}`,
      canonicalUrl: `${SITE_URL}/learn/${data.slug}`,
    })),
});

const authors = defineCollection({
  name: "Author",
  pattern: "authors/**/*.mdx",
  schema: s
    .object({
      name: s.string(),
      slug: s.slug("authors"),
      role: s.string().optional(),
      bio: s.string(),
      avatar: s.image().optional(),
      avatarAlt: s.string().optional(),
      credentials: s.array(s.string()).default([]),
      links: s
        .array(s.object({ label: s.string(), url: s.string().url() }))
        .default([]),
      body: s.mdx().optional(),
    })
    .transform((data) => ({ ...data, url: `/authors/${data.slug}` })),
});

const verticals = defineCollection({
  name: "Vertical",
  pattern: "verticals/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("verticals"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      industryTag: s.enum(VERTICAL_SLUGS),
      published: s.isodate().optional(),
      updated: s.isodate().optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/industries/${data.slug}`,
      canonicalUrl: `${SITE_URL}/industries/${data.slug}`,
    })),
});

const playbooks = defineCollection({
  name: "Playbook",
  pattern: "playbooks/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("playbooks"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      // The platform/surface this playbook covers (e.g. "Reddit"). Optional so
      // synthesis playbooks (branded mentions, the audit) can omit it.
      platform: s.string().optional(),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      schemaType: s.literal("Article").default("Article"),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/authority/${data.slug}`,
      canonicalUrl: `${SITE_URL}/authority/${data.slug}`,
    })),
});

const tools = defineCollection({
  name: "ToolDoc",
  pattern: "tools/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("tools"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      type: s.enum(["review", "roundup", "comparison", "guide"]),
      // Review-specific fields (optional; power the shared review template):
      toolName: s.string().optional(),
      vendorUrl: s.string().url().optional(),
      category: s.string().optional(),
      pricingFrom: s.string().optional(),
      bestFor: s.string().optional(),
      verdict: s.string().optional(),
      pros: s.array(s.string()).optional(),
      cons: s.array(s.string()).optional(),
      /** Human-readable verification date, e.g. "June 2026". */
      verified: s.string().optional(),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      schemaType: s.literal("Article").default("Article"),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/tools/${data.slug}`,
      canonicalUrl: `${SITE_URL}/tools/${data.slug}`,
    })),
});

const pillars = defineCollection({
  name: "PillarDoc",
  pattern: "pillars/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("pillars"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      schemaType: s.literal("Article").default("Article"),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/pillars/${data.slug}`,
      canonicalUrl: `${SITE_URL}/pillars/${data.slug}`,
    })),
});

const glossary = defineCollection({
  name: "GlossaryTerm",
  pattern: "glossary/**/*.mdx",
  schema: s
    .object({
      term: s.string().max(120),
      slug: s.slug("glossary"),
      // The one-sentence, answer-first definition — the quotable unit. Doubles
      // as the meta description and the DefinedTerm.description in schema.
      definition: s.string().min(20).max(320),
      body: s.mdx(),
      // Alternate names / synonyms, used by the index search filter.
      aka: s.array(s.string()).default([]),
      // Related glossary slugs (2–4). Not hard-validated here so a term can link
      // ahead to entries added in a later batch; the page resolves and filters
      // missing ones at render time.
      related: s.array(s.string()).default([]),
      // Relevant pillar slugs (lowercased pillar titles) for cross-linking.
      pillars: s.array(s.string()).default([]),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      schemaType: s.literal("Article").default("Article"),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/glossary/${data.slug}`,
      canonicalUrl: `${SITE_URL}/glossary/${data.slug}`,
    })),
});

const news = defineCollection({
  name: "NewsPost",
  pattern: "news/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(120),
      slug: s.slug("news"),
      summary: s.string().min(20).max(320),
      // Optional hand-written meta description; falls back to a trimmed summary.
      description: s.string().max(160).optional(),
      body: s.mdx(),
      category: s.enum(NEWS_CATEGORIES),
      // True for forward-looking prediction pieces (badged in the UI).
      prediction: s.boolean().default(false),
      author: s.string(), // author slug; existence enforced in prepare()
      published: s.isodate(),
      updated: s.isodate(),
      // Cited sources backing the piece — surfaced as a references list.
      sources: s
        .array(s.object({ label: s.string(), url: s.string().url() }))
        .default([]),
      faqs: s.array(s.object({ q: s.string(), a: s.string() })).optional(),
      metadata: s.metadata(),
      toc: s.toc(),
    })
    .transform((data) => ({
      ...data,
      url: `/news/${data.slug}`,
      canonicalUrl: `${SITE_URL}/news/${data.slug}`,
    })),
});

export default defineConfig({
  root: "content",
  collections: {
    articles,
    authors,
    verticals,
    playbooks,
    tools,
    pillars,
    glossary,
    news,
  },
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins,
  },
  // Cross-collection referential integrity. Throwing here aborts `velite build`,
  // which (via the `build` npm script) aborts `next build` — bad references fail
  // the build instead of 404-ing in production.
  prepare: ({
    articles,
    authors,
    playbooks,
    tools,
    pillars,
    glossary,
    news,
  }) => {
    const authorSlugs = new Set(authors.map((a) => a.slug));
    const errors: string[] = [];

    for (const article of articles) {
      if (!authorSlugs.has(article.author)) {
        errors.push(
          `Article "${article.slug}" references unknown author "${article.author}".`,
        );
      }
    }

    for (const playbook of playbooks) {
      if (!authorSlugs.has(playbook.author)) {
        errors.push(
          `Playbook "${playbook.slug}" references unknown author "${playbook.author}".`,
        );
      }
    }

    for (const tool of tools) {
      if (!authorSlugs.has(tool.author)) {
        errors.push(
          `Tool doc "${tool.slug}" references unknown author "${tool.author}".`,
        );
      }
    }

    for (const pillar of pillars) {
      if (!authorSlugs.has(pillar.author)) {
        errors.push(
          `Pillar "${pillar.slug}" references unknown author "${pillar.author}".`,
        );
      }
    }

    for (const term of glossary) {
      if (!authorSlugs.has(term.author)) {
        errors.push(
          `Glossary term "${term.slug}" references unknown author "${term.author}".`,
        );
      }
    }

    for (const post of news) {
      if (!authorSlugs.has(post.author)) {
        errors.push(
          `News post "${post.slug}" references unknown author "${post.author}".`,
        );
      }
    }

    if (errors.length > 0) {
      throw new Error(
        `\n✗ Content validation failed (${errors.length}):\n  - ${errors.join(
          "\n  - ",
        )}\n`,
      );
    }
  },
});
