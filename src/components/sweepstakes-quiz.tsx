import { useMemo, useState } from "react";

import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightning,
  ShieldCheck,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";

type Choice = { value: string; label: string; hint?: string };

type Step = {
  key: string;
  question: string;
  helper: string;
  multi?: boolean;
  choices: Choice[];
};

const STEPS: Step[] = [
  {
    key: "category",
    question: "Which sweepstakes verticals do you want?",
    helper: "Pick every one you can take volume on — you can select more than one.",
    multi: true,
    choices: [
      { value: "gift-cards", label: "Gift Cards", hint: "Retail & prepaid" },
      { value: "cash", label: "Cash Prizes", hint: "High-response draws" },
      { value: "electronics", label: "Electronics", hint: "Gadget giveaways" },
      { value: "phones", label: "Smartphones", hint: "Latest devices" },
      { value: "tablets", label: "Tablets & Laptops", hint: "Work & study gear" },
      { value: "gaming", label: "Gaming", hint: "Consoles & credits" },
      { value: "surveys", label: "Surveys & Rewards", hint: "Points & panels" },
      { value: "instant", label: "Instant Win", hint: "Immediate gratification" },
      { value: "spin", label: "Spin-to-Win", hint: "Gamified entries" },
      { value: "samples", label: "Free Samples", hint: "Product trials" },
      { value: "other", label: "Other vertical", hint: "Tell us in the last step" },
    ],
  },
  {
    key: "format",
    question: "How do you want entries delivered?",
    helper: "We can mix formats — this tells us where to start.",
    choices: [
      { value: "soi", label: "SOI leads", hint: "Single opt-in, max volume" },
      { value: "doi", label: "DOI leads", hint: "Double opt-in, max quality" },
      { value: "calls", label: "Calls / transfers", hint: "Live, screened entries" },
      { value: "mix", label: "A mix of these", hint: "We'll recommend the split" },
    ],
  },
  {
    key: "volume",
    question: "What monthly volume are you aiming for?",
    helper: "A rough range is fine — caps adjust day to day.",
    choices: [
      { value: "pilot", label: "Pilot", hint: "Under 1,000 / month" },
      { value: "1k-10k", label: "1,000 – 10,000", hint: "Proving a new offer" },
      { value: "10k-50k", label: "10,000 – 50,000", hint: "Scaling a proven offer" },
      { value: "50k+", label: "50,000+", hint: "Full-scale operation" },
    ],
  },
];

const ENCOURAGEMENT = [
  "Nice — let's match you to sweepstakes entries.",
  "Great pick. Almost there.",
  "Last question before your details.",
  "One more step and you're done.",
];

const FIELD =
  "mt-2 w-full rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/60 px-4 py-3 text-sm text-[var(--color-baltic-sea-100)] placeholder:text-[var(--color-baltic-sea-600)] outline-none focus:border-[var(--color-keppel-500)]";
const LABEL = "text-sm font-medium text-[var(--color-baltic-sea-200)]";

export function SweepstakesQuiz({
  submitted,
  onSubmit,
  heading = "Get sweepstakes leads",
  sub = "Three quick questions, then your details — about a minute.",
  idPrefix = "hero",
}: {
  submitted: boolean;
  onSubmit: () => void;
  heading?: string;
  sub?: string;
  idPrefix?: string;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const id = (n: string) => `${idPrefix}-sweeps-${n}`;

  const totalSteps = STEPS.length + 1;
  const isContactStep = stepIndex === STEPS.length;
  const step = STEPS[stepIndex];

  const progress = useMemo(
    () => Math.round(((stepIndex + (submitted ? 1 : 0)) / totalSteps) * 100),
    [stepIndex, submitted, totalSteps]
  );

  const select = (key: string, value: string, multi?: boolean) => {
    setAnswers((prev) => {
      const current = prev[key] ?? [];
      if (multi) {
        const next = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value];
        return { ...prev, [key]: next };
      }
      return { ...prev, [key]: [value] };
    });
    if (!multi) {
      window.setTimeout(() => setStepIndex((i) => Math.min(i + 1, STEPS.length)), 220);
    }
  };

  const chosenLabels = useMemo(() => {
    const out: string[] = [];
    for (const st of STEPS) {
      for (const v of answers[st.key] ?? []) {
        const c = st.choices.find((x) => x.value === v);
        if (c) out.push(c.label);
      }
    }
    return out;
  }, [answers]);
  const answeredCount = chosenLabels.length;

  const canAdvance = step ? (answers[step.key]?.length ?? 0) > 0 : true;

  if (submitted) {
    return (
      <BentoCard className="p-8 text-center md:p-10" role="status" aria-live="polite">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-keppel-950)]/60 ring-1 ring-[var(--color-keppel-700)]/50">
          <ShieldCheck weight="duotone" className="h-7 w-7 text-[var(--color-keppel-400)]" />
        </div>
        <p className="mt-5 text-xl font-semibold text-[var(--color-baltic-sea-100)]">
          You're all set
        </p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
          Your campaign brief is in. A sweepstakes account manager will reach out within one
          business day with a matching plan.
        </p>
        {chosenLabels.length > 0 ? (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {chosenLabels.map((label) => (
              <span
                key={label}
                className="rounded-full border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 px-3 py-1.5 text-xs font-medium text-[var(--color-keppel-300)]"
              >
                {label}
              </span>
            ))}
          </div>
        ) : null}
      </BentoCard>
    );
  }

  return (
    <BentoCard className="p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold text-[var(--color-baltic-sea-100)]">{heading}</h2>
        <span className="shrink-0 text-xs font-medium tabular-nums text-[var(--color-baltic-sea-500)]">
          Step {stepIndex + 1} of {totalSteps}
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{sub}</p>

      <div className="mt-5">
        <div className="flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-baltic-sea-900)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--color-keppel-600)] to-[var(--color-keppel-300)] transition-[width] duration-700 ease-out"
              style={{ width: `${Math.max(progress, 8)}%` }}
            />
          </div>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-[var(--color-keppel-400)]">
            {progress}%
          </span>
        </div>
      </div>

      {answeredCount > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-keppel-950)]/50 px-3 py-1 text-xs font-medium text-[var(--color-keppel-300)]">
            <Sparkle weight="fill" className="h-3 w-3" />
            {ENCOURAGEMENT[Math.min(stepIndex, ENCOURAGEMENT.length - 1)]}
          </span>
          {chosenLabels.map((label) => (
            <span
              key={label}
              className="animate-fade-in rounded-full border border-[var(--color-baltic-sea-800)] px-3 py-1 text-xs text-[var(--color-baltic-sea-400)]"
            >
              {label}
            </span>
          ))}
        </div>
      ) : null}

      <div key={stepIndex} className="mt-6 animate-[fade-in_0.4s_ease-out]">
        {!isContactStep && step ? (
          <>
            <h3 className="text-base font-semibold text-[var(--color-baltic-sea-100)]">
              {step.question}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--color-baltic-sea-500)]">{step.helper}</p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {step.choices.map((choice) => {
                const active = (answers[step.key] ?? []).includes(choice.value);
                return (
                  <button
                    key={choice.value}
                    type="button"
                    onClick={() => select(step.key, choice.value, step.multi)}
                    aria-pressed={active}
                    className={`group flex items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 active:scale-[0.98] ${
                      active
                        ? "border-[var(--color-keppel-500)] bg-[var(--color-keppel-950)]/50 shadow-[0_12px_36px_-18px_var(--color-keppel-600)]"
                        : "border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/40 hover:-translate-y-0.5 hover:border-[var(--color-keppel-600)]/70 hover:bg-[var(--color-keppel-950)]/25 hover:shadow-[0_12px_30px_-22px_var(--color-keppel-700)]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active
                          ? "border-[var(--color-keppel-400)] bg-[var(--color-keppel-400)]"
                          : "border-[var(--color-baltic-sea-700)]"
                      }`}
                    >
                      {active ? (
                        <Check weight="bold" className="h-3 w-3 animate-scale-in text-[var(--color-keppel-950)]" />
                      ) : null}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-[var(--color-baltic-sea-100)]">
                        {choice.label}
                      </span>
                      {choice.hint ? (
                        <span className="mt-0.5 block text-xs text-[var(--color-baltic-sea-500)]">
                          {choice.hint}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(i - 1, 0))}
                className="inline-flex min-h-6 items-center gap-1.5 py-0.5 text-sm text-[var(--color-baltic-sea-500)] transition-colors hover:text-[var(--color-baltic-sea-200)] disabled:opacity-0"
              >
                <ArrowLeft weight="bold" className="h-4 w-4" />
                Back
              </button>
              <Button
                type="button"
                disabled={!canAdvance}
                onClick={() => setStepIndex((i) => Math.min(i + 1, STEPS.length))}
                className="rounded-full bg-[var(--color-keppel-400)] px-6 py-2.5 h-auto text-sm text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] disabled:opacity-40"
              >
                Continue
                <ArrowRight weight="bold" className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
          >
            <h3 className="text-base font-semibold text-[var(--color-baltic-sea-100)]">
              Where should we send your plan?
            </h3>
            <p className="mt-1.5 text-sm text-[var(--color-baltic-sea-500)]">
              Last step — we reply within one business day.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={id("name")} className={LABEL}>Name</label>
                <input id={id("name")} required placeholder="Sarah Cole" className={FIELD} />
              </div>
              <div>
                <label htmlFor={id("email")} className={LABEL}>Work email</label>
                <input id={id("email")} type="email" required placeholder="sarah@brandname.com" className={FIELD} />
              </div>
              <div>
                <label htmlFor={id("phone")} className={LABEL}>Phone</label>
                <input id={id("phone")} type="tel" placeholder="(555) 123-4567" className={FIELD} />
              </div>
              <div>
                <label htmlFor={id("offer")} className={LABEL}>Offer / landing page</label>
                <input id={id("offer")} placeholder="e.g. yourbrand.com" className={FIELD} />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(i - 1, 0))}
                className="inline-flex items-center gap-1.5 text-sm text-[var(--color-baltic-sea-500)] transition-colors hover:text-[var(--color-baltic-sea-200)]"
              >
                <ArrowLeft weight="bold" className="h-4 w-4" />
                Back
              </button>
              <Button
                type="submit"
                className="rounded-full bg-[var(--color-keppel-400)] px-6 py-2.5 h-auto text-sm text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)]"
              >
                <Lightning weight="fill" className="mr-1.5 h-4 w-4" />
                Send my brief
              </Button>
            </div>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-[var(--color-baltic-sea-500)]">
              No spam, no reselling your details.
            </p>
          </form>
        )}
      </div>
    </BentoCard>
  );
}
