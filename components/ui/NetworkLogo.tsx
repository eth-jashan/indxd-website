"use client";

import { useState } from "react";

interface NetworkLogoProps {
  size?: number;
  color?: string;
  animated?: boolean;
  className?: string;
}

export function NetworkLogo({
  size = 28,
  color = "currentColor",
  animated = false,
  className,
}: NetworkLogoProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      onMouseEnter={() => animated && setIsHovered(true)}
      onMouseLeave={() => animated && setIsHovered(false)}
      style={{ cursor: animated ? "pointer" : "default" }}
    >
      {/* Connection lines */}
      <line
        x1="14"
        y1="14"
        x2="34"
        y2="14"
        stroke={color}
        strokeWidth="2"
        style={{
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.5 : 0.3,
        }}
      />
      <line
        x1="14"
        y1="14"
        x2="14"
        y2="34"
        stroke={color}
        strokeWidth="2"
        style={{
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.5 : 0.3,
        }}
      />
      <line
        x1="14"
        y1="14"
        x2="34"
        y2="34"
        stroke={color}
        strokeWidth="2"
        style={{
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.5 : 0.3,
        }}
      />
      <line
        x1="34"
        y1="14"
        x2="34"
        y2="34"
        stroke={color}
        strokeWidth="2"
        style={{
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.5 : 0.3,
        }}
      />
      <line
        x1="14"
        y1="34"
        x2="34"
        y2="34"
        stroke={color}
        strokeWidth="2"
        style={{
          transition: "opacity 0.3s ease",
          opacity: isHovered ? 0.5 : 0.3,
        }}
      />

      {/* Nodes */}
      <circle
        cx="14"
        cy="14"
        r="5"
        fill={color}
        style={{
          transition: "fill-opacity 0.3s ease",
          fillOpacity: isHovered ? 0.7 : 0.45,
        }}
      />
      <circle
        cx="34"
        cy="14"
        r="5"
        fill={color}
        style={{
          transition: "fill-opacity 0.3s ease",
          fillOpacity: isHovered ? 0.7 : 0.45,
        }}
      />
      <circle
        cx="14"
        cy="34"
        r="5"
        fill={color}
        style={{
          transition: "fill-opacity 0.3s ease",
          fillOpacity: isHovered ? 0.7 : 0.45,
        }}
      />
      {/* Primary node - larger */}
      <circle
        cx="34"
        cy="34"
        r={isHovered ? 8 : 7}
        fill={color}
        style={{ transition: "r 0.3s ease" }}
      />
    </svg>
  );
}
