import { cn } from "cn";

export function SectionHeading({
  lead,
  accent,
  className,
}: {
  lead: string;
  accent: string;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-balance text-center text-3xl font-medium tracking-tight sm:text-[2.6rem] sm:leading-tight",
        className,
      )}
    >
      {lead} <span className="text-primary">{accent}</span>
    </h2>
  );
}
