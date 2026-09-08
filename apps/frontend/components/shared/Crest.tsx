"use client";

import React from "react";

interface CrestProps {
  size?: number;
  className?: string;
}

export function Crest({ size = 40, className }: CrestProps) {
  return (
    <img
      src="/logos/logo.svg"
      alt="Eureka School System Crest"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`object-contain ${className || ""}`}
    />
  );
}
