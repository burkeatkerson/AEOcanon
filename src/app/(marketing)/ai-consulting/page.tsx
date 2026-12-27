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
  type OfferPrice,
} from "@/lib/structured-data";

const PATH = "/ai-consulting";

const DESCRIPTION =
  "Customized AI consulting for small businesses. Get recommended by AI, advertise on it, and put it to work. Starts with a free consultation and AEO review.";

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

interface Package {
  name: string;
  /** Display price. Keep in step with `offer`, which feeds the JSON-LD. */
  price: string;
  per: string;
  note?: string;
  /** The outcome, in one short line. */
  lead: string;
  d: string;
  features: string[];
  link?: { href: string; label: string };
  offer: OfferPrice;
}

const PACKAGES: Package[] = [
  {
    name: "AI Ads Management",
    price: "$495",
    per: "/ month",
    note: "plus ad spend",
    lead: "Show up while customers are asking.",
    d: "People ask ChatGPT who to hire and what to buy. We run your ads there and on other AI platforms, so you can reach them without learning a new ad system.",
    features: [
      "Ongoing management of your AI ads",
      "Ad spend is separate from our fee",
    ],
    link: {
      href: "/learn/chatgpt-ads-for-small-business",
      label: "How ChatGPT ads work →",
    },
    offer: { amount: 495, monthly: true },
  },
  {
    name: "AEO Website & Content",
    price: "$1,200",
    per: "/ month",
    lead: "Give AI a reason to recommend you.",
    d: "If AI can't tell what you do, where you work, or why customers choose you, it has little to go on. We rebuild your website and content to make all three clear.",
    features: [
      "Your website rebuilt for AI search",
      "Your existing content rebuilt so AI can read and quote it",
      "New hand-written content every month",
      "2 hours of consulting every month",
    ],
    offer: { amount: 1200, monthly: true },
  },
  {
    name: "AI Integration Consulting",
    price: "$2,400",
    per: "for 6 weeks",
    lead: "Six weeks to put AI to work.",
    d: "You know AI could save you time, but not where to start. We go through your business with you, pick the jobs worth handing over, and build AI into the way you already work.",
    features: [
      "Six 90-minute sessions over 6 weeks",
      "Customized to your business, tools, and team",
      "One price for all six sessions",
    ],
    offer: { amount: 2400 },
  },
];

const BUNDLE: Package = {
  name: "The Complete Package",
  price: "$3,000",
  per: "/ month",
  note: "plus ad spend",
  lead: "Get recommended, reach customers, and save time.",
  d: "We run your AI ads, rebuild your website and content, and help you put AI to work, all in one monthly plan.",
  features: [
    "AI ads management",
    "AEO website and content rebuild, with new hand-written content every month",
    "AI integration consulting, in two 60- to 90-minute sessions every month",
  ],
  offer: { amount: 3000, monthly: true },
};

const CUSTOM: Package = {
  name: "Custom AI Software",
  price: "$9,000–$21,000",
  per: "",
  lead: "Software built around how you work.",
  d: "When off-the-shelf tools don't fit, we build one that does. It ties your systems together, takes over repeat jobs, and has AI built in from the start.",
  features: [
    "Automates work across your company",
    "Designed to keep up as AI platforms change, so you can use the latest ones",
    "Priced to the size of the project",
  ],
  offer: { min: 9000, max: 21000 },
};

const PROCESS = [
  {
    t: "Free consultation and AEO review",
    d: "Tell us how the business runs. We'll show you how AI describes it today, and if AI isn't the answer, we'll say so.",
  },
  {
    t: "Choose what fits",
    d: "Pick a package, or have us scope custom software. You'll know the price before you commit to anything.",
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
    a: "Whatever mix you need. We can run your ads on AI platforms, rebuild your website and content so AI has a reason to recommend you, and help you use AI in your daily work. Choose one package, combine all three, or have us build custom software.",
  },
  {
    q: "How much does it cost?",
    a: "It starts free, with a consultation and AEO review. After that, AI ads management is $495 a month plus ad spend, the AEO website and content package is $1,200 a month, and AI integration consulting is $2,400 for six weeks. The Complete Package combines all three for $3,000 a month plus ad spend. Custom AI software runs from $9,000 to $21,000.",
  },
  {
    q: "Will I pay for travel?",
    a: "Only if your project needs a visit to your location. A $250 per diem then covers all of the consultant's travel for the full estimated number of days. It's due at least 48 hours before travel. If it isn't paid by then, the consulting agreement will be canceled.",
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
    a: "AEO is one part of it. AEO helps AI assistants find and recommend your business. AI consulting also covers advertising on AI platforms and using AI inside the business, from customer replies to paperwork.",
  },
];

function PackageCard({
  pkg,
  featured = false,
  badge,
}: {
  pkg: Package;
  featured?: boolean;
  badge?: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-7 ${
        featured ? "border-accent bg-panel" : "border-line bg-paper"
      }`}
    >
      {badge ? (
        <span className="bg-accent absolute -top-3 left-7 rounded-full px-3 py-1 text-[12px] font-medium text-white">
          {badge}
        </span>
      ) : null}
      <h3 className="text-[19px] leading-snug font-medium">{pkg.name}</h3>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className="font-serif text-[clamp(34px,4vw,42px)] leading-none tracking-[-0.02em] whitespace-nowrap">
          {pkg.price}
        </span>
        {pkg.per ? (
          <span className="text-muted text-[15px]">{pkg.per}</span>
        ) : null}
      </div>
      {pkg.note ? (
        <p className="text-muted mt-1.5 text-[13.5px]">{pkg.note}</p>
      ) : null}
      <p className="mt-4 text-[15.5px] leading-snug font-medium">{pkg.lead}</p>
      <p className="text-ink-2 mt-1.5 text-[14.5px] leading-relaxed">{pkg.d}</p>
      <ul className="border-line mt-5 flex flex-1 flex-col gap-2.5 border-t pt-5">
        {pkg.features.map((f) => (
          <li key={f} className="text-ink-2 flex gap-2.5 text-[14px]">
            <span aria-hidden="true" className="text-accent font-bold">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>
      {pkg.link ? (
        <Link
          href={pkg.link.href}
          className="text-accent mt-5 text-[14px] underline-offset-4 hover:underline"
        >
          {pkg.link.label}
        </Link>
      ) : null}
    </div>
  );
}

export default function AiConsultingPage() {
  const founder = getAuthor("burke-atkerson");

  const jsonLd = graph([
    serviceNode({
      name: "AI Consulting for Small Businesses",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "AI consulting",
      audience: "Small businesses",
      offerings: [...PACKAGES, BUNDLE, CUSTOM].map((p) => ({
        name: p.name,
        description: p.d,
        price: p.offer,
      })),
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
            Your customers are starting to ask AI who to hire. We help you get
            recommended, advertise where they&rsquo;re asking, and use AI to
            take work off your plate. It starts with a free consultation and AEO
            review.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <BookCallButton size="lg" label="Book your free consultation →" />
            <Button href="#pricing" variant="ghost" size="lg">
              See packages &amp; pricing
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

      {/* packages & pricing */}
      <Section id="pricing">
        <SectionHead
          title="Packages &amp; pricing"
          eyebrow="Choose one or combine all three"
        />
        <div className="border-line-2 bg-accent-soft mb-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl border px-7 py-6">
          <div>
            <h3 className="text-[21px] font-medium">
              Start free, with a consultation and AEO review
            </h3>
            <p className="text-ink-2 mt-1 max-w-[62ch] text-[14.5px] leading-relaxed">
              Find out what AI says about your business today. We&rsquo;ll talk
              through where you want help and which package fits. If none of
              them do, we&rsquo;ll say so.
            </p>
          </div>
          <BookCallButton size="md" label="Book your free consultation →" />
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.name} pkg={pkg} />
          ))}
        </div>
        <div className="mt-8 grid gap-x-5 gap-y-8 lg:grid-cols-2">
          <PackageCard pkg={BUNDLE} featured badge="Includes all three" />
          <PackageCard pkg={CUSTOM} />
        </div>
        <div className="border-line mt-8 border-t pt-6">
          <h3 className="text-[16px] font-medium">
            If we need to visit: $250 per day
          </h3>
          <p className="text-ink-2 mt-1.5 max-w-[78ch] text-[14.5px] leading-relaxed">
            Some projects need a visit to your location. When yours does, a $250
            per diem covers all of the consultant&rsquo;s travel for the full
            estimated number of days. It&rsquo;s due at least 48 hours before
            travel. If it isn&rsquo;t paid by then, the consulting agreement
            will be canceled.
          </p>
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
                The consultation is free.
              </em>
            </>
          }
          description="Bring your questions. We'll review how AI sees your business and talk through what would help most."
          primary={{ href: "/contact", label: "Book your free consultation →" }}
          secondary={{ href: "/industries", label: "Find your industry" }}
        />
      </Section>
    </>
  );
}
