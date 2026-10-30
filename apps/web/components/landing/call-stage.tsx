"use client";

import { cn } from "cn";
import { AudioLines, Globe, Pause, Phone, Play, Search, ShieldCheck } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Waveform } from "../waveform";
import { type CallLine, callScenes } from "./call-scenes";

const lineMs = 2600;
const sceneEndMs = 4200;
const orbLevels = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.95, 0.5, 0.75, 0.4];

const channels = [
  { id: "browser", icon: Globe, label: "Browser" },
  { id: "phone", icon: Phone, label: "Phone" },
] as const;

const captions = [
  { title: "Reach it your way", detail: "Open a browser tab, or use any phone" },
  { title: "Talk over it", detail: "It stops and listens when you cut in" },
  { title: "Carry on later", detail: "Past conversations stay within reach" },
];

const statusFor: Record<CallLine["speaker"], string> = {
  you: "Listening",
  assistant: "Speaking",
  event: "One moment",
};

function Connector({ active }: { active: boolean }) {
  return (
    <div aria-hidden className="relative hidden border-t border-dashed border-glow/40 lg:block">
      {active && (
        <motion.span
          className="absolute -top-1 size-2 rounded-full bg-glow shadow-[0_0_12px_var(--glow)]"
          initial={{ left: "0%", opacity: 0 }}
          animate={{ left: "96%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      )}
    </div>
  );
}

function Line({ line, shown }: { line: CallLine; shown: boolean }) {
  const EventIcon = line.verified ? ShieldCheck : Search;
  return (
    <li
      className={cn(
        "max-w-[88%] text-sm leading-relaxed transition duration-500 motion-reduce:transition-none",
        !shown && "translate-y-2 opacity-0",
        line.speaker === "you" && "self-end rounded-2xl rounded-br-md bg-white/12 px-4 py-2.5",
        line.speaker === "assistant" && "rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-deep",
        line.speaker === "event" && "flex items-center gap-2 py-1 text-xs text-glow",
      )}
    >
      {line.speaker === "event" ? (
        <EventIcon className="size-3.5 shrink-0" aria-hidden />
      ) : (
        <span className="sr-only">{line.speaker === "you" ? "You: " : "Assistant: "}</span>
      )}
      {line.text}
      {line.cutOff && <span className="text-primary"> … stopped</span>}
    </li>
  );
}

export function CallStage() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [step, setStep] = useState(1);
  const [playing, setPlaying] = useState(true);

  const scene = callScenes[sceneIndex] ?? callScenes[0];
  const lastStep = (scene?.lines.length ?? 1) - 1;
  const running = playing && visible;

  useEffect(() => {
    if (!reducedMotion) return;
    setPlaying(false);
    setStep(Number.MAX_SAFE_INTEGER);
  }, [reducedMotion]);

  useEffect(() => {
    if (!running) return;
    const finished = step >= lastStep;
    const timer = setTimeout(
      () => {
        if (finished) setSceneIndex((index) => (index + 1) % callScenes.length);
        setStep(finished ? 0 : step + 1);
      },
      finished ? sceneEndMs : lineMs,
    );
    return () => clearTimeout(timer);
  }, [running, step, lastStep]);

  function selectScene(index: number) {
    setSceneIndex(index);
    setStep(playing ? 0 : Number.MAX_SAFE_INTEGER);
  }

  const speaker = scene?.lines[Math.min(step, lastStep)]?.speaker ?? "you";

  return (
    <div
      ref={stage}
      className="surface-console overflow-hidden rounded-3xl text-left text-white shadow-2xl shadow-deep/25"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <p className="text-sm font-medium text-white/80">Example conversation</p>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause example" : "Play example"}
          className="flex size-9 items-center justify-center rounded-full border border-white/20 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-glow"
        >
          {playing ? (
            <Pause className="size-4 fill-current" aria-hidden />
          ) : (
            <Play className="size-4 fill-current" aria-hidden />
          )}
        </button>
      </div>

      <fieldset className="flex justify-center gap-2 px-4 pt-6">
        <legend className="sr-only">Choose an example</legend>
        {callScenes.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === sceneIndex}
            onClick={() => selectScene(index)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-glow",
              index === sceneIndex
                ? "border-glow bg-primary"
                : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10",
            )}
          >
            {label}
          </button>
        ))}
      </fieldset>

      <div className="grid items-center gap-8 px-5 py-8 sm:px-10 lg:grid-cols-[9rem_1fr_12rem_3.5rem_22rem] lg:gap-4 lg:pt-10 lg:pb-14">
        <ul className="hidden space-y-4 lg:block">
          {channels.map(({ id, icon: Icon, label }) => (
            <li
              key={id}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-medium transition-colors duration-500",
                scene?.channel === id
                  ? "border-glow bg-glow/15"
                  : "border-white/10 bg-white/5 text-white/60",
              )}
            >
              <Icon className="size-4 text-glow" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        <Connector active={running && speaker === "you"} />
        <div className="relative flex flex-col items-center gap-4">
          <div className="relative flex size-36 items-center justify-center rounded-full border border-glow/60 bg-glow/10 shadow-[0_0_70px_-12px_var(--glow)] lg:size-48">
            <span aria-hidden className="absolute inset-3 rounded-full border border-glow/20" />
            <Waveform
              levels={orbLevels}
              active={running && speaker !== "event"}
              className={speaker === "assistant" ? "bg-white" : undefined}
            />
          </div>
          <p className="flex items-center gap-2 text-sm text-white/80 lg:absolute lg:top-full lg:mt-4">
            <AudioLines className="size-4 text-glow" aria-hidden />
            {statusFor[speaker]}
          </p>
        </div>
        <Connector active={running && speaker === "assistant"} />
        <div className="grid">
          {callScenes.map(({ label, lines }, index) => (
            <ol
              key={label}
              className={cn(
                "flex flex-col items-start justify-center gap-3 [grid-area:1/1]",
                index !== sceneIndex && "invisible",
              )}
            >
              {lines.map((line, position) => (
                <Line
                  key={line.text}
                  line={line}
                  shown={index === sceneIndex && position <= step}
                />
              ))}
            </ol>
          ))}
        </div>
      </div>

      <ul className="hidden gap-8 px-10 pb-9 sm:grid sm:grid-cols-3">
        {captions.map(({ title, detail }) => (
          <li key={title} className="space-y-1 border-t border-white/15 pt-4">
            <p className="text-sm font-medium text-glow">{title}</p>
            <p className="text-sm text-white/70">{detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
