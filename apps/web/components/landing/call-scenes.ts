export type CallLine = {
  speaker: "you" | "assistant" | "event";
  text: string;
  cutOff?: boolean;
  verified?: boolean;
};

export type CallScene = {
  label: string;
  channel: "browser" | "phone";
  lines: CallLine[];
};

export const callScenes: CallScene[] = [
  {
    label: "Cut in",
    channel: "browser",
    lines: [
      { speaker: "you", text: "What should I cook tonight?" },
      {
        speaker: "assistant",
        text: "A mushroom risotto would be lovely. Start by slicing the",
        cutOff: true,
      },
      { speaker: "you", text: "Wait, something quicker." },
      { speaker: "assistant", text: "Sure. Garlic noodles take about fifteen minutes." },
    ],
  },
  {
    label: "Remember",
    channel: "browser",
    lines: [
      { speaker: "you", text: "Where did we leave my interview practice?" },
      { speaker: "event", text: "Searching past conversations" },
      {
        speaker: "assistant",
        text: "You were happy with your introduction, but the teamwork story ran long.",
      },
      { speaker: "you", text: "Right, let's shorten that one." },
    ],
  },
  {
    label: "By phone",
    channel: "phone",
    lines: [
      { speaker: "event", text: "Call from your verified number", verified: true },
      { speaker: "assistant", text: "Hi Maya, it's your assistant. How can I help?" },
      { speaker: "you", text: "I'm walking to the station. Help me plan my day." },
      { speaker: "assistant", text: "Happy to. What has to be done before lunch?" },
    ],
  },
];
