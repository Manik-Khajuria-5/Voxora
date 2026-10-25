"use client";

import { cn } from "cn";
import { motion } from "motion/react";

export function Waveform({
  levels,
  active = true,
  className,
}: {
  levels: number[];
  active?: boolean;
  className?: string;
}) {
  const bars = levels.map((level, position) => ({ level, position }));
  return (
    <div aria-hidden className="flex h-16 items-center gap-1.5">
      {bars.map(({ level, position }) => (
        <motion.span
          key={position}
          className={cn("w-1 rounded-full bg-glow", className)}
          style={{ height: `${level * 100}%` }}
          animate={active ? { scaleY: [1, 0.45, 1] } : { scaleY: 0.3 }}
          transition={
            active
              ? {
                  duration: 1.1 + (position % 4) * 0.15,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: position * 0.05,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}
