"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, ArrowRight } from "lucide-react";
import { NetworkLogo } from "@/components/ui/NetworkLogo";
import { useThemeContext } from "@/components/ThemeProvider";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme, mounted } = useThemeContext();
  const [buttonHovered, setButtonHovered] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToWaitlist = () => {
    const element = document.getElementById("waitlist-input");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => element.focus(), 800);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] px-[max(24px,5vw)] transition-all duration-300 ${
        scrolled
          ? "glass border-b border-[var(--border)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
          <NetworkLogo size={28} animated />
          indxd
        </div>

        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-[10px] bg-transparent border border-[var(--border)] cursor-pointer flex items-center justify-center transition-all duration-300 overflow-hidden hover:border-[var(--border-hover)]"
          >
            <div
              className="transition-transform duration-500"
              style={{
                transform: mounted && theme === "light" ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              {mounted && theme === "dark" ? (
                <Sun size={18} className="text-[var(--text-secondary)]" />
              ) : (
                <Moon size={18} className="text-[var(--text-secondary)]" />
              )}
            </div>
          </button>

          {/* Waitlist Button */}
          <button
            onClick={scrollToWaitlist}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            className="flex items-center gap-2 px-[18px] py-2.5 bg-transparent border rounded-[10px] cursor-pointer text-sm font-medium transition-all duration-200 relative overflow-hidden"
            style={{
              borderColor: buttonHovered ? "var(--text)" : "var(--border)",
            }}
          >
            {/* Background fill on hover */}
            <span
              className="absolute inset-0 bg-[var(--text)] transition-transform duration-300"
              style={{
                transform: buttonHovered ? "translateY(0)" : "translateY(100%)",
              }}
            />

            <span
              className="relative z-10 transition-colors duration-300"
              style={{
                color: buttonHovered ? "var(--bg)" : "var(--text)",
              }}
            >
              Join waitlist
            </span>

            <span
              className="relative z-10 flex items-center transition-transform duration-300"
              style={{
                transform: buttonHovered
                  ? "translateX(3px) rotate(90deg)"
                  : "translateX(0) rotate(0deg)",
              }}
            >
              <ArrowRight
                size={15}
                style={{
                  color: buttonHovered ? "var(--bg)" : "var(--text)",
                  transition: "color 0.3s ease",
                }}
              />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
