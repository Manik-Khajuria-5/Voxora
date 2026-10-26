import { cn } from "cn";
import type { ReactNode } from "react";

export function TranscriptBubble({
  speaker,
  interrupted = false,
  pending = false,
  children,
}: {
  speaker: string;
  interrupted?: boolean;
  pending?: boolean;
  children: ReactNode;
}) {
  const fromUser = speaker === "user";
  return (
    <li
      className={cn(
        "max-w-[85%] rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed",
        fromUser
          ? "self-end rounded-br-md bg-primary text-primary-foreground"
          : "self-start rounded-bl-md border bg-white",
        pending && "opacity-70",
      )}
    >
      <span className="sr-only">{fromUser ? "You: " : "Assistant: "}</span>
      {children}
      {interrupted && <span className="opacity-75"> (interrupted)</span>}
    </li>
  );
}
