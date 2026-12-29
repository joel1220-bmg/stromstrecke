"use client";

import { useState } from "react";
import { QUESTIONS, sendCount, type QuestionId } from "@/lib/count";
import { OFFER_PAGE } from "@/lib/copy";

/** One voluntary click, counted as a sum. The thank-you is gone on reload. */
export function QuickQuestion({ id }: { id: QuestionId }) {
  const [done, setDone] = useState(false);
  const { text, answers } = QUESTIONS[id];
  return (
    <section aria-label={text} className="no-print mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <h2 className="serif text-xl text-paper">{text}</h2>
      <p role="status" className="mt-2 text-muted">
        {done ? OFFER_PAGE.questionThanks : OFFER_PAGE.questionHint}
      </p>
      {done ? null : (
        <div className="mt-4 flex flex-wrap gap-3">
          {Object.entries(answers).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                sendCount(`antwort_${id}_${key}`);
                setDone(true);
              }}
              className="inline-flex min-h-12 items-center rounded-full border-2 border-accent bg-surface px-6 font-semibold text-accent hover:bg-accent-tint"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
