"use client";

import { useRef, useState, useCallback, ReactNode, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  borderColor?: string;
  onClick?: () => void;
}

/**
 * React Bits Inspired SpotlightCard Component
 * Displays a subtle, luxurious mouse-following radial glow on hover
 */
export default function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(197, 164, 109, 0.30)",
  borderColor = "rgba(197, 164, 109, 0.90)",
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setOpacity(1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpacity(0);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-3xl transition-all duration-300",
        className
      )}
    >
      {/* Mouse-tracking Spotlight Radial Glow (rich visible gold + soft core) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, ${spotlightColor} 0%, rgba(232, 201, 135, 0.14) 28%, transparent 65%)`,
        }}
      />

      {/* Focused Cursor Specular Highlight */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 z-10"
        style={{
          opacity,
          background: `radial-gradient(180px circle at ${position.x}px ${position.y}px, rgba(255, 250, 235, 0.55) 0%, transparent 70%)`,
          mixBlendMode: "soft-light",
        }}
      />

      {/* Cursor-following Glowing Border Ring (matches card border radius) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] border-2 transition-opacity duration-300 z-20"
        style={{
          opacity,
          borderColor,
          WebkitMaskImage: `radial-gradient(300px circle at ${position.x}px ${position.y}px, #000 0%, rgba(0,0,0,0.45) 45%, transparent 80%)`,
          maskImage: `radial-gradient(300px circle at ${position.x}px ${position.y}px, #000 0%, rgba(0,0,0,0.45) 45%, transparent 80%)`,
        }}
      />

      {/* Subtle Full Border Accent on Hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] border transition-opacity duration-300 z-20"
        style={{
          opacity: opacity * 0.45,
          borderColor,
        }}
      />
      {children}
    </div>
  );
}

