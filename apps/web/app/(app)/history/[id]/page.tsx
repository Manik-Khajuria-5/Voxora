import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TranscriptBubble } from "@/components/transcript";
import { channelLabel, formatDate, formatDuration } from "@/lib/format";
import { getConversation } from "@/lib/history";
import { requireSession } from "@/lib/session";
import { conversationCost } from "@/lib/usage";
import { isUuid } from "@/lib/uuid";

export default async function TranscriptPage({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireSession();
  const { id } = await params;
  if (!isUuid(id)) notFound();
  const found = await getConversation(user.id, id);
  if (!found) notFound();
  const { conversation, messages } = found;
  const cost = await conversationCost(conversation.id);

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
      <Link href="/history" className="flex items-center gap-2 self-start text-sm text-primary">
        <ArrowLeft className="size-4" aria-hidden /> History
      </Link>
      <div className="space-y-1">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {conversation.title ?? "Untitled conversation"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {formatDate(conversation.startedAt)} · {channelLabel[conversation.channel]}
          {conversation.durationSec !== null && ` · ${formatDuration(conversation.durationSec)}`}
          {cost !== null && ` · about $${cost.toFixed(3)}`}
        </p>
      </div>
      {conversation.summary && (
        <p className="rounded-2xl border bg-white p-5 text-sm leading-relaxed">
          {conversation.summary}
        </p>
      )}
      <ol className="flex flex-col gap-3">
        {messages
          .filter((message) => message.role !== "system")
          .map((message) => (
            <TranscriptBubble
              key={message.seq}
              speaker={message.role}
              interrupted={message.interrupted}
            >
              {message.content}
            </TranscriptBubble>
          ))}
      </ol>
      {messages.length === 0 && (
        <p className="text-sm text-muted-foreground">No messages were saved.</p>
      )}
    </main>
  );
}
