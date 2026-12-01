"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { useCaseNav, THEME_TWEEN } from "@/contexts/CaseNavContext";

export default function PageTheme({ children }: { children: React.ReactNode }) {
  const { pendingTab } = useCaseNav();
  const ref = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const dark = pendingTab === "backstage";

    if (isFirst.current) {
      gsap.set(el, { backgroundColor: dark ? "#0c0c0c" : "#ffffff" });
      isFirst.current = false;
      return;
    }

    gsap.to(el, { backgroundColor: dark ? "#0c0c0c" : "#ffffff", ...THEME_TWEEN });
  }, [pendingTab]);

  return (
    <div id="page-theme" ref={ref} className="flex flex-1 overflow-hidden h-dvh bg-white">
      {children}
    </div>
  );
}
