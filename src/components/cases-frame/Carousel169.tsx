"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import SlidingDots from "@/components/SlidingDots";

gsap.registerPlugin(useGSAP, Observer, ScrollTrigger);

const LEAVE_DURATION = 0.45;
// The new content waits for the old one to be mostly gone, so two slides' texts never overlap.
const ENTER_DELAY = 0.25;
const ENTER_DURATION = 1;
// In % of the carousel width.
const DRIFT = 3;
// Pointer coordinates are in px: a shorter drag is treated as a click.
const SWIPE_THRESHOLD = 40;
const AUTOPLAY_DELAY = 4;
// Same breakpoint as the Tailwind max-[47.875rem] variant that hides the dots and the cursor.
const AUTOPLAY_QUERY =
  "(width < 47.875rem) and (prefers-reduced-motion: no-preference)";

export type Direction = 1 | -1;

const CarouselContext = createContext<{ active: number; direction: Direction }>({
  active: 0,
  direction: 1,
});

export const useCarousel = () => useContext(CarouselContext);

type Props = {
  id: string;
  slides: ReactNode[];
  // Backdrop shared by every slide (background, header, footer…). It stays still under the
  // slides and can read the active slide with useCarousel.
  children?: ReactNode;
};

export default function Carousel169({ id, slides, children }: Props) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const activeRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const transitionRef = useRef<gsap.core.Timeline | null>(null);
  const autoplayRef = useRef<gsap.core.Tween | null>(null);
  const draggedRef = useRef(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const cursorMoveRef = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc }>(null);
  const cursorVisibleRef = useRef(false);
  const cursorSideRef = useRef<Direction>(1);
  // Last mouse position while hovering, kept to re-place the cursor when Lenis scrolls under a still mouse.
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(cursorRef.current, {
        xPercent: -50,
        yPercent: -50,
        scale: 0.5,
        autoAlpha: 0,
      });
      cursorMoveRef.current = {
        x: gsap.quickTo(cursorRef.current, "x", { duration: 0.4, ease: "power3.out" }),
        y: gsap.quickTo(cursorRef.current, "y", { duration: 0.4, ease: "power3.out" }),
      };
    },
    { scope: rootRef },
  );

  // eslint-disable-next-line react-hooks/refs -- contextSafe wraps the callback without calling it; refs are read at event time
  const goTo = contextSafe((index: number, direction: Direction) => {
    const from = activeRef.current;
    const incoming = slideRefs.current[index];
    const outgoing = slideRefs.current[from];
    if (index === from || !incoming || !outgoing) return;

    // Finishing the running transition first leaves a single visible slide to leave from.
    transitionRef.current?.progress(1);
    activeRef.current = index;
    setActive(index);
    setDirection(direction);

    // Slides are transparent over the backdrop: the old content drifts out, the new one drifts in.
    transitionRef.current = gsap
      .timeline()
      .to(
        outgoing,
        {
          autoAlpha: 0,
          xPercent: -DRIFT * direction,
          duration: LEAVE_DURATION,
          ease: "power2.in",
        },
        0,
      )
      .fromTo(
        incoming,
        { autoAlpha: 0, xPercent: DRIFT * direction },
        { autoAlpha: 1, xPercent: 0, duration: ENTER_DURATION, ease: "expo.out" },
        ENTER_DELAY,
      );

    // Any slide change, manual or automatic, gives the new slide a full delay before autoplay moves on.
    const autoplay = autoplayRef.current;
    if (autoplay && !autoplay.paused()) autoplay.restart(true);
  });

  const step = (direction: Direction) => {
    const next = gsap.utils.wrap(0, slides.length, activeRef.current + direction);
    goTo(next, direction);
  };

  const sideAt = (clientX: number): Direction => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return 1;
    return clientX < rect.left + rect.width / 2 ? -1 : 1;
  };

  // eslint-disable-next-line react-hooks/refs -- contextSafe wraps the callback without calling it; refs are read at event time
  const setCursorVisible = contextSafe((visible: boolean) => {
    if (visible === cursorVisibleRef.current) return;
    cursorVisibleRef.current = visible;
    gsap.to(
      cursorRef.current,
      visible
        ? { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power2.out", overwrite: "auto" }
        : { autoAlpha: 0, scale: 0.5, duration: 0.25, ease: "power2.in", overwrite: "auto" },
    );
  });

  // eslint-disable-next-line react-hooks/refs -- contextSafe wraps the callback without calling it; refs are read at event time
  const syncCursor = contextSafe((jump: boolean) => {
    const pointer = pointerRef.current;
    const rect = rootRef.current?.getBoundingClientRect();
    const move = cursorMoveRef.current;
    if (!pointer || !rect || !move) return;

    const inside =
      pointer.x >= rect.left &&
      pointer.x <= rect.right &&
      pointer.y >= rect.top &&
      pointer.y <= rect.bottom;
    if (!inside) {
      setCursorVisible(false);
      return;
    }

    const x = pointer.x - rect.left;
    const y = pointer.y - rect.top;
    // Passing the target as start value makes quickTo jump there instead of gliding from the last spot.
    move.x(x, jump ? x : undefined);
    move.y(y, jump ? y : undefined);

    const side = sideAt(pointer.x);
    if (jump || side !== cursorSideRef.current) {
      cursorSideRef.current = side;
      gsap.to(arrowRef.current, {
        rotation: side === 1 ? 0 : 180,
        duration: jump ? 0 : 0.4,
        ease: "power3.inOut",
        overwrite: true,
      });
    }
    setCursorVisible(true);
  });

  const handlePointer = (event: PointerEvent<HTMLDivElement>, jump: boolean) => {
    // Touch and pen have no hover: only a mouse gets the custom cursor.
    if (event.pointerType !== "mouse") return;
    pointerRef.current = { x: event.clientX, y: event.clientY };
    syncCursor(jump);
  };

  const handlePointerLeave = () => {
    pointerRef.current = null;
    setCursorVisible(false);
  };

  useGSAP(
    () => {
      Observer.create({
        target: viewportRef.current,
        type: "touch,pointer",
        dragMinimum: 3,
        onPress: () => {
          draggedRef.current = false;
        },
        onDragStart: () => {
          draggedRef.current = true;
        },
        onDragEnd: (self) => {
          const distance = (self.x ?? 0) - (self.startX ?? 0);
          if (Math.abs(distance) < SWIPE_THRESHOLD) return;
          step(distance < 0 ? 1 : -1);
        },
      });

      const scroller = document.getElementById("smooth-scroll-container");
      const onScroll = () => syncCursor(false);
      scroller?.addEventListener("scroll", onScroll, { passive: true });
      return () => scroller?.removeEventListener("scroll", onScroll);
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(AUTOPLAY_QUERY, () => {
        const autoplay = gsap.delayedCall(AUTOPLAY_DELAY, () => step(1)).pause();
        autoplayRef.current = autoplay;
        // Only plays while the carousel is on screen, so it never cycles through unseen slides.
        ScrollTrigger.create({
          trigger: rootRef.current,
          scroller: document.getElementById("smooth-scroll-container") ?? undefined,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) autoplay.restart(true);
            else autoplay.pause();
          },
        });
        return () => {
          autoplay.kill();
          autoplayRef.current = null;
        };
      });
      return () => media.revert();
    },
    { scope: rootRef },
  );

  // Desktop has no autoplay, so the active dot is shown fully filled instead of as a progress bar.
  useGSAP(
    () => {
      if (progressRef.current) gsap.set(progressRef.current, { x: 0 });
    },
    { dependencies: [active] },
  );

  return (
    <div
      ref={rootRef}
      aria-roledescription="carousel"
      className="relative w-full aspect-video overflow-hidden"
    >
      <div
        ref={viewportRef}
        // The browser still fires a click after a mouse drag: it must not add a second slide change.
        onClick={(event) => {
          if (!draggedRef.current) step(sideAt(event.clientX));
        }}
        onPointerEnter={(event) => handlePointer(event, true)}
        onPointerMove={(event) => handlePointer(event, false)}
        onPointerLeave={handlePointerLeave}
        // The native cursor is only hidden where the custom one can show, so a narrow mouse window keeps a cursor.
        className="absolute inset-0 cursor-pointer min-[47.875rem]:pointer-fine:cursor-none select-none touch-pan-y"
      >
        <CarouselContext value={{ active, direction }}>{children}</CarouselContext>
        {slides.map((slide, i) => (
          <div
            key={i}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            aria-hidden={i !== active}
            // Only the first slide shows until GSAP takes over the visibility with autoAlpha.
            className={`absolute inset-0 ${i === 0 ? "" : "invisible"}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <SlidingDots
        id={`${id}-dots`}
        count={slides.length}
        active={active}
        onSelect={(i) => goTo(i, i > activeRef.current ? 1 : -1)}
        progressRef={progressRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center rounded-full backdrop-blur-xl bg-[rgba(12,12,12,0.4)] px-3 py-1 max-[47.875rem]:hidden"
      />
      <div
        ref={cursorRef}
        aria-hidden
        // Hidden until GSAP shows it, positioned with x/y from the top-left corner.
        className="invisible pointer-events-none absolute top-0 left-0 z-20 flex max-[47.875rem]:hidden size-14 items-center justify-center rounded-full backdrop-blur-xl bg-[rgba(12,12,12,0.4)] text-white"
      >
        <span ref={arrowRef} className="flex">
          <ArrowRight className="size-5" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
