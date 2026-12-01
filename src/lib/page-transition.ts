// Same pattern as globalLenisRef: PageTransition registers its navigate
// function here so components that push routes programmatically (e.g. the
// case "close" button) can still get the exit/enter animation.
export const pageTransitionRef: { current: ((href: string) => void) | null } =
  { current: null };

export function transitionTo(href: string) {
  if (pageTransitionRef.current) {
    pageTransitionRef.current(href);
    return;
  }
  window.location.href = href;
}

// A native <video> playing alongside any other video drops Chrome to the
// clips' 30 fps, so autoplay clips wait until every transition animation that
// holds them is over. Videos driven by their own logic (no autoplay) or flagged
// data-transition="manual" are left to their component.
const heldVideos = new Set<HTMLVideoElement>();
let holdCount = 0;

function isHoldable(target: EventTarget | null): target is HTMLVideoElement {
  return (
    target instanceof HTMLVideoElement &&
    target.autoplay &&
    target.dataset.transition !== "manual"
  );
}

// Capture phase: media events don't bubble. Also catches the incoming
// page's clips when their autoplay kicks in mid-transition.
function holdOnPlay(event: Event) {
  if (!isHoldable(event.target)) return;
  heldVideos.add(event.target);
  event.target.pause();
}

function startHold() {
  document.addEventListener("play", holdOnPlay, true);
  document.querySelectorAll("video").forEach((video) => {
    if (!isHoldable(video) || video.paused) return;
    heldVideos.add(video);
    video.pause();
  });
}

function endHold() {
  document.removeEventListener("play", holdOnPlay, true);
  heldVideos.forEach((video) => {
    if (video.isConnected) video.play().catch(() => {});
  });
  heldVideos.clear();
}

// Returns the release function; clips resume once every hold is released.
export function holdVideos(): () => void {
  if (holdCount++ === 0) startHold();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--holdCount === 0) endHold();
  };
}

export function isHoldingVideos() {
  return holdCount > 0;
}
