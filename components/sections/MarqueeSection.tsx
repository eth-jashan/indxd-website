"use client";

import { Marquee } from "@/components/ui/Marquee";

const reviews = [
  "Finally, SEO content that doesn't feel like AI slop.",
  "Went from 12 to 200+ pages in a month.",
  "The context upload is genius. It uses our real data.",
  "Our content team was skeptical. Now they can't live without it.",
  "Quality at scale actually exists.",
  "This is the only AI writing tool that works.",
];

export function MarqueeSection() {
  return (
    <section className="py-12 border-t border-b border-[var(--border)] bg-[var(--bg-alt)]">
      <Marquee speed={35}>
        <div className="flex gap-12 px-6">
          {reviews.map((review, i) => (
            <span
              key={i}
              className="text-sm text-[var(--text-secondary)] whitespace-nowrap italic"
            >
              &ldquo;{review}&rdquo;{" "}
              <span className="text-[var(--text-muted)] mx-6">&#10022;</span>
            </span>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
