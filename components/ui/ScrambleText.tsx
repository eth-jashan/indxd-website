"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface ScrambleTextProps {
  children: string;
  delay?: number;
}

export function ScrambleText({ children, delay = 0 }: ScrambleTextProps) {
  const [ref, inView] = useInView(0.1);
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const text = children;

  useEffect(() => {
    if (!inView || isComplete) return;

    const timeout = setTimeout(() => {
      let iteration = 0;
      const interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              if (i < iteration) return text[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        iteration += 0.5;
        if (iteration >= text.length) {
          clearInterval(interval);
          setDisplayText(text);
          setIsComplete(true);
        }
      }, 25);

      return () => clearInterval(interval);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [inView, text, delay, isComplete, chars]);

  return (
    <span ref={ref} style={{ display: "inline-block" }}>
      {displayText ||
        text
          .split("")
          .map(() => "\u00A0")
          .join("")}
    </span>
  );
}
