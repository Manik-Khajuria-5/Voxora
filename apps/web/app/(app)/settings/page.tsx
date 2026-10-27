import { desc, eq, schema } from "@voice-agent/db";
import { AppPage } from "@/components/app-page";
import { MemoryList } from "@/components/memory-list";
import { PhoneLinkForm } from "@/components/phone-link-form";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/session";

export default async function SettingsPage() {
  const { user } = await requireSession();
  const memories = await db
    .select({
      id: schema.memories.id,
      fact: schema.memories.fact,
      updatedAt: schema.memories.updatedAt,
    })
    .from(schema.memories)
    .where(eq(schema.memories.userId, user.id))
    .orderBy(desc(schema.memories.updatedAt));

  return (
    <AppPage title="Settings">
      <section className="flex flex-col gap-5 rounded-3xl border bg-white p-6 sm:p-8">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Phone number</h2>
          <p className="text-sm text-muted-foreground">
            Call the assistant from this number, or have it call you. Only a verified number can
            reach your history.
          </p>
        </div>
        <PhoneLinkForm current={user.phoneNumberVerified ? (user.phoneNumber ?? null) : null} />
      </section>
      <section className="flex flex-col gap-5 rounded-3xl border bg-white p-6 sm:p-8">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Memory</h2>
          <p className="text-sm text-muted-foreground">
            The assistant remembers these facts from your conversations and uses them in later ones.
          </p>
        </div>
        <MemoryList memories={memories} />
      </section>
    </AppPage>
  );
}
