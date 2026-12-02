import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Same live zone as useVimeoPlayer: the file is only attached while the block
// is near the screen, so a long case page doesn't keep every video buffered.
const LIVE_MARGIN = "200%";

type Options = {
  videoRef: RefObject<HTMLVideoElement | null>;
  videoSrc?: string;
};

export function useNativeVideo({ videoRef, videoSrc }: Options) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    const src = videoSrc;

    const scroller = document.getElementById("smooth-scroll-container") ?? undefined;
    // React doesn't reliably reflect `muted` to the DOM, and unmuted autoplay is blocked.
    video.muted = true;

    // Revealed only once frames render, so the poster never flashes to black.
    const reveal = () => gsap.to(video, { autoAlpha: 1, duration: 0.4, ease: "power1.out" });
    video.addEventListener("playing", reveal);

    function attach() {
      if (!video || video.getAttribute("src")) return;
      video.src = src;
    }

    function detach() {
      if (!video) return;
      video.pause();
      video.removeAttribute("src");
      // Without load() the element keeps its connection and decoded frames.
      video.load();
      gsap.set(video, { autoAlpha: 0 });
    }

    const liveSt = ScrollTrigger.create({
      trigger: video,
      scroller,
      start: `top bottom+=${LIVE_MARGIN}`,
      end: `bottom top-=${LIVE_MARGIN}`,
      onToggle: (self) => (self.isActive ? attach() : detach()),
    });

    const playSt = ScrollTrigger.create({
      trigger: video,
      scroller,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        if (!self.isActive) return video.pause();
        // ScrollTrigger fires callbacks in reverse order when scrolling up, so on a
        // jump back this can run before liveSt has attached the file.
        attach();
        video.play().catch(() => {});
      },
    });

    return () => {
      liveSt.kill();
      playSt.kill();
      video.removeEventListener("playing", reveal);
      detach();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoSrc]);
}
