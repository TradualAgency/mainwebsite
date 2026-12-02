"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { HomeSelfTest } from "@/content";
import { fillTemplate } from "@/lib/fill-template";
import { Band, ConceptButton, SectionLabel } from "@/components/v3/primitives";

type Answer = "yes" | "no" | null;

// De startlampjes uit de Figma: rood = nog open, goud = "Yes", rode ring = "No" (blinde vlek).
function Light({ answer, size }: { answer: Answer; size: "sm" | "lg" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "shrink-0 rounded-full transition-colors duration-300",
        size === "lg" ? "size-4" : "size-3",
        answer === "yes" && "bg-[var(--hc-gold)]",
        answer === "no" && "border-2 border-[var(--hc-ember)] bg-transparent",
        answer === null && "bg-[var(--hc-ember)]"
      )}
    />
  );
}

// Band 08 · Self-test (Figma 15:604). Het enige interactieve blok: per vraag Yes/No, de
// lampjes en de teller lopen mee, en vanaf drie keer "No" verschijnt de audit-knop.
export function SelfTest({ selfTest }: { selfTest: HomeSelfTest }) {
  const [answers, setAnswers] = useState<Answer[]>(() => selfTest.questions.map(() => null));
  const answeredCount = answers.filter(Boolean).length;
  const blindSpots = answers.filter((a) => a === "no").length;
  const showCta = blindSpots >= selfTest.blindSpotThreshold;

  function answer(index: number, value: Exclude<Answer, null>) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? (a === value ? null : value) : a)));
  }

  return (
    <Band tone="dark" innerClassName="grid lg:grid-cols-2">
      <div className="flex flex-col gap-6 border-b border-[var(--hc-border)] px-6 py-16 md:px-12 md:py-24 lg:border-r lg:border-b-0">
        <SectionLabel>{selfTest.label}</SectionLabel>
        <h2 className="hc-h2 max-w-[493px] text-[var(--hc-fg)]">{selfTest.title}</h2>
        <p className="hc-body-l max-w-[493px] text-[var(--hc-fg-muted)]">{selfTest.intro}</p>
        <div className="flex items-center gap-3">
          {answers.map((a, i) => (
            <Light key={i} answer={a} size="lg" />
          ))}
          <p className="hc-mono text-[var(--hc-fg-subtle)]" aria-live="polite">
            {fillTemplate(selfTest.progress, { answered: answeredCount, total: selfTest.questions.length })}
          </p>
        </div>
        {showCta && (
          <ConceptButton href={selfTest.cta.href} arrow className="self-start">
            {selfTest.cta.label}
          </ConceptButton>
        )}
      </div>

      <ol className="flex flex-col justify-center px-6 py-10 md:px-12 md:py-16">
        {selfTest.questions.map((question, i) => (
          <li
            key={question}
            className={cn(
              "flex items-center gap-4 py-4",
              i < selfTest.questions.length - 1 && "border-b border-[var(--hc-border)]"
            )}
          >
            <Light answer={answers[i]} size="sm" />
            <p id={`hc-q-${i}`} className="hc-body flex-1 text-[var(--hc-fg)]">
              {question}
            </p>
            <div role="group" aria-labelledby={`hc-q-${i}`} className="hc-mono flex shrink-0 items-center gap-1.5">
              {(["yes", "no"] as const).map((value, j) => (
                <span key={value} className="flex items-center gap-1.5">
                  {j > 0 && <span className="text-[var(--hc-fg-subtle)]">/</span>}
                  <button
                    type="button"
                    aria-pressed={answers[i] === value}
                    onClick={() => answer(i, value)}
                    className={cn(
                      "rounded px-0.5 transition-colors hover:text-[var(--hc-fg)] focus-visible:outline-2 focus-visible:outline-[var(--hc-gold)]",
                      answers[i] === value
                        ? "text-[var(--hc-fg)] underline underline-offset-4"
                        : "text-[var(--hc-fg-subtle)]"
                    )}
                  >
                    {value === "yes" ? selfTest.yes : selfTest.no}
                  </button>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Band>
  );
}
