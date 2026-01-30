"use client";

import { FadeIn } from "@/components/ui/FadeIn";

export function Philosophy() {
  return (
    <section className="py-40 px-[max(24px,5vw)] max-w-[720px] mx-auto">
      <FadeIn>
        <h2 className="text-heading mb-10">Most AI content is garbage.</h2>
      </FadeIn>

      <div className="text-body text-[var(--text-secondary)] flex flex-col gap-7">
        <FadeIn delay={0.1}>
          <p className="m-0">
            We&apos;ve seen it all — thin pages that rank for a week then
            vanish, content farms that erode trust, &ldquo;optimization&rdquo;
            that optimizes for bots instead of humans.
          </p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="m-0">
            <span className="text-[var(--text)]">
              We built indxd because we wanted something different.
            </span>{" "}
            Content that uses your real data. Pages that answer real questions.
            SEO that compounds instead of collapses.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="m-0">
            Upload your context — product docs, user research, analytics. Our AI
            extracts facts and insights that make content actually useful. No
            slop. No shortcuts. No &ldquo;good enough.&rdquo;
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
