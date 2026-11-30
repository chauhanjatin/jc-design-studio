"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

export type UiSoundType = "click" | "hover" | "toggle" | "swoosh" | "chime";

interface AudioContextType {
  musicEnabled: boolean;
  toggleMusic: () => void;
  playUiSound: (type?: UiSoundType) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

/**
 * Zero-asset Web Audio engine providing subtle UI micro-sounds and an optional
 * generative F# major 9 ambient synth pad toggled from the left sound widget.
 */
export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [musicEnabled, setMusicEnabled] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientOscillatorsRef = useRef<OscillatorNode[]>([]);
  const ambientGainRef = useRef<GainNode | null>(null);

  const getAudioContext = (): AudioContext | null => {
    if (typeof window === "undefined") return null;

    if (!audioCtxRef.current) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }

    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume();
    }

    return audioCtxRef.current;
  };

  const playTone = (
    ctx: AudioContext,
    {
      type,
      startFreq,
      endFreq,
      startGain,
      duration,
      delay = 0,
    }: {
      type: OscillatorType;
      startFreq: number;
      endFreq?: number;
      startGain: number;
      duration: number;
      delay?: number;
    }
  ) => {
    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration * 0.65);
    }

    gain.gain.setValueAtTime(startGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const playUiSound = (type: UiSoundType = "click") => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      if (type === "click") {
        playTone(ctx, { type: "sine", startFreq: 440, endFreq: 880, startGain: 0.15, duration: 0.08 });
      } else if (type === "hover") {
        playTone(ctx, { type: "triangle", startFreq: 620, startGain: 0.03, duration: 0.03 });
      } else if (type === "toggle") {
        playTone(ctx, { type: "sine", startFreq: 523.25, startGain: 0.12, duration: 0.08 });
        playTone(ctx, { type: "sine", startFreq: 659.25, startGain: 0.12, duration: 0.1, delay: 0.06 });
      } else if (type === "chime") {
        [587.33, 880, 1174.66].forEach((freq, idx) => {
          playTone(ctx, {
            type: "sine",
            startFreq: freq,
            startGain: 0.08,
            duration: 0.25,
            delay: idx * 0.04,
          });
        });
      } else if (type === "swoosh") {
        playTone(ctx, { type: "sine", startFreq: 300, endFreq: 150, startGain: 0.08, duration: 0.2 });
      }
    } catch {
      // AudioContext may be blocked prior to user interaction
    }
  };

  useEffect(() => {
    if (!musicEnabled) {
      if (ambientGainRef.current && audioCtxRef.current) {
        ambientGainRef.current.gain.linearRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.5
        );
        window.setTimeout(() => {
          ambientOscillatorsRef.current.forEach((osc) => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {}
          });
          ambientOscillatorsRef.current = [];
        }, 500);
      }
      return;
    }

    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.2);
      masterGain.connect(ctx.destination);
      ambientGainRef.current = masterGain;

      const freqs = [185.0, 233.08, 277.18, 369.99];
      const oscs: OscillatorNode[] = [];

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(600, ctx.currentTime);

        lfo.type = "sine";
        lfo.frequency.setValueAtTime(0.2 + i * 0.05, ctx.currentTime);
        lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        osc.connect(filter);
        filter.connect(masterGain);

        osc.start();
        lfo.start();
        oscs.push(osc, lfo);
      });

      ambientOscillatorsRef.current = oscs;
    } catch {
      // Audio error fallback
    }

    return () => {
      ambientOscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {}
      });
      ambientOscillatorsRef.current = [];
    };
  }, [musicEnabled]);

  const toggleMusic = () => {
    setMusicEnabled((prev) => !prev);
    playUiSound("click");
  };

  return (
    <AudioContext.Provider value={{ musicEnabled, toggleMusic, playUiSound }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
