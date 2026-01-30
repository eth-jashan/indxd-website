"use client";

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
}

export function Marquee({ children, speed = 35 }: MarqueeProps) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex w-fit"
        style={{
          animation: `marquee ${speed}s linear infinite`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
