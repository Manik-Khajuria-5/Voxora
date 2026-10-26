import { CallMeButton } from "@/components/call-me-button";
import { TalkPanel } from "@/components/talk-panel";
import { requireSession } from "@/lib/session";

export default async function TalkPage() {
  const { user } = await requireSession();
  const phone = user.phoneNumberVerified ? user.phoneNumber : null;
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center gap-8 px-4 py-12 sm:px-6 text-center">
      <div className="space-y-2">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
          What's <span className="text-primary">on your mind?</span>
        </h1>
        <p className="text-muted-foreground">
          Press the button and talk. Headphones give the best results.
        </p>
      </div>
      <TalkPanel />
      {phone && <CallMeButton phoneNumber={phone} />}
    </main>
  );
}
