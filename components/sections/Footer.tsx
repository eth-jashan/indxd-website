"use client";

import { NetworkLogo } from "@/components/ui/NetworkLogo";

export function Footer() {
  return (
    <footer className="py-16 px-[max(24px,5vw)] border-t border-[var(--border)] bg-[var(--bg-alt)]">
      <div className="max-w-[1200px] mx-auto flex justify-between items-end flex-wrap gap-8">
        <div>
          <div className="flex items-center gap-2.5 text-[15px] font-semibold mb-2">
            <NetworkLogo size={20} />
            indxd
          </div>
          <p className="text-[13px] text-[var(--text-muted)] m-0">
            Get indexed. Stay indexed.
          </p>
        </div>

        <div className="font-mono text-[11px] text-[var(--text-muted)] text-right leading-relaxed">
          <div>&copy; 2025 indxd</div>
          <div>Built with unreasonable standards</div>
        </div>
      </div>
    </footer>
  );
}
