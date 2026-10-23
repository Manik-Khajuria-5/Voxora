import { AudioLines } from "lucide-react";
import Link from "next/link";

export function Brand({ href = "/", compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <AudioLines className="size-4" aria-hidden />
      </span>
      <span className={compact ? "max-sm:sr-only" : undefined}>Voice Agent</span>
    </Link>
  );
}
