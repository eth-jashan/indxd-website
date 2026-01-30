"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { TiltCard } from "@/components/ui/TiltCard";

const features = [
  {
    title: "Context-aware",
    desc: "Upload docs. AI extracts facts. Content that knows your product.",
  },
  {
    title: "Keywords discovered",
    desc: "No research needed. AI finds opportunities from your context.",
  },
  {
    title: "Scale without sacrifice",
    desc: "Hundreds of pages. Each unique, accurate, useful.",
  },
  {
    title: "Quality that ships",
    desc: "Built-in QA. Auto-approve good, flag the rest.",
  },
];

export function Features() {
  return (
    <section
      id="how"
      className="py-[120px] px-[max(24px,5vw)] pb-40 bg-[var(--bg-alt)]"
    >
      <div className="max-w-[1200px] mx-auto">
        <FadeIn>
          <p className="text-label text-[var(--text-muted)] mb-4">
            How it works
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h2 className="text-section mb-[72px]">
            Upload &rarr; Discover &rarr; Generate
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 gap-4 grid-2">
          {features.map((feature, i) => (
            <FadeIn key={i} delay={0.15 + i * 0.08}>
              <TiltCard className="h-full">
                <div className="p-10 bg-[var(--bg-card)] border border-[var(--border)] rounded-[20px] h-full">
                  <div className="text-mono text-[var(--text-muted)] mb-6">
                    0{i + 1}
                  </div>
                  <h3 className="text-2xl font-medium tracking-tight mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-small text-[var(--text-secondary)] m-0">
                    {feature.desc}
                  </p>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
