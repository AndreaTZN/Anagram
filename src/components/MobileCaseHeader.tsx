"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { useCaseNav, THEME_TWEEN } from "@/contexts/CaseNavContext";
import { getCaseOrigin } from "@/lib/case-origin";
import { transitionTo } from "@/lib/page-transition";

export default function MobileCaseHeader() {
  const { data, pendingTab, requestTab } = useCaseNav();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabReleaseRef = useRef<HTMLButtonElement>(null);
  const tabBackstageRef = useRef<HTMLButtonElement>(null);
  const isFirstTheme = useRef(true);
  const hasHeader = Boolean(data?.title);

  // The header stays visible during the tab switch, so it recolors in step
  // with the page background instead of swapping classes in one frame.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const dark = pendingTab === "backstage";
    const tween = isFirstTheme.current ? { duration: 0 } : THEME_TWEEN;
    isFirstTheme.current = false;

    gsap.to(root.querySelectorAll(".mobilecase_primary"), {
      color: dark ? "#ffffff" : "#0c0c0c",
      ...tween,
    });
    if (tabReleaseRef.current) {
      gsap.to(tabReleaseRef.current, {
        backgroundColor: dark ? "#161616" : "#0c0c0c",
        ...tween,
      });
    }
    if (tabBackstageRef.current) {
      gsap.to(tabBackstageRef.current, {
        backgroundColor: dark ? "#ffffff" : "#f5f5f5",
        ...tween,
      });
    }
  }, [pendingTab, hasHeader]);

  if (!data?.title) return null;

  return (
    <div
      id="case-mobile-header"
      ref={rootRef}
      className="hidden max-[992px]:flex flex-col gap-4 pb-8"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="mobilecase_primary text-[1.5rem] font-medium leading-[1.1] tracking-[-0.14px] text-[#0c0c0c]">
          {data.title}
        </p>
        <Link
          id="case-mobile-close"
          href="/works"
          data-transition="manual"
          className="flex items-center gap-2 shrink-0 pt-2 text-sm leading-[0.9] tracking-[-0.07px] text-[#868686]"
          onClick={(e) => {
            e.preventDefault();
            transitionTo(getCaseOrigin());
          }}
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1L9 9M9 1L1 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          Close project
        </Link>
      </div>

      <p className="mobilecase_primary text-base leading-[1.3] text-[#0c0c0c]">
        {data.description}
      </p>

      {data.liveUrl && (
        <a
          id="case-mobile-live"
          href={data.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mobilecase_primary text-base leading-[0.9] font-medium tracking-[-0.07px] underline w-fit text-[#0c0c0c]"
        >
          See it live
        </a>
      )}

      {data.release && data.backstage && (
        <div id="case-mobile-tabs" className="flex gap-2 pt-2 justify-center">
          <button
            id="case-mobile-tab-release"
            ref={tabReleaseRef}
            onClick={() => requestTab("release")}
            className="cursor-pointer px-4 py-4 rounded-full text-sm font-medium leading-[0.9] bg-[#0c0c0c] text-white"
          >
            Release
          </button>
          <button
            id="case-mobile-tab-backstage"
            ref={tabBackstageRef}
            onClick={() => requestTab("backstage")}
            className="cursor-pointer px-4 py-4 rounded-full text-sm font-medium leading-[0.9] bg-[#f5f5f5] text-[#0c0c0c]"
          >
            Backstage
          </button>
        </div>
      )}
    </div>
  );
}
