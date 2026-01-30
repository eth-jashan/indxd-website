"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { NetworkLogo } from "@/components/ui/NetworkLogo";
import { FadeIn } from "@/components/ui/FadeIn";
import { ScrambleText } from "@/components/ui/ScrambleText";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const scrollToWaitlist = () => {
    const element = document.getElementById("waitlist-input");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => element.focus(), 800);
    }
  };

  const scrollToHow = () => {
    const element = document.getElementById("how");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex flex-col justify-center px-[max(24px,5vw)] pt-[140px] pb-[100px] max-w-[1200px] mx-auto relative">
      {/* Floating Logo Mark */}
      <FadeIn>
        <div className="w-16 h-16 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] flex items-center justify-center mb-8">
          <NetworkLogo size={36} animated />
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <p className="text-label text-[var(--text-muted)] mb-5">
          Programmatic SEO
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <h1 className="text-hero m-0 mb-8 max-w-[900px]">
          <ScrambleText delay={0.2}>Get indexed</ScrambleText>
          <br />
          <span className="text-[var(--text-secondary)]">
            <ScrambleText delay={0.4}>at scale</ScrambleText>
          </span>
        </h1>
      </FadeIn>

      <FadeIn delay={0.25}>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-[480px] mb-12">
          Upload your context. AI discovers keywords. Generate hundreds of pages
          grounded in your real data. No slop.
        </p>
      </FadeIn>

      <FadeIn delay={0.35}>
        <div className="flex items-center gap-6 flex-wrap">
          <MagneticButton variant="primary" onClick={scrollToWaitlist}>
            Join the waitlist
            <ArrowRight size={18} />
          </MagneticButton>
          <button
            onClick={scrollToHow}
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--text-secondary)] bg-transparent border-none cursor-pointer relative group"
          >
            How it works
            <ChevronDown size={18} />
            <span className="absolute bottom-[-2px] left-0 h-px bg-[var(--text)] w-0 group-hover:w-full transition-all duration-300" />
          </button>
        </div>
      </FadeIn>

      {/* Scroll line */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-px h-12 opacity-50"
        style={{
          background:
            "linear-gradient(180deg, var(--text-muted) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
