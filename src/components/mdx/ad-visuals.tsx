import { cn } from "@/lib/utils";

/**
 * Static visuals for the paid-ads guides: a labelled example ad, an account map
 * and a "where is it breaking?" flow. Built from real text (no image files), so
 * they stay readable on phones, to screen readers and to AI crawlers.
 */

const FIGURE =
  "not-prose border-line bg-panel my-8 rounded-2xl border p-5 font-sans sm:p-6";
const EYEBROW =
  "text-muted font-mono text-[10.5px] tracking-[0.08em] uppercase";

function Marker({ n }: { n: number }) {
  return (
    <span className="bg-accent inline-grid size-5 shrink-0 place-items-center rounded-full font-mono text-[11px] font-semibold text-white">
      {n}
    </span>
  );
}

/** A made-up ad under a made-up answer, with each part numbered and explained. */
export function AdAnatomy({
  question,
  answer,
  business,
  title,
  copy,
  parts,
  caption,
}: {
  question: string;
  answer: string;
  business: string;
  title: string;
  copy: string;
  /** Explanations, in marker order: name, title, copy, image, landing page. */
  parts: { label: string; body: string }[];
  caption?: string;
}) {
  return (
    <figure className={FIGURE}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border-line bg-bg flex flex-col gap-4 rounded-xl border p-4">
          <div className="bg-accent-soft text-ink ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[13.5px] leading-snug">
            {question}
          </div>
          <div className="text-ink-2 text-[13.5px] leading-relaxed">
            {answer}
          </div>
          <div className="border-line-2 bg-panel rounded-xl border p-3.5">
            <div className="flex items-center gap-2 text-[12.5px]">
              <Marker n={1} />
              <span className="text-ink font-medium">{business}</span>
              <span className="text-muted ml-auto text-[11.5px]">
                Sponsored
              </span>
            </div>
            <div className="mt-3 flex items-start gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start gap-2">
                  <Marker n={2} />
                  <span className="text-ink text-[15px] leading-tight font-semibold">
                    {title}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Marker n={3} />
                  <span className="text-ink-2 text-[13.5px] leading-snug">
                    {copy}
                  </span>
                </div>
              </div>
              <div className="border-line-2 bg-bg-2 text-muted grid size-[72px] shrink-0 place-items-center gap-1 rounded-lg border border-dashed text-[11px]">
                <Marker n={4} />
                <span>Photo</span>
              </div>
            </div>
            <div className="border-line text-muted mt-3 flex items-center gap-2 border-t pt-3 text-[12px]">
              <Marker n={5} />
              <span>Clicks go to the page about this service</span>
            </div>
          </div>
        </div>
        <ol className="flex list-none flex-col gap-3.5 pl-0">
          {parts.map((part, i) => (
            <li key={part.label} className="mb-0 flex gap-3">
              <Marker n={i + 1} />
              <div>
                <div className="text-ink text-[14px] font-medium">
                  {part.label}
                </div>
                <div className="text-muted mt-0.5 text-[13.5px] leading-relaxed">
                  {part.body}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {caption ? (
        <figcaption className="text-muted mt-4 text-[12.5px] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Campaign → ad groups → ads, with the settings that live at each level. */
export function AdAccountMap({
  campaign,
  groups,
  caption,
}: {
  campaign: { name: string; settings: string[] };
  groups: { name: string; hint: string; ads: string[] }[];
  caption?: string;
}) {
  return (
    <figure className={FIGURE}>
      <div className="border-accent bg-accent-soft rounded-xl border p-4">
        <div className={cn(EYEBROW, "text-accent")}>Campaign</div>
        <div className="text-ink mt-1 text-[16px] font-medium">
          {campaign.name}
        </div>
        <ul className="mt-3 flex list-none flex-wrap gap-2 pl-0">
          {campaign.settings.map((s) => (
            <li
              key={s}
              className="border-line-2 bg-panel text-ink-2 mb-0 rounded-full border px-2.5 py-1 text-[12.5px]"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-line-2 mt-4 ml-4 grid gap-4 border-l-2 pl-4 sm:ml-0 sm:grid-cols-2 sm:border-l-0 sm:pl-0">
        {groups.map((g) => (
          <div
            key={g.name}
            className="border-line-2 bg-bg rounded-xl border p-4"
          >
            <div className={EYEBROW}>Ad group</div>
            <div className="text-ink mt-1 text-[15px] font-medium">
              {g.name}
            </div>
            <div className="text-muted mt-2 text-[13px] leading-relaxed">
              <span className="text-ink-2 font-medium">Hint: </span>
              {g.hint}
            </div>
            <div className={cn(EYEBROW, "mt-4")}>Ads</div>
            <ul className="mt-2 flex list-none flex-col gap-1.5 pl-0">
              {g.ads.map((ad) => (
                <li
                  key={ad}
                  className="border-line bg-panel text-ink-2 mb-0 rounded-lg border px-3 py-2 text-[13px]"
                >
                  {ad}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption className="text-muted mt-4 text-[12.5px] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Ordered yes/no questions. A "no" names the problem and what to check; a "yes"
 * moves on to the next question.
 */
export function DiagnosisFlow({
  steps,
  finish,
  caption,
}: {
  steps: { ask: string; problem: string; checks: string[] }[];
  finish: string;
  caption?: string;
}) {
  return (
    <figure className={FIGURE}>
      <ol className="flex list-none flex-col pl-0">
        {steps.map((step, i) => (
          <li key={step.ask} className="mb-0">
            <div className="border-line-2 grid overflow-hidden rounded-xl border sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="bg-accent-soft flex items-center gap-3 p-4">
                <Marker n={i + 1} />
                <span className="text-ink text-[15px] leading-snug font-medium">
                  {step.ask}
                </span>
              </div>
              <div className="border-line-2 border-t p-4 sm:border-t-0 sm:border-l">
                <div className="text-[13.5px] leading-snug font-medium">
                  <span className="text-bad">If no: </span>
                  <span className="text-ink">{step.problem}</span>
                </div>
                <ul className="mt-2 flex list-none flex-col gap-1 pl-0">
                  {step.checks.map((c) => (
                    <li
                      key={c}
                      className="text-ink-2 mb-0 flex gap-2 text-[13.5px] leading-relaxed"
                    >
                      <span className="text-muted" aria-hidden>
                        ▸
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="text-ok flex items-center gap-2 py-2 pl-5 text-[12.5px] font-medium">
              <span aria-hidden>↓</span>
              If yes
            </div>
          </li>
        ))}
      </ol>
      <div className="border-ok text-ink rounded-xl border-2 p-4 text-[15px] leading-snug font-medium">
        {finish}
      </div>
      {caption ? (
        <figcaption className="text-muted mt-4 text-[12.5px] leading-relaxed">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
