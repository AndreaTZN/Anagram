import { useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import {
  useCaseNav,
  TAB_ENTER_DELAY,
  TAB_ENTER_DURATION,
  TAB_EXIT_DURATION,
} from "@/contexts/CaseNavContext";

// Fades a block out while a Release ↔ Backstage switch is pending, and back in
// once the new tab is rendered. `onSwap` runs while the block is hidden.
export function useTabSwapFade(
  ref: RefObject<HTMLElement | null>,
  onSwap?: () => void,
) {
  const { activeTab, pendingTab } = useCaseNav();
  const shownTab = useRef(activeTab);
  const isExiting = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (pendingTab !== activeTab) {
      isExiting.current = true;
      gsap.to(el, {
        opacity: 0,
        y: "-0.5rem",
        duration: TAB_EXIT_DURATION,
        ease: "power2.in",
        overwrite: true,
      });
      return;
    }

    const swapped = shownTab.current !== activeTab;
    shownTab.current = activeTab;
    if (swapped) onSwap?.();

    // Nothing faded out: first mount, or a reduced-motion instant switch.
    if (!isExiting.current) return;
    isExiting.current = false;

    // Clicked back before the swap: return from wherever the exit stopped.
    if (!swapped) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: TAB_ENTER_DURATION,
        ease: "power3.out",
        overwrite: true,
        clearProps: "transform,opacity",
      });
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, y: "0.75rem" },
      {
        opacity: 1,
        y: 0,
        delay: TAB_ENTER_DELAY,
        duration: TAB_ENTER_DURATION,
        ease: "power3.out",
        overwrite: true,
        clearProps: "transform,opacity",
      },
    );
  }, [ref, onSwap, pendingTab, activeTab]);
}
