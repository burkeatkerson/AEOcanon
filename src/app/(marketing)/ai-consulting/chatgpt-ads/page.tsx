import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section, SectionHead } from "@/components/sections/section";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { BookCallButton } from "@/components/contact/book-call-button";
import { Kicker } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbNode,
  faqNode,
  graph,
  serviceNode,
} from "@/lib/structured-data";

const PATH = "/ai-consulting/chatgpt-ads";
const GUIDE = "/learn/how-to-run-chatgpt-ads";
const COMPARISON = "/learn/google-ads-vs-bing-ads-vs-chatgpt-ads";

const DESCRIPTION =
  "ChatGPT ads, managed for your small business. We set up, write, run, and adjust your ads for $495 a month plus ad spend. Starts with a free consultation.";

export const metadata: Metadata = buildMetadata({
  title: "ChatGPT Ads Management for Small Businesses",
  description: DESCRIPTION,
  path: PATH,
  eyebrow: "AI Consulting",
});

const WORK = [
  {
    t: "Account and setup",
    d: "We get your Ads Manager account, billing, and business verification in order, so your ads don't stall before they start.",
  },
  {
    t: "Tracking",
    d: "We connect your ads to the calls, forms, or bookings they bring in. Without that, you're paying for clicks and guessing at the rest.",
  },
  {
    t: "Writing the ads",
    d: "We write several versions of each ad, along with the context hints that tell ChatGPT when your offer is useful.",
  },
  {
    t: "Where they run",
    d: "We limit your ads to the cities or ZIP codes you serve, and send each one to the page that matches it.",
  },
  {
    t: "Budget and bids",
    d: "We work out what a click is worth to you, then set bids and daily budgets around that number.",
  },
  {
    t: "Keeping it honest",
    d: "We look at which ads bring in real customers, put more behind those, and stop paying for the ones that don't.",
  },
];

/** Keep the fee in step with AI Ads Management on /ai-consulting. */
const COSTS = [
  { label: "Our management fee", value: "$495" },
  {
    label: "Ad spend at OpenAI's standard US minimum of $25 a day",
    value: "about $750",
  },
];

const FIT = [
  "One new customer is worth several hundred dollars or more",
  "You can answer quickly when someone calls or books",
  "You have a clear offer, and a page on your site about it",
  "You can treat the first couple of months as a test",
];

const NOT_YET = [
  "You need guaranteed leads by a certain date",
  "About $1,245 a month in total would be a strain",
  "OpenAI bans or limits ads in your trade, as it does for credit repair, home listings, and most health care",
  "Your free listings and reviews still need work, since those come first",
];

const PROCESS = [
  {
    t: "Free consultation and AEO review",
    d: "We look at how ChatGPT describes your business now, and whether ads make sense for you at all.",
  },
  {
    t: "Agree on a goal and a budget",
    d: "We decide together what counts as a lead, what one is worth, and how much you're willing to spend to find out.",
  },
  {
    t: "Build and launch",
    d: "We set up the account, the tracking, and your first ads, then send them to OpenAI for review.",
  },
  {
    t: "Adjust, or stop",
    d: "We keep improving what works. If the ads aren't paying off, we'll tell you so.",
  },
];

const FAQ = [
  {
    q: "What does the $495 a month cover?",
    a: "Managing your AI ads: setting up the account and tracking, writing the ads and context hints, handling budgets and bids, and making changes as results come in. What you spend on the ads themselves is separate.",
  },
  {
    q: "How much should I plan to spend on ads?",
    a: "OpenAI's standard US minimum is $25 a day, or about $750 a month. With our fee, that's about $1,245 a month to start. We'll help you choose a budget based on what a new customer is worth to you.",
  },
  {
    q: "Can you guarantee results?",
    a: "No, and be careful with anyone who does. ChatGPT ads only started in February 2026, and OpenAI says it has no performance benchmarks yet. What we can do is set up a fair test, track it properly, and tell you what it shows.",
  },
  {
    q: "Will buying ads make ChatGPT recommend my business?",
    a: "No. OpenAI says ads don't influence ChatGPT's answers. An ad is a labeled spot below the answer. Being named in the answer has to be earned through your website, listings, and reviews, which is what our AEO Website & Content package works on.",
  },
  {
    q: "Do you only run ads on ChatGPT?",
    a: "No. The same $495 a month covers ads on other AI platforms too. We'll suggest where to start based on where your customers are likely to be asking.",
  },
  {
    q: "Can any business advertise on ChatGPT?",
    a: "No. OpenAI bans some categories and limits others to advertisers it approves, especially in health care and finance. We check the rules for your trade before you spend anything.",
  },
  {
    q: "Is this included in a bigger package?",
    a: "Yes. The Complete Package is $3,000 a month plus ad spend. It combines ads management with an AEO website and content rebuild and AI integration consulting.",
  },
];

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-line bg-panel rounded-2xl border p-7">
      <h3 className="text-[19px] leading-snug font-medium">{title}</h3>
      <ul className="border-line mt-4 flex list-disc flex-col gap-3 border-t pt-5 pl-5">
        {items.map((item) => (
          <li
            key={item}
            className="text-ink-2 marker:text-accent text-[14.5px] leading-relaxed"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A made-up exchange showing where a ChatGPT ad sits: below the answer, labeled. */
function AdExample() {
  return (
    <figure className="m-0">
      <div className="border-line-2 bg-panel rounded-2xl border p-5 sm:p-6">
        <p className="bg-bg-2 text-ink ml-auto w-fit max-w-[85%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed">
          My furnace quit and it’s 20 degrees out. What should I do tonight?
        </p>
        <p className="text-ink-2 mt-5 text-[14.5px] leading-relaxed">
          First check the thermostat, the breaker, and the filter. If it still
          won’t start, call a heating company that offers same-day repairs…
        </p>
        <div className="border-accent bg-accent-soft mt-5 rounded-xl border p-4">
          <span className="text-ink-2 font-mono text-[11px] tracking-[0.08em] uppercase">
            Sponsored
          </span>
          <p className="text-ink mt-1.5 text-[15.5px] font-medium">
            No-Heat Repair Tonight
          </p>
          <p className="text-ink-2 mt-0.5 text-[14px]">
            Local furnace techs, on call until midnight
          </p>
        </div>
      </div>
      <figcaption className="text-muted mt-3 text-[13px] leading-relaxed">
        A made-up example. Ads sit below ChatGPT’s answer and are labeled.
      </figcaption>
    </figure>
  );
}

export default function ChatGptAdsPage() {
  const jsonLd = graph([
    serviceNode({
      name: "ChatGPT Ads Management",
      description: DESCRIPTION,
      path: PATH,
      serviceType: "Advertising management",
      audience: "Small businesses",
      offerings: [
        {
          name: "AI Ads Management",
          description:
            "Setup and ongoing management of ChatGPT ads and ads on other AI platforms. Ad spend is separate.",
          price: { amount: 495, monthly: true },
        },
      ],
    }),
    faqNode(PATH, FAQ),
    breadcrumbNode([
      { name: "AI Consulting", path: "/ai-consulting" },
      { name: "ChatGPT Ads Management", path: PATH },
    ]),
  ]);

  return (
    <>
      <JsonLd graph={jsonLd} />
      <header className="py-14">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Kicker>
                <Link
                  href="/ai-consulting"
                  className="underline-offset-4 hover:underline"
                >
                  AI Consulting
                </Link>{" "}
                / ChatGPT ads
              </Kicker>
              <h1 className="mt-4 text-[clamp(34px,5vw,56px)] leading-[1.02] font-medium tracking-[-0.025em]">
                ChatGPT ads,{" "}
                <em className="text-accent [font-style:italic]">
                  managed for you.
                </em>
              </h1>
              <p className="text-ink-2 mt-5 max-w-[56ch] text-[19px] leading-relaxed">
                People ask ChatGPT who to hire and what to buy. We put your
                business in front of them, run the ads, and tell you whether
                they’re bringing in customers.
              </p>
              <p className="text-ink mt-4 text-[17px] font-medium">
                $495 a month, plus what you spend on ads.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <BookCallButton
                  size="lg"
                  label="Book your free consultation →"
                />
                <Button href="#cost" variant="ghost" size="lg">
                  See what it costs
                </Button>
              </div>
            </div>
            <AdExample />
          </div>
        </Container>
      </header>

      <Section id="included">
        <SectionHead
          title="What we take off your plate"
          eyebrow="Setup through results"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WORK.map((item) => (
            <div
              key={item.t}
              className="border-line bg-paper rounded-2xl border p-6"
            >
              <h3 className="text-[19px] leading-snug font-medium">{item.t}</h3>
              <p className="text-ink-2 mt-2 text-[14.5px] leading-relaxed">
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="cost">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[clamp(28px,3.4vw,34px)] leading-tight font-medium tracking-[-0.02em]">
              What it costs to start
            </h2>
            <p className="text-ink-2 mt-4 max-w-[48ch] leading-relaxed">
              There are two parts: our fee, and what you spend on the ads. You
              choose the ad budget, as long as it meets OpenAI’s minimum.
            </p>
            <Link
              href="/ai-consulting#pricing"
              className="text-accent mt-4 inline-block text-[14.5px] underline-offset-4 hover:underline"
            >
              Compare all packages →
            </Link>
          </div>
          <dl className="border-line bg-panel divide-line divide-y rounded-2xl border">
            {COSTS.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-6 px-6 py-5"
              >
                <dt className="text-ink-2 text-[15px] leading-relaxed">
                  {row.label}
                </dt>
                <dd className="text-ink m-0 font-serif text-[22px] whitespace-nowrap">
                  {row.value}
                </dd>
              </div>
            ))}
            <div className="bg-accent-soft flex items-baseline justify-between gap-6 rounded-b-2xl px-6 py-5">
              <dt className="text-ink text-[15px] font-medium">
                Monthly total to start
              </dt>
              <dd className="text-ink m-0 font-serif text-[26px] whitespace-nowrap">
                about $1,245
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="fit">
        <SectionHead
          title="Is this a good fit for you?"
          eyebrow="It isn't for everyone"
        />
        <p className="text-ink-2 -mt-2 mb-8 max-w-[72ch] leading-relaxed">
          ChatGPT ads are new, and early results are mixed. Some businesses are
          matching what they get from Google, and plenty aren’t making their
          money back yet. We’d rather you know that before you spend anything.{" "}
          <Link
            href={`${GUIDE}#are-chatgpt-ads-working-for-other-businesses`}
            className="text-accent underline-offset-4 hover:underline"
          >
            See the numbers
          </Link>{" "}
          or{" "}
          <Link
            href={COMPARISON}
            className="text-accent underline-offset-4 hover:underline"
          >
            compare ChatGPT with Google and Bing ads
          </Link>
          .
        </p>
        <div className="grid gap-5 lg:grid-cols-2">
          <CheckList title="Worth testing if…" items={FIT} />
          <CheckList title="Hold off if…" items={NOT_YET} />
        </div>
      </Section>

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

      <Section id="diy">
        <div className="border-line-2 bg-accent-soft flex flex-wrap items-center justify-between gap-5 rounded-2xl border px-7 py-6">
          <div>
            <h2 className="text-[21px] font-medium">
              Rather run them yourself?
            </h2>
            <p className="text-ink-2 mt-1 max-w-[62ch] text-[14.5px] leading-relaxed">
              Our step-by-step guide covers the whole setup, with example ads
              and the budget math. It’s free.
            </p>
          </div>
          <Button href={GUIDE} variant="ghost" size="md">
            How to run ChatGPT ads →
          </Button>
        </div>
      </Section>

      <Section id="faq">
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
              Find out if ChatGPT ads are worth it for you.{" "}
              <em className="text-accent [font-style:italic] sm:block">
                The consultation is free.
              </em>
            </>
          }
          description="Tell us what you sell and what a new customer is worth. We'll give you a straight answer."
          primary={{ href: "/contact", label: "Book your free consultation →" }}
          secondary={{ href: "/ai-consulting", label: "See all services" }}
        />
      </Section>
    </>
  );
}
