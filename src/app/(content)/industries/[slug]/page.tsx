import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXContent } from "@/components/mdx";
import { ArticleCard } from "@/components/library/cards/article-card";
import { TabGroup, type TabDef } from "@/components/library/tab-group";
import { JsonLd } from "@/components/seo/json-ld";
import {
  getAllVerticals,
  getVertical,
  getArticle,
  getArticlesByVertical,
} from "@/lib/content";
import { findVertical } from "@/lib/industries";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbNode,
  collectionPageNodes,
  graph,
} from "@/lib/structured-data";

/** The in-depth general guides behind each step of an industry playbook. */
const CORE_GUIDES = [
  "how-ai-chooses-local-business-to-recommend",
  "does-google-business-profile-help-ai-search",
  "do-reviews-affect-ai-recommendations",
  "local-schema-markup-for-ai",
  "local-service-area-pages-for-ai",
  "how-to-rank-in-ai-for-near-me-searches",
  "how-to-find-questions-ai-users-ask",
  "does-seasonal-content-work-for-aeo",
  "how-to-measure-local-aeo",
];

// Unknown slugs get the prebuilt 404 (see app/not-found.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllVerticals().map((vertical) => ({ slug: vertical.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVertical(slug);
  if (!vertical) return {};
  return buildMetadata({
    // The H1 stays as written; the search title adds the words owners use.
    title: `${vertical.title}: Get Found on Google and AI`,
    description: vertical.description ?? vertical.summary,
    path: vertical.url,
  });
}

const RESOURCE_BLURB: Record<string, string> = {
  teardowns:
    "Real before/after case studies of businesses in this trade going from invisible to cited — anonymized and fully instrumented.",
  qmap: "The actual questions your customers ask AI in this category, mapped to the page that should own each answer.",
  templates:
    "Answer-shaped page templates and copy-paste structured-data blocks tuned for this trade.",
};

function ComingSoon({ what }: { what: string }) {
  return (
    <div className="border-line bg-paper rounded-2xl border border-dashed p-8 text-center">
      <p className="text-ink-2 mx-auto max-w-[52ch] text-[15px] leading-relaxed">
        {what}
      </p>
      <p className="text-muted mt-3 font-mono text-[11px] tracking-[0.08em] uppercase">
        In production — more landing soon
      </p>
    </div>
  );
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getVertical(slug);
  if (!vertical) notFound();

  const entry = findVertical(slug);
  const family = entry?.family;
  const articles = getArticlesByVertical(slug);
  const color = family?.color ?? "var(--accent)";
  const coreGuides = CORE_GUIDES.map((s) => getArticle(s)).filter(
    (a) => a !== undefined,
  );

  const jsonLd = graph([
    ...collectionPageNodes(vertical),
    breadcrumbNode([
      { name: "Industries", path: "/industries" },
      { name: vertical.title, path: vertical.url },
    ]),
  ]);

  const guidesPane = (
    <div>
      <Link
        href="/ai-consulting"
        className="mb-7 flex flex-wrap items-center justify-between gap-5 rounded-2xl border px-6 py-4 no-underline transition-transform hover:-translate-y-[1px]"
        style={{
          borderColor: color,
          background: `color-mix(in oklab, ${color} 7%, var(--panel))`,
        }}
      >
        <span className="text-ink-2 max-w-[64ch] text-[14.5px] leading-snug">
          <b className="text-ink">
            Right now, AI hands many of these searches to a competitor.
          </b>{" "}
          We&rsquo;ll help you work out what to fix first, and where AI can save
          you time.
        </span>
        <span
          className="font-mono text-[12px] font-medium whitespace-nowrap"
          style={{ color }}
        >
          See AI consulting →
        </span>
      </Link>

      <div className="prose mb-10 max-w-[720px]">
        <MDXContent code={vertical.body} />
      </div>

      <h2 className="text-[24px] font-medium tracking-tight">Start here</h2>
      {articles.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      ) : (
        <p className="text-muted mt-4 text-sm">
          Guides for this industry are being written.
        </p>
      )}

      <h2 className="mt-14 text-[24px] font-medium tracking-tight">
        Go deeper: guides for every local business
      </h2>
      <ul className="mt-5 grid max-w-[900px] gap-x-10 gap-y-3 sm:grid-cols-2">
        {coreGuides.map((guide) => (
          <li key={guide.slug} className="text-[15px] leading-snug">
            <Link
              href={guide.url}
              className="hover:text-accent underline-offset-4 hover:underline"
            >
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  const tabs: TabDef[] = [
    {
      id: "guides",
      label: "Guides",
      count: articles.length,
      content: guidesPane,
    },
    {
      id: "teardowns",
      label: "Teardowns",
      content: <ComingSoon what={RESOURCE_BLURB.teardowns!} />,
    },
    {
      id: "qmap",
      label: "Query Map",
      content: <ComingSoon what={RESOURCE_BLURB.qmap!} />,
    },
    {
      id: "templates",
      label: "Templates",
      content: <ComingSoon what={RESOURCE_BLURB.templates!} />,
    },
  ];

  return (
    <div className="py-12 pb-20">
      <JsonLd graph={jsonLd} />
      <nav
        aria-label="Breadcrumb"
        className="text-muted flex flex-wrap gap-2 font-mono text-[11.5px]"
      >
        <Link href="/industries" className="hover:text-accent">
          Industries
        </Link>
        {family ? (
          <>
            <span className="text-faint">/</span>
            <Link
              href={`/industries#${family.id}`}
              className="hover:text-accent"
            >
              {family.name}
            </Link>
          </>
        ) : null}
        <span className="text-faint">/</span>
        <span className="text-ink">{vertical.title}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          {family ? (
            <span
              className="font-mono text-[11px] tracking-[0.1em] uppercase"
              style={{ color }}
            >
              {family.name}
            </span>
          ) : null}
          <h1 className="mt-2 text-[clamp(30px,4.4vw,46px)] leading-[1.06] font-medium tracking-[-0.02em]">
            {vertical.title}
          </h1>
          <p className="text-ink-2 mt-4 font-serif text-[20px] leading-normal">
            {vertical.summary}
          </p>
          <p className="text-muted mt-3 text-[15px] leading-relaxed">
            Most of this work helps you on Google too, because its AI answers
            draw on the same search results. Here&apos;s{" "}
            <Link
              href="/learn/how-aeo-and-seo-work-together"
              className="text-accent underline underline-offset-4"
            >
              how SEO and AEO work together
            </Link>
            .
          </p>
        </div>
        <div className="border-line flex gap-6 rounded-2xl border px-6 py-4">
          <div>
            <div
              className="font-serif text-[34px] leading-none"
              style={{ color }}
            >
              {articles.length}
            </div>
            <div className="text-muted mt-1 font-mono text-[10px] tracking-[0.06em] uppercase">
              Guides
            </div>
          </div>
        </div>
      </header>

      <div className="mt-8">
        <TabGroup tabs={tabs} />
      </div>
    </div>
  );
}
