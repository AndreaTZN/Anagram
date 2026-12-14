"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { LoaderProps } from "@/lib/site-loader";
import { WORDMARK_LETTERS, WORDMARK_PLACE, WORDMARK_SIZE } from "./wordmark";

gsap.registerPlugin(useGSAP);

// Reduced motion, or no WebGL for the 3D loader: the still wordmark, then a fade.
export default function LoaderPlain({
  isReady,
  onFirstFrame,
  onReveal,
  onDone,
}: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const check = contextSafe!(() => {
        if (!isReady()) {
          gsap.delayedCall(0.2, check);
          return;
        }
        onReveal();
        gsap.to(rootRef.current, {
          autoAlpha: 0,
          duration: 0.4,
          ease: "power1.out",
          onComplete: onDone,
        });
      });

      onFirstFrame();
      gsap.delayedCall(0.6, check);
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      id="site-loader-plain"
      className="absolute inset-0 bg-[#0c0c0c]"
    >
      <svg
        viewBox={`0 0 ${WORDMARK_SIZE.width} ${WORDMARK_SIZE.height}`}
        className={WORDMARK_PLACE}
      >
        {WORDMARK_LETTERS.map((letter) => (
          <path key={letter.x} d={letter.d} fill="#fff" />
        ))}
      </svg>
    </div>
  );
}
