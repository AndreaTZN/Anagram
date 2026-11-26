"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useCarousel, type Direction } from "@/components/cases-frame/Carousel169";

// The carousel starts at page 10 of the brandbook, one slide per page.
const FIRST_PAGE = 10;
const ROLL_DURATION = 0.7;

type DigitProps = {
  digit: string;
  direction: Direction;
};

function RollingDigit({ digit, direction }: DigitProps) {
  // The digit shown before the last change is kept so it can roll out while the new one rolls in.
  const [current, setCurrent] = useState(digit);
  const [previous, setPrevious] = useState(digit);
  if (digit !== current) {
    setPrevious(current);
    setCurrent(digit);
  }

  const currentRef = useRef<HTMLSpanElement>(null);
  const previousRef = useRef<HTMLSpanElement>(null);

  // Runs only when this digit changes: an unchanged tens digit stays still.
  useGSAP(
    () => {
      if (previous === current) return;
      const roll = { duration: ROLL_DURATION, ease: "power3.inOut", overwrite: true };
      gsap.fromTo(previousRef.current, { yPercent: 0 }, { yPercent: -100 * direction, ...roll });
      gsap.fromTo(currentRef.current, { yPercent: 100 * direction }, { yPercent: 0, ...roll });
    },
    { dependencies: [current] },
  );

  return (
    <span className="relative overflow-hidden">
      <span ref={currentRef} className="block">
        {current}
      </span>
      {previous !== current && (
        <span ref={previousRef} aria-hidden className="absolute inset-0 text-center">
          {previous}
        </span>
      )}
    </span>
  );
}

// Background, header and footer shared by every brandbook page. It sits under the slides and
// never moves: only the page number rolls when the carousel changes slide.
// The static parts come from Figma as outlines (brand typeface); the page number has to stay live
// text to roll, so it uses the site font, placed where the Figma digits end.
export default function BrandbookFrame() {
  const { active, direction } = useCarousel();
  const digits = String(FIRST_PAGE + active).split("");

  return (
    <div id="case-fortuneo-brandbook-frame" className="@container absolute inset-0 bg-white">
      <Image
        src="/works/Fortuneo/release/carrousel/frame.svg"
        alt=""
        width={877}
        height={493}
        draggable={false}
        className="size-full"
      />
      {/* Sized so the Aeonik digits are as tall as the Figma ones, with their baseline and right
          edge where the Figma "10" ended (Aeonik: baseline 0.1em above the box, 0.047em side bearing). */}
      <span
        id="case-fortuneo-brandbook-counter"
        className="absolute right-[5.721cqw] bottom-[2.684cqw] flex text-[1.083cqw] leading-none text-[#10190d] tabular-nums"
      >
        {digits.map((digit, i) => (
          <RollingDigit key={i} digit={digit} direction={direction} />
        ))}
      </span>
    </div>
  );
}
