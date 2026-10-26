"use client";

import { useVoiceConversation } from "@/lib/use-voice-conversation";
import { FormError } from "./field";
import { TranscriptBubble } from "./transcript";
import { VoiceOrb } from "./voice-orb";

export function TalkPanel() {
  const { status, entries, partial, error, start, end } = useVoiceConversation();

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <VoiceOrb status={status} onPress={status === "live" ? end : start} />
      <div aria-live="polite" className="text-sm text-muted-foreground empty:hidden">
        {status === "live" && <p>Listening. Just start speaking.</p>}
        {status === "reconnecting" && <p>Connection dropped. Trying to reconnect…</p>}
      </div>
      <FormError>{error}</FormError>
      <ol className="flex w-full flex-col gap-3">
        {entries.map((entry) => (
          <TranscriptBubble key={entry.key} speaker={entry.role} interrupted={entry.interrupted}>
            {entry.text}
          </TranscriptBubble>
        ))}
        {partial && (
          <TranscriptBubble speaker="user" pending>
            {partial}
          </TranscriptBubble>
        )}
      </ol>
    </div>
  );
}
