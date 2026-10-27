import Link from "next/link";
import { AppPage } from "@/components/app-page";
import { channelLabel, formatDate, formatDuration } from "@/lib/format";
import { listConversations } from "@/lib/history";
import { requireSession } from "@/lib/session";

export default async function HistoryPage() {
  const { user } = await requireSession();
  const conversations = await listConversations(user.id);

  return (
    <AppPage title="History">
      {conversations.length === 0 && (
        <p className="rounded-2xl border bg-white p-6 text-muted-foreground">
          No conversations yet.{" "}
          <Link href="/talk" className="font-medium text-primary hover:underline">
            Start your first one
          </Link>
        </p>
      )}
      <ul className="flex flex-col gap-3">
        {conversations.map((conversation) => (
          <li key={conversation.id}>
            <Link
              href={`/history/${conversation.id}`}
              className="block rounded-2xl border bg-white p-5 transition hover:border-primary hover:shadow-md hover:shadow-deep/5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{conversation.title ?? "Untitled conversation"}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatDate(conversation.startedAt)}
                </span>
              </div>
              <div className="mt-1 flex gap-3 text-xs text-muted-foreground">
                <span>{channelLabel[conversation.channel]}</span>
                <span>{formatDuration(conversation.durationSec)}</span>
                {conversation.status !== "ended" && <span>{conversation.status}</span>}
              </div>
              {conversation.summary && (
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {conversation.summary}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </AppPage>
  );
}
