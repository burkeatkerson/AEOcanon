import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/ui/eyebrow";
import { BookCallButton } from "@/components/contact/book-call-button";
import { JsonLd } from "@/components/seo/json-ld";
import { getTool, getToolsByType } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbNode, graph } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Free AEO Tools, Checklists and Templates",
  description:
    "Free tools to check your website, fix what AI can’t read, and track who it recommends. No signup needed. Plus reviews of paid AI visibility tools.",
  path: "/tools",
});

type Kind = "Tool" | "Checklist" | "Guide";

interface ReadyItem {
  slug: string;
  t: string;
  d: string;
  kind: Kind;
  cta: string;
}

/** Finished tools and guides, grouped by the job a visitor came to do. */
const JOBS: {
  id: string;
  title: string;
  d: string;
  color: string;
  items: ReadyItem[];
}[] = [
  {
    id: "check",
    title: "Check your site",
    d: "Start here to find out what’s holding you back.",
    color: "var(--c5)",
    items: [
      {
        slug: "aeo-audit-checklist",
        t: "AEO audit checklist",
        d: "Tick off 24 checks on your website and reputation. You get a score for each area, so you know what to fix first.",
        kind: "Tool",
        cta: "Run the checklist",
      },
      {
        slug: "8-pillar-self-assessment",
        t: "Two-minute self-assessment",
        d: "Short on time? Rate yourself in eight areas and find out which one to work on first.",
        kind: "Tool",
        cta: "Rate your business",
      },
      {
        slug: "ai-agent-readiness-checklist",
        t: "AI agent readiness checklist",
        d: "Check whether AI assistants can find, read and use your website, with a 15-minute self-test.",
        kind: "Checklist",
        cta: "See if you’re ready",
      },
    ],
  },
  {
    id: "fix",
    title: "Fix what’s missing",
    d: "Make your pages easier for AI to read and quote.",
    color: "var(--c2)",
    items: [
      {
        slug: "robots-txt-generator-ai-crawlers",
        t: "robots.txt generator",
        d: "Choose which AI crawlers can read your site, then copy or download the finished file.",
        kind: "Tool",
        cta: "Build your file",
      },
      {
        slug: "citable-passage-checklist",
        t: "Passage scorer",
        d: "Paste a paragraph from your site and score it on nine things that make text easy for AI to quote.",
        kind: "Tool",
        cta: "Score a paragraph",
      },
      {
        slug: "aeo-content-brief-template",
        t: "Content brief builder",
        d: "Plan a page around one customer question, then export the brief for whoever is writing it.",
        kind: "Tool",
        cta: "Build a brief",
      },
    ],
  },
  {
    id: "track",
    title: "Track your progress",
    d: "See who AI recommends, and whether that’s changing.",
    color: "var(--c3)",
    items: [
      {
        slug: "measure-aeo",
        t: "Measure your AI visibility",
        d: "How to check who AI names when customers ask, by hand and for free.",
        kind: "Guide",
        cta: "Read the guide",
      },
      {
        slug: "build-an-ai-prompt-set",
        t: "Choose what to track",
        d: "Pick the 15 to 30 customer questions worth checking every time. Includes a spreadsheet to download.",
        kind: "Guide",
        cta: "Read the guide",
      },
      {
        slug: "aeo-prompt-set-template",
        t: "Prompt set builder",
        d: "Enter your questions, tag them, and export a file you can log results in or load into a tracker.",
        kind: "Tool",
        cta: "Build your list",
      },
    ],
  },
];

/** Not built yet. Move an item up into JOBS once it has a working page. */
const IN_THE_WORKS = [
  {
    t: "AEO Analyzer",
    d: "Enter your site and see how AI describes you, with a score.",
  },
  {
    t: "8-Pillar Scorecard",
    d: "A graded version of the self-assessment, with a matched plan.",
  },
  { t: "Schema Generator", d: "Structured data you can copy and paste." },
  { t: "Content Scorer", d: "Score a whole draft or web page." },
  { t: "Competitive Analyzer", d: "See who AI recommends instead of you." },
  { t: "Prompt Simulator", d: "See the words AI uses about your business." },
  { t: "Citation Tracker", d: "Watch how often you’re named over time." },
  {
    t: "Crawler Access Checker",
    d: "Find out if AI crawlers are blocked from your site.",
  },
  { t: "Question Finder", d: "Find the questions customers ask AI." },
];

interface ListLink {
  href: string;
  label: string;
  note?: string;
}

function LinkList({ title, links }: { title: string; links: ListLink[] }) {
  if (links.length === 0) return null;
  return (
    <div>
      <h3 className="border-line border-b pb-3 text-[18px] font-medium">
        {title}
      </h3>
      <ul>
        {links.map((link) => (
          <li key={link.href} className="border-line border-b">
            <Link href={link.href} className="group block py-3.5">
              <span className="text-ink group-hover:text-accent text-[15px] leading-snug font-medium">
                {link.label}
              </span>
              {link.note ? (
                <span className="text-ink-2 mt-1 block text-[13.5px] leading-relaxed">
                  {link.note}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ToolsPage() {
  const curated = new Set(JOBS.flatMap((j) => j.items.map((i) => i.slug)));
  for (const slug of curated) {
    if (!getTool(slug))
      throw new Error(`/tools links to missing tool: ${slug}`);
  }

  // Pulled from content, so new reviews and guides show up here on their own.
  // Docs with a category outside "AI visibility" (assistants, meeting notes,
  // design) are general AI tools and get their own section below.
  const isWorkTool = (t: { category?: string }): boolean =>
    !!t.category && !t.category.startsWith("AI visibility");
  const byTitle = (
    type: "roundup" | "comparison" | "guide",
    work = false,
  ): ListLink[] =>
    getToolsByType(type)
      .filter((t) => !curated.has(t.slug) && isWorkTool(t) === work)
      .map((t) => ({ href: t.url, label: t.title }));
  const reviewLinks = (work: boolean): ListLink[] =>
    getToolsByType("review")
      .filter((t) => isWorkTool(t) === work)
      .map((t) => ({
        href: t.url,
        label: t.toolName ?? t.title,
        note: t.bestFor ? `Best for: ${t.bestFor}` : undefined,
      }))
      .sort((a, b) => a.label.localeCompare(b.label));
  const reviews = reviewLinks(false);
  const workReviews = reviewLinks(true);

  const jsonLd = graph([breadcrumbNode([{ name: "Tools", path: "/tools" }])]);

  return (
    <>
      <JsonLd graph={jsonLd} />
      <header className="py-12 sm:py-14">
        <Container>
          <Kicker>Free tools</Kicker>
          <h1 className="mt-4 max-w-[18ch] text-[clamp(34px,5vw,56px)] leading-[1.02] font-medium tracking-[-0.025em]">
            Find out why AI skips you,{" "}
            <em className="text-accent [font-style:italic]">then fix it.</em>
          </h1>
          <p className="text-ink-2 mt-5 max-w-[60ch] text-[19px] leading-relaxed">
            Free tools, checklists and guides you can use right now. There’s
            nothing to sign up for, and what you type into a tool isn’t saved or
            sent to us.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/tools/aeo-audit-checklist" size="lg">
              Start with the audit checklist →
            </Button>
            <Button href="#reviews" variant="ghost" size="lg">
              Compare paid tools
            </Button>
          </div>
        </Container>
      </header>

      <Container className="pb-20">
        {JOBS.map((job) => (
          <section
            key={job.id}
            id={job.id}
            aria-labelledby={`${job.id}-heading`}
            className="border-line border-t py-11"
          >
            <h2
              id={`${job.id}-heading`}
              className="text-[28px] font-medium tracking-tight"
            >
              {job.title}
            </h2>
            <p className="text-ink-2 mt-1.5 text-[15.5px]">{job.d}</p>
            <ul className="mt-6 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-3">
              {job.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/tools/${item.slug}`}
                    className="group border-line bg-panel hover:border-accent focus-visible:outline-accent flex h-full flex-col rounded-2xl border p-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ borderTop: `4px solid ${job.color}` }}
                  >
                    <span className="text-muted font-mono text-[10.5px] tracking-[0.1em] uppercase">
                      {item.kind}
                    </span>
                    <h3 className="text-ink mt-2 text-[20px] leading-tight font-medium">
                      {item.t}
                    </h3>
                    <p className="text-ink-2 mt-2.5 text-[14.5px] leading-relaxed">
                      {item.d}
                    </p>
                    <span className="text-accent mt-auto pt-5 text-[14.5px] underline-offset-4 group-hover:underline">
                      {item.cta} →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="border-line scroll-mt-20 border-t py-11"
        >
          <h2
            id="reviews-heading"
            className="text-[28px] font-medium tracking-tight"
          >
            Thinking about a paid tool?
          </h2>
          <p className="text-ink-2 mt-1.5 max-w-[66ch] text-[15.5px] leading-relaxed">
            Paid trackers check AI answers for you on a schedule. Read these
            before you buy, and see{" "}
            <Link
              href="/learn/ai-tools-for-small-business"
              className="text-accent underline-offset-4 hover:underline"
            >
              which AI tools small businesses use
            </Link>
            .
          </p>
          <div className="mt-7 grid gap-x-9 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-10">
              <LinkList title="Where to start" links={byTitle("roundup")} />
              <LinkList title="More guides" links={byTitle("guide")} />
            </div>
            <LinkList title="Side by side" links={byTitle("comparison")} />
            <LinkList title="Reviews" links={reviews} />
          </div>
        </section>

        {workReviews.length > 0 ? (
          <section
            id="ai-assistants"
            aria-labelledby="ai-assistants-heading"
            className="border-line scroll-mt-20 border-t py-11"
          >
            <h2
              id="ai-assistants-heading"
              className="text-[28px] font-medium tracking-tight"
            >
              Choosing an AI assistant?
            </h2>
            <p className="text-ink-2 mt-1.5 max-w-[66ch] text-[15.5px] leading-relaxed">
              Plain-English reviews of the AI tools small businesses use every
              day, from ChatGPT and Claude to meeting note-takers, with current
              prices and honest comparisons. Want help choosing and setting one
              up?{" "}
              <Link
                href="/ai-consulting"
                className="text-accent underline-offset-4 hover:underline"
              >
                See our AI consulting
              </Link>
              .
            </p>
            <div className="mt-7 grid gap-x-9 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              <LinkList
                title="Where to start"
                links={byTitle("roundup", true)}
              />
              <LinkList
                title="Side by side"
                links={byTitle("comparison", true)}
              />
              <LinkList title="Reviews" links={workReviews} />
            </div>
          </section>
        ) : null}

        <section
          id="in-the-works"
          aria-labelledby="works-heading"
          className="border-line border-t py-11"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2
                id="works-heading"
                className="text-[28px] font-medium tracking-tight"
              >
                In the works
              </h2>
              <p className="text-ink-2 mt-1.5 max-w-[60ch] text-[15.5px] leading-relaxed">
                These aren’t ready yet. Tell us which one you want and we’ll let
                you know when it launches.
              </p>
            </div>
            <Button href="/contact" variant="ghost" size="md">
              Get notified
            </Button>
          </div>
          <ul className="mt-6 grid gap-x-9 sm:grid-cols-2 lg:grid-cols-3">
            {IN_THE_WORKS.map((tool) => (
              <li key={tool.t} className="border-line border-t py-3.5">
                <span className="text-ink text-[15px] font-medium">
                  {tool.t}
                </span>
                <span className="text-ink-2 mt-0.5 block text-[13.5px] leading-relaxed">
                  {tool.d}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="border-line-2 bg-accent-soft flex flex-wrap items-center justify-between gap-5 rounded-2xl border px-7 py-6">
          <div>
            <h2 className="text-[21px] font-medium">
              Rather have someone do this with you?
            </h2>
            <p className="text-ink-2 mt-1 max-w-[60ch] text-[14.5px] leading-relaxed">
              Book a free call. We’ll look at how AI describes your business
              today and tell you what we’d fix first.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <BookCallButton size="md" />
            <Button href="/ai-consulting" variant="ghost" size="md">
              See AI consulting
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
