"use client";

import { useState } from "react";

/**
 * Pay-per-click math for a small business: what a budget buys, what a customer
 * costs and the most a click can be worth. Runs entirely in the browser, and the
 * default example is prerendered so the page makes sense without JavaScript.
 */

const FIELDS = [
  {
    key: "profit",
    label: "Profit on a typical job",
    prefix: "$",
    suffix: "",
    min: 50,
    max: 5000,
    step: 50,
  },
  {
    key: "win",
    label: "Leads that become customers",
    prefix: "",
    suffix: "%",
    min: 5,
    max: 100,
    step: 5,
  },
  {
    key: "lead",
    label: "Clicks that become leads",
    prefix: "",
    suffix: "%",
    min: 1,
    max: 30,
    step: 1,
  },
  {
    key: "cpc",
    label: "Average cost per click",
    prefix: "$",
    suffix: "",
    min: 0.5,
    max: 15,
    step: 0.25,
  },
  {
    key: "budget",
    label: "Daily budget",
    prefix: "$",
    suffix: "",
    min: 25,
    max: 300,
    step: 5,
  },
] as const;

type Key = (typeof FIELDS)[number]["key"];

const DEFAULTS: Record<Key, number> = {
  profit: 400,
  win: 25,
  lead: 5,
  cpc: 4,
  budget: 25,
};

const DAYS = 30;

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const tenth = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const cents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function AdMathCalculator({
  title = "Ad math calculator",
}: {
  title?: string;
}) {
  const [v, setV] = useState<Record<Key, number>>(DEFAULTS);

  const spend = v.budget * DAYS;
  const clicks = spend / v.cpc;
  const leads = clicks * (v.lead / 100);
  const customers = leads * (v.win / 100);
  const costPerCustomer = spend / customers;
  const breakEven = v.profit * (v.win / 100) * (v.lead / 100);
  const net = Math.round(customers * v.profit - spend);

  return (
    <section className="border-line bg-panel not-prose my-9 rounded-2xl border p-5 font-sans sm:p-6">
      <p className="text-accent font-mono text-[10.5px] tracking-[0.1em] uppercase">
        {title}
      </p>
      <p className="text-ink-2 mt-2 text-[14.5px] leading-relaxed">
        Move the sliders to match your business. The numbers stay in your
        browser.
      </p>

      <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <label
              htmlFor={`ad-math-${f.key}`}
              className="text-ink flex items-center justify-between gap-4 text-[14px] font-medium"
            >
              <span>{f.label}</span>
              <span className="text-ink-2 font-mono text-[13px]">
                {f.key === "cpc"
                  ? cents.format(v.cpc)
                  : `${f.prefix}${whole.format(v[f.key])}${f.suffix}`}
              </span>
            </label>
            <input
              id={`ad-math-${f.key}`}
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={v[f.key]}
              onChange={(e) =>
                setV((prev) => ({ ...prev, [f.key]: Number(e.target.value) }))
              }
              className="accent-accent mt-2 w-full"
            />
          </div>
        ))}
      </div>

      <dl className="border-accent bg-accent-soft mt-6 grid grid-cols-2 gap-4 rounded-xl border p-5 sm:grid-cols-3">
        <Metric label="Spend a month" value={dollars.format(spend)} />
        <Metric label="Clicks" value={whole.format(clicks)} />
        <Metric label="Leads" value={tenth.format(leads)} />
        <Metric label="New customers" value={tenth.format(customers)} />
        <Metric
          label="Cost per customer"
          value={dollars.format(costPerCustomer)}
        />
        <Metric label="Break-even click" value={cents.format(breakEven)} />
      </dl>

      <p
        aria-live="polite"
        className="text-ink mt-5 text-[15px] leading-relaxed font-medium"
      >
        {net > 0
          ? `At these numbers, the ads make about ${dollars.format(net)} a month after ad costs.`
          : net < 0
            ? `At these numbers, the ads lose about ${dollars.format(-net)} a month.`
            : "At these numbers, the ads break even."}
      </p>
      <p className="text-muted mt-1.5 text-[13px] leading-relaxed">
        Based on a 30-day month. This is arithmetic, not a forecast, and it
        leaves out repeat business and any fee you pay someone to run the ads.
      </p>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted text-[12px] leading-snug">{label}</dt>
      <dd className="text-ink mt-0.5 text-[21px] font-medium">{value}</dd>
    </div>
  );
}
