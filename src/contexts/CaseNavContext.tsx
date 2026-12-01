"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export type CaseSection = {
  id: string;
  label: string;
  description: string;
};

export type CaseTab = {
  sections?: CaseSection[];
};

export type CaseNavData = {
  title: string;
  description: string;
  liveUrl?: string;
  release?: CaseTab;
  backstage?: CaseTab;
};

type Tab = "release" | "backstage";

// Release ↔ Backstage switch: the tab content fades out, the theme recolors
// while it is hidden, then the new tab fades in once the background has turned.
export const TAB_EXIT_DURATION = 0.3;
export const TAB_ENTER_DELAY = 0.2;
export const TAB_ENTER_DURATION = 0.6;
export const THEME_TWEEN = {
  delay: 0.1,
  duration: 0.6,
  ease: "power2.inOut",
  overwrite: "auto",
} as const;

type CaseNavContextType = {
  data: CaseNavData | null;
  setData: (data: CaseNavData | null) => void;
  // The tab whose content is rendered.
  activeTab: Tab;
  // The tab the theme is heading to; differs from activeTab during the exit fade.
  pendingTab: Tab;
  // Switches instantly — used when a case page mounts or unmounts.
  setActiveTab: (tab: Tab) => void;
  // Switches with the exit → recolor → enter sequence — used by the tab buttons.
  requestTab: (tab: Tab) => void;
};

const CaseNavContext = createContext<CaseNavContextType>({
  data: null,
  setData: () => {},
  activeTab: "release",
  pendingTab: "release",
  setActiveTab: () => {},
  requestTab: () => {},
});

// Derived here rather than passed from the root layout: reading the pathname
// from headers() there made every route in the app dynamically rendered.
export function CaseNavProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [data, setData] = useState<CaseNavData | null>(() =>
    /^\/works\/.+/.test(pathname) ? ({} as CaseNavData) : null,
  );
  const [activeTab, setActiveTabState] = useState<Tab>("release");
  const [pendingTab, setPendingTab] = useState<Tab>("release");
  const swapCallRef = useRef<gsap.core.Tween | null>(null);

  const setActiveTab = useCallback((tab: Tab) => {
    swapCallRef.current?.kill();
    setPendingTab(tab);
    setActiveTabState(tab);
  }, []);

  const requestTab = useCallback((tab: Tab) => {
    // A newer click must cancel the previous tab's pending content swap.
    swapCallRef.current?.kill();
    setPendingTab(tab);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setActiveTabState(tab);
      return;
    }

    swapCallRef.current = gsap.delayedCall(TAB_EXIT_DURATION, () =>
      setActiveTabState(tab),
    );
  }, []);

  return (
    <CaseNavContext.Provider
      value={{ data, setData, activeTab, pendingTab, setActiveTab, requestTab }}
    >
      {children}
    </CaseNavContext.Provider>
  );
}

export function useCaseNav() {
  return useContext(CaseNavContext);
}
