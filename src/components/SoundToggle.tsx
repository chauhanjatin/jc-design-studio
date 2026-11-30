"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";

/**
 * ============================================================================
 * SOUND TOGGLE COMPONENT
 * ============================================================================
 * Pinned floating widget positioned vertically centered on the left edge of the screen:
 * - Visually represents sound wave activity using a custom 4-bar asymmetric pattern:
 *     Bar 1: ---     (~14px)
 *     Bar 2: --      (~9px)
 *     Bar 3: ---     (~14px)
 *     Bar 4: ------- (~28px)
 * - When active (musicEnabled): plays ambient chord generator and animates bar widths.
 * - When inactive: displays static bars that hover-expand.
 * - Displays a floating tooltip to the right indicating current state ("Sound On" / "Sound Off").
 */
export function SoundToggle() {
  const { musicEnabled, toggleMusic, playUiSound } = useAudio();

  /**
   * Toggles ambient generative audio on/off with audio feedback
   */
  const handleClick = () => {
    playUiSound("click");
    toggleMusic();
  };

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 select-none">
      <div className="relative group flex items-center">
        {/* Toggle Button */}
        <button
          id="sound-bar-toggle"
          onClick={handleClick}
          onMouseEnter={() => playUiSound("hover")}
          className="relative flex flex-col items-start pl-2.5 sm:pl-3.5 pr-3 py-3 cursor-pointer transition-transform duration-300 origin-left hover:scale-115 active:scale-95 focus:outline-none"
          title={musicEnabled ? "Sound On • Click to mute" : "Sound Off • Click to play"}
          aria-label={musicEnabled ? "Mute ambient music" : "Play ambient music"}
        >
          {/* Vertical Stack of Horizontal Sound Bars */}
          <div className="flex flex-col items-start gap-[3.5px]">
            {/* Bar 1: --- (medium: ~14px) */}
            <span
              className={`h-[2.5px] rounded-full transition-all duration-300 ${musicEnabled
                  ? "bg-primary animate-[soundWidth1_1s_ease-in-out_infinite]"
                  : "w-[14px] bg-primary/80 group-hover:bg-primary group-hover:w-[18px]"
                }`}
            />

            {/* Bar 2: -- (short: ~9px) */}
            <span
              className={`h-[2.5px] rounded-full transition-all duration-300 ${musicEnabled
                  ? "bg-primary animate-[soundWidth2_1.2s_ease-in-out_0.15s_infinite]"
                  : "w-[9px] bg-primary/80 group-hover:bg-primary group-hover:w-[14px]"
                }`}
            />

            {/* Bar 3: --- (medium: ~14px) */}
            <span
              className={`h-[2.5px] rounded-full transition-all duration-300 ${musicEnabled
                  ? "bg-primary animate-[soundWidth3_0.9s_ease-in-out_0.35s_infinite]"
                  : "w-[14px] bg-primary/80 group-hover:bg-primary group-hover:w-[20px]"
                }`}
            />

            {/* Bar 4: ------- (long: ~28px) */}
            <span
              className={`h-[2.5px] rounded-full transition-all duration-300 ${musicEnabled
                  ? "bg-primary animate-[soundWidth4_1.1s_ease-in-out_0.2s_infinite]"
                  : "w-[28px] bg-primary/80 group-hover:bg-primary group-hover:w-[28px]"
                }`}
            />
          </div>
        </button>

        {/* Minimal Tooltip floating to the right */}
        <div
          role="tooltip"
          className="pointer-events-none absolute left-full ml-1.5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-zinc-950/90 px-2.5 py-1 text-[11px] font-mono tracking-wider text-zinc-300 shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 border border-white/10 -translate-x-1 group-hover:translate-x-0"
        >
          {musicEnabled ? "Sound On" : "Sound Off"}
        </div>
      </div>
    </div>
  );
}
