"use client";

import { useMouse } from "@/hooks/useMouse";
import { useThemeContext } from "@/components/ThemeProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { Philosophy } from "@/components/sections/Philosophy";
import { Features } from "@/components/sections/Features";
import { Stats } from "@/components/sections/Stats";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const mouse = useMouse();
  const { theme, mounted } = useThemeContext();

  return (
    <div className="min-h-screen relative">
      <ScrollProgress />

      {/* Subtle cursor glow */}
      {mounted && (
        <div
          className="fixed pointer-events-none z-0"
          style={{
            top: mouse.y - 150,
            left: mouse.x - 150,
            width: 300,
            height: 300,
            background:
              theme === "dark"
                ? "radial-gradient(circle, rgba(255,255,255,0.015) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(0,0,0,0.01) 0%, transparent 70%)",
          }}
        />
      )}

      <Navigation />
      <Hero />
      <MarqueeSection />
      <Philosophy />
      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}
