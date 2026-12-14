"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { LoaderProps } from "@/lib/site-loader";
import { WORDMARK_LETTERS } from "./wordmark";

gsap.registerPlugin(useGSAP);

// One studio colour per distinct letter: the three "a"s share theirs, which is
// what makes the word readable as an anagram.
const LETTER_COLORS = {
  a: "#F3FF65",
  n: "#F981FE",
  g: "#03C8FF",
  r: "#FF331B",
  m: "#E3CEFC",
};

// Wordmark units left on each side of the word.
const MARGIN = 2;

// Columns meet halfway between two letters, so the word keeps its spacing.
const COLUMNS = (() => {
  const last = WORDMARK_LETTERS[WORDMARK_LETTERS.length - 1];
  const start = -MARGIN;
  const end = last.x + last.w + MARGIN;
  return WORDMARK_LETTERS.map((letter, i) => {
    const previous = WORDMARK_LETTERS[i - 1];
    const next = WORDMARK_LETTERS[i + 1];
    const left = previous ? (previous.x + previous.w + letter.x) / 2 : start;
    const right = next ? (letter.x + letter.w + next.x) / 2 : end;
    return {
      d: letter.d,
      color: LETTER_COLORS[letter.char],
      viewBox: `${left} 0 ${right - left} 12.462`,
      width: `${((right - left) / (end - start)) * 100}%`,
    };
  });
})();

// How full each column is on every beat while the page loads.
const LEVELS = [
  [0.34, 0.62, 0.46, 0.22, 0.7, 0.54, 0.3],
  [0.66, 0.4, 0.78, 0.56, 0.36, 0.28, 0.72],
  [0.48, 0.74, 0.32, 0.68, 0.58, 0.82, 0.44],
];
const MIN_BEATS = 2;

// The "a"s leave together first, then the letters between them.
const EXIT_DELAYS = [0, 0.1, 0, 0.16, 0.22, 0, 0.28];

function Letter({
  d,
  viewBox,
  fill,
}: {
  d: string;
  viewBox: string;
  fill: string;
}) {
  return (
    <svg viewBox={viewBox} className="block w-full overflow-visible">
      <path d={d} fill={fill} />
    </svg>
  );
}

export default function LoaderPalette({
  isReady,
  onFirstFrame,
  onDone,
}: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const columns = gsap.utils.toArray<HTMLElement>("[data-column]");
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]");
      const contents = gsap.utils.toArray<HTMLElement>("[data-fill-content]");

      // The content moves against its mask, so the letter stays still and
      // flips from white to black exactly where the colour reaches it.
      function fillTo(
        levels: number[],
        vars: { duration: number; ease: string; stagger: number },
      ) {
        return gsap
          .timeline()
          .to(fills, { yPercent: (i) => 100 * (1 - levels[i]), ...vars }, 0)
          .to(
            contents,
            { yPercent: (i) => -100 * (1 - levels[i]), ...vars },
            0,
          );
      }

      const leave = contextSafe!(() => {
        gsap
          .timeline({ onComplete: onDone })
          .add(
            fillTo(
              columns.map(() => 1),
              { duration: 0.7, ease: "expo.inOut", stagger: 0.04 },
            ),
          )
          .to(
            columns,
            {
              yPercent: -100,
              duration: 0.95,
              ease: "expo.inOut",
              delay: (i) => EXIT_DELAYS[i],
            },
            "+=0.05",
          );
      });

      const beat = contextSafe!((index: number) => {
        if (index >= MIN_BEATS && isReady()) return leave();
        fillTo(LEVELS[index % LEVELS.length], {
          duration: 0.7,
          ease: "power3.inOut",
          stagger: 0.04,
        });
        gsap.delayedCall(0.72, () => beat(index + 1));
      });

      gsap.set(fills, { yPercent: 100 });
      gsap.set(contents, { yPercent: -100 });
      onFirstFrame();
      beat(0);
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      id="site-loader-palette"
      className="absolute inset-0 flex overflow-hidden"
    >
      {COLUMNS.map((column) => (
        <div
          key={column.viewBox}
          data-column
          className="relative flex h-full flex-none items-center bg-[#0c0c0c]"
          style={{ width: column.width }}
        >
          <Letter d={column.d} viewBox={column.viewBox} fill="#fff" />
          <div data-fill className="absolute inset-0 overflow-hidden">
            <div
              data-fill-content
              className="flex h-full items-center"
              style={{ backgroundColor: column.color }}
            >
              <Letter d={column.d} viewBox={column.viewBox} fill="#0c0c0c" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
