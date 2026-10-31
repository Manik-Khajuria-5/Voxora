import { cn } from "cn";
import type { ReactNode } from "react";

export function PillBar({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <header className="sticky top-3 z-20 px-3 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border bg-white/95 py-2.5 pr-3 pl-4 backdrop-blur-md sm:pl-6",
          className,
        )}
      >
        {children}
      </div>
    </header>
  );
}
