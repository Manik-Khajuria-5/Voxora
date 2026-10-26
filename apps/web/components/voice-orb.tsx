"use client";

import { Loader2, Mic, PhoneOff } from "lucide-react";
import { motion } from "motion/react";
import type { CallStatus } from "@/lib/use-voice-conversation";
import { Waveform } from "./waveform";

const levels = [0.3, 0.55, 0.8, 0.5, 1, 0.7, 0.9, 0.6, 1, 0.5, 0.8, 0.55, 0.3];
const rings = [0, 1.2];

const actionLabel: Record<CallStatus, string> = {
  idle: "Start talking",
  connecting: "Connecting…",
  live: "End conversation",
  reconnecting: "Reconnecting…",
  ending: "Ending…",
};

export function VoiceOrb({ status, onPress }: { status: CallStatus; onPress: () => void }) {
  const live = status === "live";
  const busy = status !== "live" && status !== "idle";
  const Icon = busy ? Loader2 : live ? PhoneOff : Mic;

  return (
    <div className="surface-call flex w-full flex-col items-center gap-8 rounded-3xl px-6 py-12 text-white shadow-xl shadow-deep/15">
      <div className="relative flex size-40 items-center justify-center">
        {live &&
          rings.map((delay) => (
            <motion.span
              key={delay}
              aria-hidden
              className="absolute inset-0 rounded-full border border-glow"
              initial={{ scale: 0.85, opacity: 0.7 }}
              animate={{ scale: 1.35, opacity: 0 }}
              transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, delay }}
            />
          ))}
        <motion.button
          type="button"
          onClick={onPress}
          disabled={busy}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className={`relative flex size-36 flex-col items-center justify-center gap-2 rounded-full text-sm font-medium shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-glow disabled:opacity-80 ${
            live ? "bg-destructive text-white" : "bg-white text-deep"
          }`}
        >
          <Icon className={`size-7 ${busy ? "animate-spin" : ""}`} strokeWidth={1.6} aria-hidden />
          {actionLabel[status]}
        </motion.button>
      </div>
      <Waveform levels={levels} active={live} />
    </div>
  );
}
