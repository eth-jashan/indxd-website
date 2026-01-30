"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { NetworkLogo } from "@/components/ui/NetworkLogo";
import { WaitlistForm } from "@/components/WaitlistForm";

export function CTA() {
  return (
    <section
      id="waitlist"
      className="py-40 px-[max(24px,5vw)] max-w-[560px] mx-auto text-center"
    >
      <FadeIn>
        <div className="w-14 h-14 rounded-[14px] bg-[var(--bg-alt)] border border-[var(--border)] flex items-center justify-center mx-auto mb-6">
          <NetworkLogo size={32} animated />
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <h2 className="text-[clamp(36px,6vw,52px)] font-medium tracking-tight mb-4">
          Ready?
        </h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="text-body text-[var(--text-secondary)] mb-10">
          We&apos;re opening access slowly. Join the waitlist.
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <WaitlistForm className="max-w-[440px] mx-auto" />
      </FadeIn>

      <FadeIn delay={0.25}>
        <p className="text-xs text-[var(--text-muted)] mt-6">
          No spam. One email when it&apos;s your turn.
        </p>
      </FadeIn>
    </section>
  );
}
