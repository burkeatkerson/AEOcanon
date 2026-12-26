import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section, SectionHead } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { BookCallButton } from "@/components/contact/book-call-button";
import { Kicker } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/seo/json-ld";
import { getAuthor } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbNode,
  faqNode,
  graph,
  serviceNode,
} from "@/lib/structured-data";

const PATH = "/ai-consulting";

const DESCRIPTION =
  "Customized AI consulting for small businesses. We find where AI is worth using in your business, set it up around the tools you already have, and train your team to run it.";

export const metadata: Metadata = buildMetadata({
  title: "AI Consulting for Small Businesses",
  description: DESCRIPTION,
  path: PATH,
  eyebrow: "AI Consulting",
});

const AREAS = [
  {
    t: "Customer replies and follow-up",
    d: "Answer common questions faster, follow up on every quote, and reply to reviews in your own voice, with a person checking what goes out.",
    c: "var(--c2)",
  },
  {
    t: "Scheduling, quotes, and paperwork",
    d: "Cut the hours that go into booking jobs, writing estimates, sorting receipts, and chasing invoices.",
    c: "var(--c4)",
  },
  {
    t: "Marketing and content",
    d: "Turn what you already know into emails, posts, and web pages that sound like you instead of a chatbot.",
    c: "var(--c3)",
  },
  {
    t: "Choosing the right tools",
    d: "Find out which AI features you already pay for, which new tools are worth adding, and which subscriptions to skip.",
    c: "var(--c1)",
  },
  {
    t: "Training and ground rules",
    d: "Teach your team on their real tasks, and agree on what should never be pasted into an AI tool.",
    c: "var(--c6)",
  },
  {
    t: "Getting recommended by AI",
    d: "Help ChatGPT, Google, and Perplexity understand your business and name it when a customer asks who to call.",
    c: "var(--accent)",
  },
];

/** Illustrative starting points by trade, drawn from the "AI for…" guides. */
const EXAMPLES = [
  {
    trade: "Plumbing",
    d: "Estimates, gaps in the dispatch board, and review replies",
    href: "/learn/ai-for-plumbing",
  },
  {
    trade: "Restaurants",
    d: "Reservations, repeat diner questions, and menu copy",
    href: "/learn/ai-for-restaurants",
  },
  {
    trade: "Bookkeeping",
    d: "Receipt capture, expense coding, and monthly client emails",
    href: "/learn/ai-for-bookkeeping",
  },
  {
    trade: "Salons & barbershops",
    d: "Booking, appointment reminders, and social posts",
    href: "/learn/ai-for-salons",
  },
];

const WAYS = [
  {
    name: "AI roadmap",
    d: "For owners who want a clear plan before they spend money on tools.",
    features: [
      "A walk-through of how your business runs today",
      "A short, ranked list of where AI is worth using",
      "Tool picks that fit your budget and current software",
      "A plain-English plan you can follow with or without us",
    ],
  },
  {
    name: "Hands-on setup",
    d: "For owners who know what they want fixed and need it working.",
    features: [
      "Real tasks from your business, set up and tested with you",
      "Built around the tools you already use wherever possible",
      "Training for the people who will use it",
      "Written instructions your team can follow",
    ],
  },
  {
    name: "Ongoing advisor",
    d: "For owners who want someone to call as the tools keep changing.",
    features: [
      "Regular check-ins on what is working and what isn't",
      "A straight opinion on new tools before you buy them",
      "Changes as your team and workload change",
      "Help staying visible in AI answers",
    ],
  },
];

const PROCESS = [
  {
    t: "Free call",
    d: "Tell us how the business runs and where the time goes. If AI isn't the answer, we'll say so.",
  },
  {
    t: "A scope written for you",
    d: "You see what we would do, which tools we'd use, and the price before you commit to anything.",
  },
  {
    t: "Set it up together",
    d: "We put the plan to work with your team, one job at a time, and train them as we go.",
  },
  {
    t: "Check and adjust",
    d: "We look at what's saving time and what isn't, then fix it or drop it.",
  },
];

const FAQ = [
  {
    q: "What does AI consulting for a small business include?",
    a: "It includes finding where AI is worth using in your business, choosing tools, setting them up around how you already work, and training your team. The mix depends on you: some owners only need a plan, and others want help putting it in place.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on the work, so there is no standard price list. The first call is free. After that you get a scope and a price written for your business, and you see both before you commit to anything.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. You explain how your business works, and we handle the technical side in plain English. Whatever we set up should be something your team can run on a normal workday.",
  },
  {
    q: "Will I have to replace the software I use now?",
    a: "Usually not. Many scheduling, bookkeeping, and email tools already have AI features built in, so we start with what you pay for today. We only suggest something new when it does a job your current tools can't.",
  },
  {
    q: "Is my customer data safe with AI tools?",
    a: "It depends on the tool, the plan you're on, and what your team puts into it. Part of the work is checking how each tool handles your data and setting simple rules for what should stay out of it.",
  },
  {
    q: "Is this the same as Answer Engine Optimization (AEO)?",
    a: "AEO is one part of it. AEO helps AI assistants find and recommend your business to new customers. AI consulting also covers how you use AI inside the business, from customer replies to paperwork.",
  },
];

export default function AiConsultingPage() {
  const founder = getAuthor("burke-atkerson");

  const jsonLd = graph([
    serviceNode({
      name: "AI Consulting for Small Businesses",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI consulting",
      audience: "Small businesses",
      offerings: WAYS.map((w) => ({ name: w.name, description: w.d })),
    }),
    faqNode(PATH, FAQ),
    breadcrumbNode([{ name: "AI Consulting", path: PATH }]),
  ]);

  return (
    <>
      <JsonLd graph={jsonLd} />
      <header className="py-14">
        <Container className="max-w-3xl">
          <Kicker>For small businesses</Kicker>
          <h1 className="mt-4 text-[clamp(34px,5vw,56px)] leading-[1.02] font-medium tracking-[-0.025em]">
            AI Consulting,{" "}
            <em className="text-accent [font-style:italic]">
              fitted to your business.
            </em>
          </h1>
          <p className="text-ink-2 mt-5 text-[19px] leading-relaxed">
            We help small-business owners work out where AI is worth using, set
            it up around the tools and people they already have, and train the
            team to run it. There&rsquo;s no standard package. The plan starts
            with how your business actually works.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookCallButton size="lg" label="Book your free call →" />
            <Button href="#help" variant="ghost" size="lg">
              What we can help with
            </Button>
          </div>
        </Container>
      </header>

      {/* what we help with */}
      <Section id="help">
        <SectionHead
          title="What we can help with"
          eyebrow="Start with one, not all six"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <div
              key={area.t}
              className="border-line bg-paper rounded-2xl border p-6"
              style={{ borderTop: `4px solid ${area.c}` }}
            >
              <h3 className="text-[19px] leading-snug font-medium">{area.t}</h3>
              <p className="text-ink-2 mt-2 text-[14.5px] leading-relaxed">
                {area.d}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* customized, by example */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[clamp(28px,3.4vw,34px)] leading-tight font-medium tracking-[-0.02em]">
              A plumber and a bookkeeper need different plans.
            </h2>
            <p className="text-ink-2 mt-4 max-w-[48ch] leading-relaxed">
              So we don&rsquo;t hand everyone the same list of tools. We look at
              where your week goes, what customers keep asking, and what your
              team will realistically use. Here are places we might look first
              in a few trades.
            </p>
            <Button
              href="/industries"
              variant="ghost"
              size="md"
              className="mt-6"
            >
              Find your industry →
            </Button>
          </div>
          <ul className="border-line bg-panel divide-line divide-y rounded-2xl border">
            {EXAMPLES.map((ex) => (
              <li key={ex.trade}>
                <Link
                  href={ex.href}
                  className="group flex items-center justify-between gap-5 px-6 py-5 no-underline"
                >
                  <span>
                    <span className="text-ink group-hover:text-accent block text-[16px] font-medium transition-colors">
                      {ex.trade}
                    </span>
                    <span className="text-ink-2 mt-1 block text-[14px] leading-relaxed">
                      {ex.d}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ways to work together */}
      <Section id="ways">
        <SectionHead
          title="Ways to work together"
          eyebrow="Combine or change them to fit"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {WAYS.map((way) => (
            <div
              key={way.name}
              className="border-line bg-paper flex flex-col rounded-2xl border p-7"
            >
              <h3 className="font-serif text-[25px] leading-tight tracking-[-0.01em]">
                {way.name}
              </h3>
              <p className="text-ink-2 mt-2.5 text-[14.5px] leading-relaxed">
                {way.d}
              </p>
              <ul className="border-line mt-5 flex flex-col gap-2.5 border-t pt-5">
                {way.features.map((f) => (
                  <li key={f} className="text-ink-2 flex gap-2.5 text-[14px]">
                    <span aria-hidden="true" className="text-accent font-bold">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-line-2 bg-accent-soft mt-5 flex flex-wrap items-center justify-between gap-5 rounded-2xl border px-7 py-6">
          <div>
            <h3 className="text-[20px] font-medium">What does it cost?</h3>
            <p className="text-ink-2 mt-1 max-w-[62ch] text-[14.5px] leading-relaxed">
              That depends on the work, so we price each project after we
              understand it. The first call is free, and you&rsquo;ll see the
              scope and the price before you commit to anything.
            </p>
          </div>
          <BookCallButton size="md" label="Book your free call →" />
        </div>
      </Section>

      {/* process */}
      <Section id="how">
        <SectionHead title="How it works" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li
              key={step.t}
              className="border-line bg-panel rounded-2xl border p-6"
            >
              <div className="text-accent font-serif text-[30px] leading-none">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2.5 text-[16px] font-medium">{step.t}</h3>
              <p className="text-ink-2 mt-1.5 text-[13.5px] leading-relaxed">
                {step.d}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* who you'll work with */}
      {founder ? (
        <Section>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            {founder.avatar ? (
              <Image
                src={founder.avatar.src}
                alt={founder.avatarAlt ?? founder.name}
                width={founder.avatar.width}
                height={founder.avatar.height}
                sizes="112px"
                className="border-line-2 size-28 shrink-0 rounded-full border object-cover"
              />
            ) : null}
            <div>
              <h2 className="text-[28px] leading-tight font-medium tracking-tight">
                Advice from someone who has run businesses
              </h2>
              <p className="text-ink-2 mt-3 max-w-[68ch] leading-relaxed">
                Burke Atkerson founded AEO Canon after two decades of building
                companies in oilfield services, retail, real estate,
                construction, and digital marketing. He holds an MBA and is
                completing a DBA with an emphasis on marketing and AI.
              </p>
              <Link
                href={founder.url}
                className="text-accent mt-4 inline-block text-[14.5px] underline-offset-4 hover:underline"
              >
                Read more about Burke →
              </Link>
            </div>
          </div>
        </Section>
      ) : null}

      {/* faq */}
      <Section>
        <SectionHead title="Questions, answered" />
        <div className="mx-auto max-w-[760px]">
          {FAQ.map((item, i) => (
            <details
              key={item.q}
              className="border-line border-b"
              open={i === 0}
            >
              <summary className="text-ink hover:text-accent cursor-pointer list-none py-4 font-serif text-[17px] [&::-webkit-details-marker]:hidden">
                {item.q}
              </summary>
              <p className="text-ink-2 pb-4 text-[14.5px] leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <Section bordered={false}>
        <CtaBand
          title={
            <>
              Find out where AI fits in your business.{" "}
              <em className="text-accent [font-style:italic] sm:block">
                The first call is free.
              </em>
            </>
          }
          description="Bring the job you're tired of doing by hand. We'll talk through whether AI can help."
          primary={{ href: "/contact", label: "Book a free call →" }}
          secondary={{ href: "/industries", label: "Find your industry" }}
        />
      </Section>
    </>
  );
}
