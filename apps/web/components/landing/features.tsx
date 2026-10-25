import { CircleCheck } from "lucide-react";
import { PillTabsList, PillTabsTrigger } from "../ui/pill-tabs";
import { Tabs, TabsContent } from "../ui/tabs";
import { ChannelsVisual, MemoryVisual, TurnTakingVisual } from "./call-visual";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const tabs = [
  {
    value: "natural",
    label: "Feels natural",
    visual: <TurnTakingVisual />,
    points: [
      { title: "Waits for you", detail: "Listens for the end of your turn before it answers" },
      { title: "Stops when you cut in", detail: "Interrupt at any time and it starts listening" },
      { title: "Speaks as it thinks", detail: "Replies begin before the full answer is written" },
    ],
  },
  {
    value: "memory",
    label: "Remembers you",
    visual: <MemoryVisual />,
    points: [
      { title: "Keeps the useful facts", detail: "Saves what matters and uses it next time" },
      { title: "Searches past talks", detail: "Looks up earlier conversations while you speak" },
      { title: "Writes it all down", detail: "Every conversation gets a transcript and a summary" },
    ],
  },
  {
    value: "anywhere",
    label: "Works anywhere",
    visual: <ChannelsVisual />,
    points: [
      { title: "No app to install", detail: "All you need is a browser and a microphone" },
      { title: "One memory everywhere", detail: "Phone and browser share the same history" },
      { title: "Recovers from drops", detail: "Reconnects by itself when your network blips" },
    ],
  },
];

export function Features() {
  return (
    <section id="features" className="surface-mist scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl space-y-12">
        <SectionHeading lead="Made for" accent="Real Conversations" />
        <Tabs defaultValue="natural" className="gap-12">
          <PillTabsList>
            {tabs.map((tab) => (
              <PillTabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-xs sm:py-3 sm:text-base"
              >
                {tab.label}
              </PillTabsTrigger>
            ))}
          </PillTabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <Reveal className="grid items-center gap-12 lg:grid-cols-2">
                <ul className="space-y-8">
                  {tab.points.map((point) => (
                    <li key={point.title} className="flex gap-3">
                      <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                      <div className="space-y-1">
                        <h3 className="font-medium text-primary">{point.title}</h3>
                        <p className="text-sm text-muted-foreground">{point.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                {tab.visual}
              </Reveal>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
