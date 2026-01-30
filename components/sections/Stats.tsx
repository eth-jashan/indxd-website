"use client";

import { FadeIn } from "@/components/ui/FadeIn";

const stats = [
  { value: "10×", label: "Faster" },
  { value: "85%", label: "Cost reduction" },
  { value: "340%", label: "Traffic increase" },
  { value: "2.8k", label: "Waitlist" },
];

export function Stats() {
  return (
    <section className="py-[120px] px-[max(24px,5vw)] border-b border-[var(--border)]">
      <div className="max-w-[1000px] mx-auto grid grid-cols-4 gap-8 grid-4">
        {stats.map((stat, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="text-center">
              <div className="text-[clamp(40px,6vw,56px)] font-medium tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">
                {stat.label}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
