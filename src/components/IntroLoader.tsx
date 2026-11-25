"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { INTRO_SEEN_KEY } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

// The nav wordmark cut into its seven letters (viewBox 0 0 102 18). `x` and
// `w` are each letter's left edge and width, used to lay out the scramble.
const LETTERS = [
  {
    d: "M0 6.23c0 3.39 2.442 6.232 5.626 6.232 1.652 0 2.921 -0.836 3.448 -1.6V12.2h3.28V0.263h-3.28V1.6C8.547 0.835 7.278 0 5.626 0 2.442 0 0 2.84 0 6.23ZM9.337 6.23c0 1.863 -1.221 3.248 -3.017 3.248 -1.795 0 -3.016 -1.385 -3.016 -3.247 0 -1.862 1.22 -3.247 3.016 -3.247S9.337 4.37 9.337 6.231Z",
    x: 0,
    w: 12.354,
  },
  {
    d: "M15.542 12.2h3.28V6.373c0 -2.292 1.15 -3.39 2.658 -3.39 1.364 0 2.106 1.05 2.106 2.77v6.445h3.28V5.204c0 -3.103 -1.723 -5.204 -4.62 -5.204 -1.556 0 -2.801 0.668 -3.424 1.623V0.263h-3.28v11.936Z",
    x: 15.542,
    w: 11.324,
  },
  {
    d: "M29.108 6.23c0 3.39 2.442 6.232 5.626 6.232 1.652 0 2.92 -0.836 3.448 -1.6V12.2h3.28V0.263h-3.28V1.6C37.655 0.835 36.386 0 34.734 0c-3.184 0 -5.626 2.84 -5.626 6.23ZM38.445 6.23c0 1.863 -1.221 3.248 -3.017 3.248 -1.795 0 -3.016 -1.385 -3.016 -3.247 0 -1.862 1.22 -3.247 3.016 -3.247s3.017 1.385 3.017 3.247Z",
    x: 29.108,
    w: 12.354,
  },
  {
    d: "M44.41 12.94c0.216 2.554 2.443 4.487 5.842 4.487 3.113 0 6.034 -1.647 6.034 -5.968V0.263h-3.28V1.6C52.407 0.691 51.09 0 49.558 0c-3.112 0 -5.65 2.674 -5.65 6.04 0 3.342 2.538 6.016 5.65 6.016 1.532 0 2.85 -0.692 3.448 -1.576v1.409c0 1.886 -1.245 2.817 -2.682 2.817 -1.364 0 -2.298 -0.55 -2.729 -1.767h-3.184ZM53.269 6.04c0 1.814 -1.365 3.056 -3.017 3.056s-3.04 -1.242 -3.04 -3.056c0 -1.838 1.388 -3.056 3.04 -3.056 1.652 0 3.017 1.218 3.017 3.056Z",
    x: 43.908,
    w: 12.378,
  },
  {
    d: "M59.473 12.2h3.28V6.493c0 -1.958 1.03 -3.176 2.586 -3.176 0.526 0 0.981 0.096 1.484 0.263V0.263a3.776 3.776 0 0 0 -1.101 -0.144c-1.341 0 -2.562 0.884 -2.969 2.053V0.262h-3.28V12.2Z",
    x: 59.473,
    w: 7.35,
  },
  {
    d: "M67.755 6.23c0 3.39 2.442 6.232 5.626 6.232 1.652 0 2.921 -0.836 3.448 -1.6V12.2h3.28V0.263h-3.28V1.6C76.302 0.835 75.033 0 73.38 0c-3.184 0 -5.626 2.84 -5.626 6.23ZM77.092 6.23c0 1.863 -1.221 3.248 -3.017 3.248 -1.795 0 -3.016 -1.385 -3.016 -3.247 0 -1.862 1.22 -3.247 3.016 -3.247s3.017 1.385 3.017 3.247Z",
    x: 67.754,
    w: 12.355,
  },
  {
    d: "M83.297 12.2h3.28V6.373c0 -2.292 0.982 -3.39 2.394 -3.39 1.293 0 1.868 1.074 1.868 2.841V12.2h3.28V6.374c0 -2.292 0.981 -3.39 2.394 -3.39 1.292 0 1.867 1.074 1.867 2.841V12.2h3.28V5.276c0 -3.223 -1.628 -5.276 -4.477 -5.276 -1.365 0 -2.969 0.716 -3.71 2.196C92.752 0.812 91.508 0 89.76 0c-1.46 0 -2.537 0.692 -3.184 1.623V0.263h-3.28v11.936Z",
    x: 83.296,
    w: 18.364,
  },
];

// Reads "garaman". Each "a" takes the nearest scrambled slot, so the swap
// reads as g, r, m and n trading places rather than everything shuffling.
const SCRAMBLED_ORDER = [3, 0, 4, 2, 6, 5, 1];

// Offset from each letter's real position to its scrambled slot, packed with
// even gaps over the same overall width so the word doesn't change size.
const SCRAMBLE_OFFSETS = (() => {
  const last = LETTERS[LETTERS.length - 1];
  const wordWidth = last.x + last.w;
  const lettersWidth = LETTERS.reduce((sum, letter) => sum + letter.w, 0);
  const gap = (wordWidth - lettersWidth) / (LETTERS.length - 1);
  const offsets: number[] = [];
  let cursor = 0;
  for (const index of SCRAMBLED_ORDER) {
    offsets[index] = +(cursor - LETTERS[index].x).toFixed(3);
    cursor += LETTERS[index].w + gap;
  }
  return offsets;
})();

// One full viewBox height: letters hopping over or under clear the ones that
// stay on the baseline, descender of the "g" included.
const HOP = 18;
// The "a"s only shift a few units: they slide on the baseline instead.
const MIN_HOP_DISTANCE = 20;
// A cached load still shows the scrambled word long enough to be read.
const MIN_VISIBLE = 0.8;
// A slow Vimeo embed or image must not keep the site hidden.
const MAX_WAIT = 4;

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage blocked (private mode): the intro simply replays next load.
  }
}

function wait(seconds: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, seconds * 1000));
}

function pageReady() {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) =>
          window.addEventListener("load", () => resolve(), { once: true }),
        );
  return Promise.race([
    Promise.all([loaded, document.fonts.ready]),
    wait(MAX_WAIT),
  ]);
}

export default function IntroLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<SVGSVGElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (hasSeenIntro()) {
        setDone(true);
        return;
      }

      const letters = Array.from(wordmarkRef.current!.children);
      gsap.set(letters, { x: (i: number) => SCRAMBLE_OFFSETS[i] });

      // Built paused up front so every tween belongs to this context and is
      // reverted on unmount; it only plays once the page has loaded.
      const tl = gsap.timeline({
        paused: true,
        onStart: markIntroSeen,
        onComplete: () => setDone(true),
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tl.set(letters, { x: 0 }).to(
          rootRef.current,
          { autoAlpha: 0, duration: 0.4, ease: "power1.out" },
          0.3,
        );
      } else {
        letters.forEach((letter, i) => {
          const offset = SCRAMBLE_OFFSETS[i];
          const at = i * 0.03;
          tl.to(letter, { x: 0, duration: 1.1, ease: "power3.inOut" }, at);
          if (Math.abs(offset) < MIN_HOP_DISTANCE) return;
          // Letters heading right hop over, those heading left pass under,
          // so crossing paths never touch.
          tl.to(
            letter,
            {
              y: offset < 0 ? -HOP : HOP,
              duration: 0.55,
              ease: "power2.out",
              yoyo: true,
              repeat: 1,
            },
            at,
          );
        });
        tl.to(
          rootRef.current,
          { yPercent: -100, duration: 1, ease: "expo.inOut" },
          "+=0.35",
        );
      }

      let cancelled = false;
      // MIN_VISIBLE counts from navigation start: the scrambled word is
      // server-rendered, so it has been on screen since first paint.
      Promise.all([
        pageReady(),
        wait(Math.max(0, MIN_VISIBLE - performance.now() / 1000)),
      ]).then(() => {
        if (!cancelled) tl.play();
      });

      return () => {
        cancelled = true;
      };
    },
    { scope: rootRef },
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      id="site-intro"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0c0c] [html[data-intro=seen]_&]:hidden"
    >
      <svg
        ref={wordmarkRef}
        id="site-intro-wordmark"
        viewBox="0 0 102 18"
        fill="none"
        className="w-[24rem] overflow-visible max-[47.875rem]:w-[70vw]"
      >
        {LETTERS.map((letter, i) => (
          <path
            key={letter.x}
            d={letter.d}
            fill="#fff"
            transform={`translate(${SCRAMBLE_OFFSETS[i]} 0)`}
          />
        ))}
      </svg>
    </div>
  );
}
