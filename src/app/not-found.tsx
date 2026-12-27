import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist or has moved.",
};

const PLACES = [
  {
    href: "/learn",
    t: "AEO School",
    d: "Free guides to getting your business recommended by ChatGPT, Google and other AI.",
    cta: "Start learning",
  },
  {
    // Not /tools: that page only lists tools that haven't launched yet.
    href: "/tools/aeo-audit-checklist",
    t: "Free AEO checklist",
    d: "Tick off what’s true of your website, see your score, and find out what to fix first.",
    cta: "Open the checklist",
  },
  {
    href: "/ai-consulting",
    t: "AI Consulting",
    d: "Have us do it with you. It starts with a free consultation.",
    cta: "See packages and pricing",
  },
];

/**
 * Shown for any unmatched URL and whenever a page calls notFound(). Renders
 * inside the root layout, so it keeps the header, footer and theme. Without it,
 * Next's default 404 sets its own colors from the visitor's device setting.
 */
export default function NotFound() {
  return (
    <Container className="py-16 sm:py-24">
      <Kicker>404 / Page not found</Kicker>
      <h1 className="mt-4 text-[clamp(34px,5vw,56px)] leading-[1.02] font-medium tracking-[-0.025em]">
        We can’t find{" "}
        <em className="text-accent [font-style:italic]">that page.</em>
      </h1>
      <p className="text-ink-2 mt-5 max-w-[54ch] text-[19px] leading-relaxed">
        The link may be out of date, or the address may have a typo. Try one of
        these instead.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button href="/" size="lg">
          Go to the home page
        </Button>
        <Button href="/articles" variant="ghost" size="lg">
          Search all articles
        </Button>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PLACES.map((place) => (
          <li key={place.href}>
            <Link
              href={place.href}
              className="group border-line bg-panel hover:border-accent focus-visible:outline-accent flex h-full flex-col rounded-2xl border p-7 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <h2 className="text-ink text-[21px] leading-snug font-medium">
                {place.t}
              </h2>
              <p className="text-ink-2 mt-2 text-[14.5px] leading-relaxed">
                {place.d}
              </p>
              <span className="text-accent mt-auto pt-5 text-[14.5px] underline-offset-4 group-hover:underline">
                {place.cta} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
