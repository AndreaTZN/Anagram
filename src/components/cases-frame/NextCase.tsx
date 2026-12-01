"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useVimeoPlayer } from "@/hooks/useVimeoPlayer";
import { useCaseNav, THEME_TWEEN } from "@/contexts/CaseNavContext";
import { useTabSwapFade } from "@/hooks/useTabSwapFade";
import ArrowWebGL, {
  type ArrowWebGLHandle,
} from "@/components/icons/ArrowWebGL";

gsap.registerPlugin(ScrollTrigger);

type MediaImage = { type: "image"; src: string; alt?: string };
type MediaVimeo = {
  type: "vimeo";
  dataSrc: string;
  dataRatio?: string;
  posterSrc: string;
  posterAlt?: string;
};
type Media = MediaImage | MediaVimeo;

type Props = {
  projectName: string;
  href: string;
  media: Media;
};

export default function NextCase({ projectName, href, media }: Props) {
  const { activeTab, pendingTab } = useCaseNav();
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef(null);
  const embedRef = useRef<HTMLDivElement>(null);

  const isFirst = useRef(true);
  const arrowRef = useRef<ArrowWebGLHandle>(null);

  useVimeoPlayer({
    embedRef,
    dataSrc: media.type === "vimeo" ? media.dataSrc : "",
    dataRatio: media.type === "vimeo" ? media.dataRatio : undefined,
    title: projectName,
  });

  // Below the tab content in the same scroller: it must fade with it, or the
  // scroll-to-top on swap would make it vanish in one frame.
  useTabSwapFade(containerRef);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const dark = pendingTab === "backstage";
    const tween = isFirst.current ? { duration: 0 } : THEME_TWEEN;
    isFirst.current = false;

    const textColor = dark ? "#ffffff" : "#0c0c0c";
    const dotColor = dark ? "#ffffff" : "#0c0c0c";

    gsap.to(el.querySelectorAll(".nextcase_cta p"), {
      color: textColor,
      ...tween,
    });

    gsap.to(el.querySelectorAll(".nextcase_dot"), {
      backgroundColor: dotColor,
      ...tween,
    });

    gsap.to(el.querySelector(".nextcase_btn"), {
      color: textColor,
      ...tween,
    });

    gsap.to(el.querySelectorAll(".nextcase_btn path"), {
      attr: { stroke: textColor },
      ...tween,
    });
  }, [pendingTab]);

  useLayoutEffect(() => {
    const mediaEl = mediaRef.current;
    const root = containerRef.current;
    if (!mediaEl || !root) return;

    // Lenis scrolls this wrapper, not window — ScrollTrigger never fires without it.
    const scroller = document.getElementById("smooth-scroll-container");
    if (!scroller) return;

    // Scoped so selectors resolve inside this component and cleanup is automatic.
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: mediaEl,
          scroller,
          start: "top 90%",
          once: true,
        },
      });

      tl.fromTo(
        ".nextcase_media",
        // Reveal the top first because it is the first part entering the viewport.
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          ease: "power3.inOut",
        },
        0,
      ).fromTo(
        ".projet-card_embed-vimeo-contain",
        { scale: 1.08 },
        { scale: 1, duration: 1.3, ease: "power3.out" },
        0,
      );

      tl.fromTo(
        ".nextcase_badge",
        { y: "0.75rem", opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        0.6,
      );
    }, root);

    return () => ctx.revert();
  }, []);

  function handleEnter() {
    arrowRef.current?.play();
  }

  const posterSrc = media.type === "image" ? media.src : media.posterSrc;
  const posterAlt =
    media.type === "image" ? (media.alt ?? "") : (media.posterAlt ?? "");

  return (
    <div
      ref={containerRef}
      id="case-next"
      className="nextcase_component flex flex-col gap-6 w-full"
    >
      <div className="h-[0.5px] w-full bg-[#0c0c0c26]" />

      <div className="nextcase_cta flex items-center justify-between w-full max-[992px]:flex-col max-[992px]:gap-6">
        <div className="flex flex-col gap-1 max-[992px]:items-center max-[992px]:text-center">
          <p className="text-[#0c0c0c] text-[1.25rem] leading-[1.1] tracking-[-0.1px]">
            Feel like working together?
          </p>
          <p className="text-[#0c0c0c] text-[1.25rem] leading-[1.1] tracking-[-0.1px]">
            So, let&apos;s shake the market! In real life
          </p>
        </div>
        <a
          href="mailto:hello@anagram.club"
          className={`nextcase_btn flex items-center gap-2 rounded-full px-4 py-4 text-base leading-[0.9] tracking-[-0.08px] whitespace-nowrap transition-colors duration-300 ease-in-out ${
            activeTab === "backstage"
              ? "bg-[#1a1a1a] text-white hover:bg-[#2a2a2a]"
              : "bg-[#f5f5f5] text-[#0c0c0c] hover:bg-[#0c0c0c]/10"
          }`}
          onMouseEnter={handleEnter}
        >
          Work with us
          <ArrowWebGL ref={arrowRef} className="block size-3.5 shrink-0" />
        </a>
      </div>

      <div className="w-full aspect-video" ref={mediaRef}>
        <Link
          href={href}
          className="nextcase_media block relative w-full h-full overflow-hidden"
        >
          <div
            ref={embedRef}
            className="projet-card_embed-vimeo-contain relative w-full h-full overflow-hidden"
          >
            <Image
              src={posterSrc}
              alt={posterAlt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div className="nextcase_badge absolute top-4 left-4 z-10 flex items-center gap-4 backdrop-blur-[17px] bg-[rgba(12,12,12,0.2)] px-4 py-3 rounded-full">
            <span className="text-white text-base font-medium leading-[0.9]">
              {projectName}
            </span>
            <span className="text-white/75 text-[0.875rem] leading-[0.9]">
              Next project
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
