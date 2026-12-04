"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const BAR_COUNT = 3;

type Props = {
  isMuted: boolean;
  onToggle: () => void;
  idPrefix: string;
};

export default function SoundToggle({ isMuted, onToggle, idPrefix }: Props) {
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tweensRef = useRef<gsap.core.Tween[]>([]);

  useLayoutEffect(() => {
    barRefs.current.forEach((bar) => {
      if (bar) gsap.set(bar, { scaleY: 0.2 });
    });
  }, []);

  useEffect(() => {
    tweensRef.current.forEach((t) => t?.kill());
    tweensRef.current = [];

    if (!isMuted) {
      tweensRef.current = barRefs.current.map((bar, i) => {
        if (!bar) return null!;
        return gsap.to(bar, {
          scaleY: 1,
          duration: 0.28 + i * 0.07,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.1,
        });
      });
    } else {
      barRefs.current.forEach((bar) => {
        if (bar)
          gsap.to(bar, { scaleY: 0.2, duration: 0.25, ease: "power2.out" });
      });
    }

    return () => {
      tweensRef.current.forEach((t) => t?.kill());
    };
  }, [isMuted]);

  return (
    <button
      type="button"
      id={`${idPrefix}-toggle`}
      aria-label={isMuted ? "Enable video sound" : "Mute video sound"}
      aria-pressed={!isMuted}
      onClick={(event) => {
        // The whole frame toggles too: without this the click would toggle twice.
        event.stopPropagation();
        onToggle();
      }}
      className="absolute bottom-4 right-4 flex items-center gap-4 bg-[rgba(12,12,12,0.2)] backdrop-blur-[17px] px-4 py-3 rounded-full z-10"
    >
      <div id={`${idPrefix}-levels`} className="flex items-center gap-0.75">
        {Array.from({ length: BAR_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              barRefs.current[i] = el;
            }}
            className="w-0.5 h-2 bg-white rounded-full"
          />
        ))}
      </div>
      <span className="text-white text-sm opacity-75 leading-[0.9]">
        {isMuted ? "Sound Off" : "Sound On"}
      </span>
    </button>
  );
}
