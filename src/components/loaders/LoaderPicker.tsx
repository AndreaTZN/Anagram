"use client";

import { useState } from "react";
import {
  LOADER_NAMES,
  getActiveLoader,
  type LoaderName,
} from "@/lib/site-loader";

const LABELS: Record<LoaderName, string> = {
  monogram: "Monogram",
  palette: "Palette",
};

// Review tool, only rendered with ?loader=<name>. Delete it with the
// loader that isn't picked.
export default function LoaderPicker({
  playing,
  onPlay,
}: {
  playing: LoaderName | null;
  onPlay: (name: LoaderName) => void;
}) {
  // Stays on the last loader played once it has left the screen.
  const [selected, setSelected] = useState(playing ?? getActiveLoader());

  return (
    <div
      id="site-loader-picker"
      role="group"
      aria-label="Loader proposals"
      className="fixed bottom-4 max-[62rem]:bottom-16 left-1/2 z-110 flex -translate-x-1/2 gap-1 rounded-full bg-white p-1 shadow-[0_0.25rem_1.5rem_rgba(12,12,12,0.16)]"
    >
      {LOADER_NAMES.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={selected === name}
          onClick={() => {
            setSelected(name);
            onPlay(name);
          }}
          className="cursor-pointer rounded-full px-4 py-3 text-sm leading-[0.9] text-[#0c0c0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c0c0c] aria-pressed:bg-[#0c0c0c] aria-pressed:text-white"
        >
          {LABELS[name]}
        </button>
      ))}
    </div>
  );
}
