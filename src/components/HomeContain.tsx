"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Badge from "./Badge";
import { type ArrowWebGLHandle } from "@/components/icons/ArrowWebGL";
import MerchCard from "./MerchCard";
import ToolCard from "./ToolCard";
import Video169 from "@/components/cases-frame/Video169";

import NewsModal, { type NewsClosing, type NewsSection } from "./NewsModal";
import ArticleIcon from "./icons/Article";
import { useNativeVideo } from "@/hooks/useNativeVideo";

gsap.registerPlugin(useGSAP);

// Grid is 1 col, 4 cols from md, 5 from 2xl — keeps Next from serving a
// full-width source for what renders as a fifth-width thumbnail.
const CARD_SIZES = "(min-width: 96rem) 20vw, (min-width: 768px) 25vw, 100vw";

type Work = {
  name: string;
  description?: string;
  price?: string;
  badge?: string;
  externalLink?: string;
  href?: string;
  tag?: string;
  // Modal title for news, when it differs from the card's name.
  headline?: string;
  sections?: NewsSection[];
  closing?: NewsClosing;
  media: {
    type: "image" | "video";
    src?: string;
    poster?: string;
    // Remote file (R2), attached only near the viewport; `src` is for local clips.
    videoSrc?: string;
    aspect: string;
    bg?: string;
  };
};

const works: Work[] = [
  {
    name: "Rayon",
    tag: "Coming project",
    description:
      "Rethinking how spaces are designed. A platform bringing drawing, visualization, and collaboration together, giving architects and designers more freedom to create.",
    media: {
      type: "video",
      src: "/thumb-work/rayon.mp4",
      poster: "/thumb-work/rayon-home-poster.webp",
      aspect: "aspect-[300/336]",
    },
  },
  {
    name: "Summer Offsite",
    headline: "SUMMER OFFSITE:\nA week with Anagram.",
    tag: "News",
    description:
      "Once a year, we step away from the studio for a few days to spend time together and take a break from our usual routine.",
    media: {
      type: "video",
      src: "/news/SummerOffsite/offsite.mp4",
      poster: "/news/SummerOffsite/offsite-poster.webp",
      aspect: "aspect-[34/45]",
    },

    sections: [
      {
        title: "Home for the week.",
        paragraphs: [
          "We settled into Villa Victoria, a spacious three-storey house in the heart of Arcachon.",
          "Everyone had their own room, and the ground floor quickly became the place where we gathered.",
        ],
        experience: "sphere",
      },
      {
        title: "Same work, different setup.",
        paragraphs: [
          "Client work didn’t stop while we were away. We spent mornings on client projects and afternoons on the studio’s own projects.",
          "It was a chance to work side by side, share ideas and work through challenges more easily than we could remotely.",
        ],
        experience: "pile",
      },
      {
        title: "Not everything was about work.",
        paragraphs: [
          "There was a foosball table downstairs. Let’s just say it got plenty of use that week.",
          "We squeezed in plenty of games between work sessions, with varying degrees of success.",
          "Some of us won more than others. We won’t name names, but a few people had five days to improve, and it still wasn’t enough.",
        ],
        experience: "counter",
      },
    ],
    closing: {
      paragraphs: [
        "After five days in Arcachon, it was time to head home. Between work, activities and time spent together, the week had been full.",
        "See you next year for another offsite.",
      ],
      image: {
        src: "/news/SummerOffsite/arcachon.png",
        alt: "Arcachon 2026, bird illustration",
        width: 2939,
        height: 3028,
      },
    },
  },
  {
    name: "Bitstack",
    tag: "News",
    description:
      "A bold new identity for Bitstack, reflecting its evolution and ambitions for the future.",
    externalLink: "https://taap.it/PKEgpbt",
    media: {
      type: "image",
      src: "/news/bitstack.webp",
      aspect: "aspect-[280/250]",
    },
  },
  {
    name: "Wastetide",
    href: "/works/wastetide",
    tag: "Works",
    description:
      "Build a brand and digital experience capable of reframing industrial waste as a source of value, translating Wastetide's AI-driven shift in perspective into a clear, credible identity.",
    media: {
      type: "image",
      src: "/thumb-work/wastetide.webp",
      aspect: "aspect-[279/300]",
    },
  },

  {
    name: "Symbl",
    tag: "Tools",
    description: "Stress-test your logo before the world does.",
    externalLink: "https://www.symbl.space/",
    media: {
      type: "image",
      src: "/thumb-work/symbl.jpg",
      aspect: "aspect-[280/250]",
      bg: "#f5f5f5",
    },
  },
  {
    name: "Incard",
    tag: "Coming project",
    description:
      "Design a trophy system that transforms key milestones into meaningful, shareable rewards, turning business growth into something Incard's community can proudly earn and display.",
    media: {
      type: "image",
      src: "/thumb-work/incard-home.webp",
      aspect: "aspect-[279/200]",
    },
  },
  {
    name: "Amazon acquires Bee",
    tag: "News",
    description:
      "Amazon has acquired Bee, the AI wearable startup behind a personal assistant designed to capture conversations and memories throughout the day. Read the full story on TechCrunch.",
    externalLink:
      "https://techcrunch.com/2025/07/22/amazon-acquires-bee-the-ai-wearable-that-records-everything-you-say/",
    media: {
      type: "image",
      src: "/news/bee-news.webp",
      aspect: "aspect-[280/250]",
    },
  },
  {
    name: "Fortuneo",
    href: "/works/fortuneo",
    tag: "Works",
    description:
      "Transform Fortuneo into a more desirable, premium brand while preserving what makes it unique: France's most affordable, always-free online bank that stays competitive yet human.",
    media: {
      type: "video",
      videoSrc: "https://media.anagram.club/thumb/fortuneo.mp4",
      poster: "/thumb-work/fortuneo-vimeo-frame.webp",
      aspect: "aspect-[280/300]",
    },
  },
  {
    name: "Planity takes over Germany",
    tag: "News",
    description:
      "Planity's latest campaign brings the photography created by Anagram to the streets of Germany. Rolled out across Cologne, Frankfurt, Hamburg, Munich and Nuremberg, the campaign brings the brand's photography into the public space.",
    externalLink: "https://www.instagram.com/p/DY2HO9noNYw/",
    media: {
      type: "image",
      src: "/news/planity-news.webp",
      aspect: "aspect-[280/200]",
    },
  },
  {
    name: "Founders Future",
    href: "/works/founders-future",
    tag: "Works",
    description:
      "Clarify the brand’s positioning in a competitive global investment landscape, strengthen credibility with founders and stakeholders, and build a visual and narrative system capable of supporting international growth.",
    media: {
      type: "image",
      src: "/thumb-work/founders-future-home.webp",
      aspect: "aspect-[280/250]",
    },
  },
  {
    name: "Planity",
    href: "/works/planity",
    tag: "Works",
    description:
      "Simplify the booking experience by reducing friction and improving conversion, while evolving the product beyond a purely functional interface.",
    media: {
      type: "video",
      videoSrc: "https://media.anagram.club/thumb/planity.mp4",
      poster: "/thumb-work/planity-vimeo-frame.webp",
      aspect: "aspect-[280/300]",
    },
  },
  {
    name: "Amo",
    href: "/works/amo",
    tag: "Works",
    description:
      "Produce keys graphics elements required for the app while remaining fully aligned with the visual direction defined by the amo team.",
    media: {
      type: "image",
      src: "/thumb-work/amo-home.webp",
      aspect: "aspect-[280/200]",
    },
  },
];

const FILTERS = ["All", "Works", "Merch", "News", "Coming project", "Tools"];

function slugify(name: string) {
  return name.toLowerCase().replaceAll(" ", "-");
}

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c0c0c]";

type WorkCardProps = {
  work: Work;
  priority: boolean;
  onOpenNews: (work: Work, source: HTMLElement) => void;
};

function WorkCard({ work, priority, onOpenNews }: WorkCardProps) {
  if (work.tag === "Merch" && work.price) {
    return (
      <MerchCard name={work.name} price={work.price} src={work.media.src!} />
    );
  }

  if (work.tag === "Tools") {
    return (
      <ToolCard
        name={work.name}
        description={work.description}
        src={work.media.src!}
        href={work.externalLink}
        aspect={work.media.aspect}
      />
    );
  }

  return (
    <MediaWorkCard work={work} priority={priority} onOpenNews={onOpenNews} />
  );
}

// Holds the hooks so WorkCard can return early for Merch and Tools cards.
function MediaWorkCard({ work, priority, onOpenNews }: WorkCardProps) {
  const isNews = work.tag === "News";
  // Only news with an article body open in the modal; the others link out.
  const opensArticle = isNews && Boolean(work.sections?.length);

  // Linked-out news only: modal articles are marked by the icon next to the title.
  const isArticle = isNews && !opensArticle && Boolean(work.externalLink);
  const badgeLabel =
    work.badge ??
    (work.tag === "Coming project"
      ? "Coming soon"
      : isArticle
        ? "Article"
        : undefined);

  const overlayRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<ArrowWebGLHandle>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useNativeVideo({ videoRef, videoSrc: work.media.videoSrc });

  useGSAP(() => {
    gsap.set(overlayRef.current, { opacity: 0 });
  }, []);

  function handleEnter() {
    gsap.to(overlayRef.current, {
      opacity: 0.08,
      duration: 0.3,
      ease: "power2.out",
    });
    arrowRef.current?.play();
  }

  function handleLeave() {
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
  }

  const media = (
    <div
      className={`relative ${work.media.aspect} overflow-hidden w-full`}
      style={{ backgroundColor: work.media.bg }}
    >
      {work.media.type === "image" ? (
        work.media.src && (
          <Image
            src={work.media.src}
            alt={work.name}
            fill
            sizes={CARD_SIZES}
            priority={priority}
            className="object-cover"
          />
        )
      ) : work.media.src ? (
        // A local clip: NewsModal reuses this element for its opening transition.
        <video
          src={work.media.src}
          poster={work.media.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <>
          {work.media.poster && (
            <Image
              src={work.media.poster}
              alt={work.name}
              fill
              sizes={CARD_SIZES}
              priority={priority}
              className="object-cover"
            />
          )}
          {work.media.videoSrc && (
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover opacity-0"
            />
          )}
        </>
      )}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-[#0c0c0c] opacity-0 pointer-events-none"
      />
      {badgeLabel && (
        <Badge
          label={badgeLabel}
          id={isArticle ? `home-news-${slugify(work.name)}-article` : undefined}
          arrow={isArticle}
          arrowRef={arrowRef}
        />
      )}
    </div>
  );

  const details = (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2 w-full">
        <span className="text-[#0c0c0c] font-medium leading-[0.9] text-sm">
          {work.name}
        </span>
        {work.price && (
          <span className="text-[#7e7e7e] leading-[1.3] text-sm">
            {work.price}
          </span>
        )}
        {/* The icon marks articles read in the modal; linked news carry the badge on the media. */}
        {opensArticle ? (
          <span
            id={`home-news-${slugify(work.name)}-article`}
            role="img"
            aria-label="Article"
            className="flex shrink-0 text-[#b3b3b3]"
          >
            <ArticleIcon className="size-3" />
          </span>
        ) : (
          work.externalLink &&
          !isArticle && (
            <span className="text-[#0c0c0c] leading-[0.9] text-sm">↗</span>
          )
        )}
      </div>
      {work.description && (
        <p className="text-[#7e7e7e] leading-[1.3] text-sm">
          {work.description}
        </p>
      )}
    </div>
  );

  const cardId = `home-card-${slugify(work.name)}`;

  if (opensArticle) {
    return (
      <div id={cardId} className="flex flex-col gap-3">
        {/* The article opens in a modal that morphs out of the card instead of leaving the site. */}
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Read article: ${work.name}`}
          onClick={(event) => onOpenNews(work, event.currentTarget)}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="block w-full cursor-pointer text-left outline-none"
        >
          {media}
        </button>
        {details}
      </div>
    );
  }

  // The whole card is the link so crawlers read the name and description as
  // anchor text; aria-label keeps the screen-reader name to the project name.
  const linkProps = {
    id: cardId,
    "aria-label": work.name,
    className: `flex flex-col gap-3 ${FOCUS_RING}`,
    onMouseEnter: handleEnter,
    onMouseLeave: handleLeave,
  };

  if (work.href) {
    return (
      <Link href={work.href} {...linkProps}>
        {media}
        {details}
      </Link>
    );
  }

  if (work.externalLink) {
    return (
      <a
        href={work.externalLink}
        target="_blank"
        rel="noopener noreferrer"
        {...linkProps}
      >
        {media}
        {details}
      </a>
    );
  }

  return (
    <div id={cardId} className="flex flex-col gap-3">
      {media}
      {details}
    </div>
  );
}

function WastetideVideoLink({ hideOnWide }: { hideOnWide: boolean }) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const link = linkRef.current;
      const badge = badgeRef.current;
      if (!link || !badge) return;

      const media = gsap.matchMedia();
      media.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(badge, { x: "0rem", y: "0rem" });
          const position = { x: 0, y: 0 };
          // Explicit setters preserve rem units while quickTo interpolates plain numbers.
          const setX = gsap.quickSetter(badge, "x", "rem");
          const setY = gsap.quickSetter(badge, "y", "rem");
          const xTo = gsap.quickTo(position, "x", {
            duration: 0.5,
            ease: "power3.out",
            onUpdate: () => setX(position.x),
          });
          const yTo = gsap.quickTo(position, "y", {
            duration: 0.5,
            ease: "power3.out",
            onUpdate: () => setY(position.y),
          });

          const follow = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            const bounds = link.getBoundingClientRect();
            const rem = parseFloat(
              getComputedStyle(document.documentElement).fontSize,
            );
            const left = gsap.utils.clamp(
              rem,
              Math.max(rem, bounds.width - badge.offsetWidth - rem),
              event.clientX - bounds.left - badge.offsetWidth / 2,
            );
            const top = gsap.utils.clamp(
              rem,
              Math.max(rem, bounds.height - badge.offsetHeight - rem),
              event.clientY - bounds.top - badge.offsetHeight / 2,
            );
            // Offset positions stay fixed while the badge's transform follows the pointer.
            xTo((left - badge.offsetLeft) / rem);
            yTo((top - badge.offsetTop) / rem);
          };

          function reset() {
            xTo(0);
            yTo(0);
          }

          const observer = new ResizeObserver(reset);
          observer.observe(link);
          observer.observe(badge);
          link.addEventListener("pointerenter", follow);
          link.addEventListener("pointermove", follow);
          link.addEventListener("pointerleave", reset);
          link.addEventListener("pointercancel", reset);

          return () => {
            observer.disconnect();
            link.removeEventListener("pointerenter", follow);
            link.removeEventListener("pointermove", follow);
            link.removeEventListener("pointerleave", reset);
            link.removeEventListener("pointercancel", reset);
          };
        },
      );

      return () => media.revert();
    },
    { scope: linkRef },
  );

  return (
    <Link
      id="home-wastetide-video"
      ref={linkRef}
      href="/works/wastetide"
      aria-label="View Wastetide project"
      className={`group relative block col-span-1 md:col-span-4 md:row-start-2 md:my-8 2xl:col-span-5 overflow-hidden aspect-video focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c0c0c] ${hideOnWide ? "2xl:hidden" : ""}`}
    >
      <div
        id="home-wastetide-media"
        className="pointer-events-none"
        inert
        aria-hidden="true"
      >
        <Video169
          src="/works/Wastetide/2.webp"
          alt="Wastetide video"
          videoSrc={`https://media.anagram.club/wastetide/01.mp4`}
        />
      </div>
      <span
        id="home-wastetide-badge"
        ref={badgeRef}
        className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-4 whitespace-nowrap backdrop-blur-[1.0625rem] bg-[rgba(12,12,12,0.2)] px-4 py-3 rounded-full"
      >
        <span
          id="home-wastetide-badge-title"
          className="text-white text-sm font-medium leading-[0.9]"
        >
          Wastetide
        </span>
        <span
          id="home-wastetide-badge-cta"
          className="text-white/75 group-hover:text-white text-[0.8125rem] leading-[0.9]"
        >
          See project
        </span>
      </span>
    </Link>
  );
}

export default function HomeContain() {
  const [activeFilter, setActiveFilter] = useState("All");
  // `pendingFilter` is what the user clicked; `activeFilter` only swaps once the
  // grid has faded out, so the content never changes while it is visible.
  const [pendingFilter, setPendingFilter] = useState("All");
  // Stays false until the first filter click so the initial render is not animated.
  const hasFiltered = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const gridTweenRef = useRef<gsap.core.Tween | null>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const filterTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const labelWidth = useRef(0);
  const labelHidden = useRef(false);
  const [openNews, setOpenNews] = useState<{
    work: Work;
    source: HTMLElement;
  } | null>(null);

  function animateFilters(instant = false) {
    const group = filtersRef.current;
    if (!group) return;

    const buttons = Array.from(group.querySelectorAll("button"));
    const selected = buttons.findIndex(
      (button) => button.getAttribute("aria-pressed") === "true",
    );
    if (selected < 0) return;

    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const widths = buttons.map((button) => button.offsetWidth / rem);
    const push = widths[selected] * 0.1 + 0.175;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const inFlight = filterTimelineRef.current?.isActive();
    filterTimelineRef.current?.kill();

    // Reserve room for the widest chip's swell inside the horizontal scroller.
    gsap.set(group, {
      paddingInline: `${Math.max(...widths) * 0.13 + 0.5}rem`,
    });

    const timeline = gsap.timeline();
    filterTimelineRef.current = timeline;

    buttons.forEach((button, index) => {
      const text = button.querySelector<HTMLSpanElement>("[data-filter-label]");
      if (!text) return;

      const isSelected = index === selected;
      const distance = Math.abs(index - selected);
      const scale = isSelected ? 1.1 : 1;
      const x = `${Math.sign(index - selected) * push}rem`;
      const colors = {
        backgroundColor: isSelected ? "#0c0c0c" : "#f5f5f5",
        color: isSelected ? "#ffffff" : "#7c7c7c",
      };

      if (instant || reduceMotion) {
        gsap.set(button, { x, scaleX: scale, scaleY: scale, ...colors });
        gsap.set(text, { scale: 1 / scale });
        return;
      }

      // An interrupted wave starts at its current position without a new delay.
      const delay = inFlight ? 0 : distance * 0.022;
      const duration = 0.55 + Math.min(distance, 3) * 0.04;
      timeline
        .to(button, { x, duration, ease: "back.out(1.2)" }, delay)
        .to(
          button,
          { scaleX: scale, duration, ease: "elastic.out(1, 0.5)" },
          delay,
        )
        .to(
          button,
          { scaleY: scale, duration, ease: "back.out(1.4)" },
          delay + 0.05,
        )
        .to(button, { ...colors, duration: 0.2, ease: "power1.out" }, 0)
        // Let the label swell first, then cancel the button's resting scale.
        .to(
          text,
          { scale: 1 / scale, duration: 0.4, ease: "power2.out" },
          delay + (isSelected ? 0.12 : 0),
        );
    });
  }

  useGSAP(() => animateFilters(!hasFiltered.current), {
    dependencies: [pendingFilter],
    scope: filtersRef,
  });

  useGSAP(
    (_context, contextSafe) => {
      const group = filtersRef.current;
      if (!group || !contextSafe) return;

      const settle = contextSafe(() => animateFilters(true));
      const observer = new ResizeObserver(settle);
      group
        .querySelectorAll("button")
        .forEach((button) => observer.observe(button));
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      motion.addEventListener("change", settle);

      return () => {
        observer.disconnect();
        motion.removeEventListener("change", settle);
      };
    },
    { scope: filtersRef },
  );

  // Fade the grid out on click, swap the filter, then fade the cards back in.
  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid || !hasFiltered.current) return;
      // A newer selection must cancel the previous filter's pending commit.
      gridTweenRef.current?.kill();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (pendingFilter !== activeFilter) {
        gridTweenRef.current = gsap.to(grid, {
          opacity: 0,
          y: reduceMotion ? 0 : "0.5rem",
          duration: reduceMotion ? 0 : 0.25,
          ease: "power2.out",
          onComplete: () => setActiveFilter(pendingFilter),
        });
        return;
      }

      gsap.set(grid, { opacity: 1, y: 0 });
      gridTweenRef.current = gsap.fromTo(
        grid.children,
        { opacity: 0, y: reduceMotion ? 0 : "0.75rem" },
        {
          opacity: 1,
          y: 0,
          duration: reduceMotion ? 0 : 0.45,
          ease: "power2.out",
          stagger: reduceMotion ? 0 : 0.04,
          clearProps: "transform,opacity",
        },
      );
    },
    { dependencies: [pendingFilter, activeFilter] },
  );

  function handlePillsScroll(e: React.UIEvent<HTMLDivElement>) {
    const label = labelRef.current;
    if (!label) return;
    const shouldHide = e.currentTarget.scrollLeft > 4;
    if (shouldHide === labelHidden.current) return;
    labelHidden.current = shouldHide;
    if (shouldHide && !labelWidth.current) {
      labelWidth.current = label.offsetWidth;
    }
    gsap.to(label, {
      width: shouldHide ? 0 : labelWidth.current,
      marginRight: shouldHide ? 0 : "1rem",
      opacity: shouldHide ? 0 : 1,
      duration: 0.3,
      ease: "power2.out",
    });
  }

  const filtered =
    activeFilter === "All"
      ? works
      : works.filter((w) => w.tag === activeFilter);

  // Hide filters that no work is tagged with; "All" always stays.
  const visibleFilters = FILTERS.filter(
    (filter) => filter === "All" || works.some((w) => w.tag === filter),
  );

  // The video sits after 4 cards in the DOM (mobile order). From md it is pinned
  // to grid row 2 in CSS, so row 1 fills itself with 4 or 5 cards depending on
  // the columns: server and client render the same layout, with no shift.
  const cardsBeforeVideo = 4;

  return (
    <div id="home-content" className="flex flex-col gap-4">
      {/* Filters */}
      <div id="home-filters" className="flex items-center min-w-0">
        <span
          id="home-filters-label"
          ref={labelRef}
          className="text-[#7e7e7e] text-base leading-[0.8] shrink-0 mr-4 overflow-hidden whitespace-nowrap"
        >
          Filters
        </span>

        <div
          id="home-filters-scroll"
          onScroll={handlePillsScroll}
          className="min-w-0 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden -my-2 -mx-4 px-4 md:mx-0 md:px-0"
        >
          <div
            id="home-filters-options"
            ref={filtersRef}
            role="group"
            aria-labelledby="home-filters-label"
            className="flex w-max items-center gap-2 px-7 py-2"
          >
            {visibleFilters.map((filter) => (
              <button
                id={`home-filter-${filter.toLowerCase().replaceAll(" ", "-")}`}
                key={filter}
                type="button"
                aria-pressed={pendingFilter === filter}
                aria-controls="home-grid"
                onClick={() => {
                  hasFiltered.current = true;
                  setPendingFilter(filter);
                }}
                className={`min-w-16 px-4 py-3 rounded-full text-sm leading-[0.8] cursor-pointer shrink-0 whitespace-nowrap origin-center touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c0c0c] ${
                  pendingFilter === filter
                    ? "bg-[#0c0c0c] text-white"
                    : "bg-[#f5f5f5] text-[#7C7C7C]"
                }`}
              >
                <span
                  id={`home-filter-${filter.toLowerCase().replaceAll(" ", "-")}-label`}
                  data-filter-label
                  className="inline-block origin-center"
                >
                  {filter}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div
        id="home-grid"
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-4 2xl:grid-cols-5 gap-10 md:gap-4 items-start"
      >
        {filtered.slice(0, cardsBeforeVideo).map((work) => (
          <WorkCard
            key={work.name}
            work={work}
            priority
            onOpenNews={(work, source) => setOpenNews({ work, source })}
          />
        ))}
        {filtered.length > cardsBeforeVideo && (
          <WastetideVideoLink
            // At 2xl, 5 cards fill row 1 alone: the video would trail with nothing after it.
            hideOnWide={filtered.length <= cardsBeforeVideo + 1}
          />
        )}
        {filtered.slice(cardsBeforeVideo).map((work) => (
          <WorkCard
            key={work.name}
            work={work}
            priority={false}
            onOpenNews={(work, source) => setOpenNews({ work, source })}
          />
        ))}
      </div>

      {openNews && (
        <NewsModal
          article={{
            title: openNews.work.headline ?? openNews.work.name,
            subtitle: openNews.work.description,
            ...(openNews.work.media.type === "video"
              ? {
                  image: openNews.work.media.poster!,
                  video: openNews.work.media.src,
                }
              : { image: openNews.work.media.src! }),
            aspect: openNews.work.media.aspect,
            sections: openNews.work.sections,
            closing: openNews.work.closing,
            link: openNews.work.externalLink,
          }}
          source={openNews.source}
          onClosed={() => setOpenNews(null)}
        />
      )}
    </div>
  );
}
