import { AudioLines, Brain, Globe, Phone, PhoneIncoming, Search, User } from "lucide-react";
import type { ReactNode } from "react";
import { Waveform } from "../waveform";

const callerLevels = [0.3, 0.55, 0.9, 0.5, 1, 0.7, 0.4, 0.85, 0.6, 0.3];
const interruptLevels = [0.4, 0.8, 1, 0.6, 0.9, 0.45];
const agentLevels = [0.35, 0.6, 0.95, 0.7, 0.5, 1, 0.8, 0.55, 0.9, 0.65, 0.4, 0.75, 0.5, 0.3];

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="surface-call flex min-h-88 flex-col justify-center gap-6 rounded-3xl p-6 text-white sm:p-9">
      {children}
    </div>
  );
}

function Avatar({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary [&_svg]:size-4">
      {children}
    </span>
  );
}

export function TurnTakingVisual() {
  return (
    <Panel>
      <div className="flex items-center gap-4">
        <Avatar>
          <User aria-label="You" />
        </Avatar>
        <Waveform levels={callerLevels} />
        <span className="ml-auto">
          <Waveform levels={interruptLevels} />
        </span>
      </div>
      <div className="flex justify-between gap-3 text-xs font-medium text-deep">
        <span className="rounded-full bg-white px-3 py-1.5">You pause, it waits</span>
        <span className="rounded-full bg-white px-3 py-1.5">You cut in, it stops</span>
      </div>
      <div className="flex items-center gap-4">
        <Avatar>
          <AudioLines aria-label="Assistant" />
        </Avatar>
        <Waveform levels={agentLevels} className="bg-white/85" />
      </div>
    </Panel>
  );
}

export function MemoryVisual() {
  return (
    <Panel>
      <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-white/15 px-4 py-3 text-sm">
        What was that book I wanted to read?
      </p>
      <p className="flex items-center gap-2 text-xs text-white/80">
        <Search className="size-3.5" aria-hidden /> Searching past conversations
      </p>
      <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-deep">
        You mentioned The Left Hand of Darkness when we talked about your trip.
      </p>
      <p className="flex items-center gap-2 text-xs text-white/80">
        <Brain className="size-3.5" aria-hidden /> Remembered: enjoys science fiction
      </p>
    </Panel>
  );
}

const channels = [
  { icon: Globe, title: "Browser", detail: "Press one button and start speaking" },
  { icon: PhoneIncoming, title: "Call in", detail: "Ring it from your verified number" },
  { icon: Phone, title: "Call me", detail: "Ask it to ring you instead" },
];

export function ChannelsVisual() {
  return (
    <Panel>
      <ul className="space-y-4">
        {channels.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
            <Avatar>
              <Icon aria-hidden />
            </Avatar>
            <div>
              <p className="font-medium">{title}</p>
              <p className="text-sm text-white/75">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
