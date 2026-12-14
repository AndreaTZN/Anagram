// Shared by layout.tsx (server) and the loader components (client): a server
// component can't read plain constants out of a "use client" module.
export const LOADER_NAMES = ["monogram", "palette"] as const;

export type LoaderName = (typeof LOADER_NAMES)[number];

// Loader played on a visitor's first page of the session. Null while the
// proposals are under review: they only play with ?loader=<name>.
export const DEFAULT_LOADER: LoaderName | null = null;

const SEEN_KEY = "anagram:loader-seen";

// Inlined in <head> so the cover is decided before first paint: no flash of
// the page under the loader, no flash of the loader on later visits.
export const LOADER_SCRIPT = `try{var d=document.documentElement.dataset,q=new URLSearchParams(location.search).get("loader"),f=${JSON.stringify(DEFAULT_LOADER)};if(${JSON.stringify(LOADER_NAMES)}.includes(q)){d.loader=q;d.loaderPreview="true"}else if(f&&!sessionStorage.getItem("${SEEN_KEY}"))d.loader=f}catch(e){}`;

export type LoaderProps = {
  /** True once the page behind is loaded; read at the end of each beat. */
  isReady: () => boolean;
  /** The loader paints its own background from here on. */
  onFirstFrame: () => void;
  /** Restarts the videos behind, before the loader is fully gone. Optional to
   * call: they restart when it leaves anyway. */
  onReveal: () => void;
  onDone: () => void;
  /** The loader can't run here (no WebGL): fall back to the plain cover. */
  onError: () => void;
};

// <html data-loader> is the single source of truth, since CSS reads it too.
const listeners = new Set<() => void>();

export function subscribeLoader(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getActiveLoader() {
  return (document.documentElement.dataset.loader ?? null) as LoaderName | null;
}

export function isLoaderPreview() {
  return document.documentElement.dataset.loaderPreview === "true";
}

export function setActiveLoader(name: LoaderName | null) {
  if (name) document.documentElement.dataset.loader = name;
  else delete document.documentElement.dataset.loader;
  listeners.forEach((listener) => listener());
}

export function markLoaderSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage blocked (private mode): the loader simply replays next load.
  }
}

// A slow image or third-party script must not keep the site hidden.
const MAX_WAIT_MS = 4000;

export function pageReady() {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) =>
          window.addEventListener("load", () => resolve(), { once: true }),
        );
  return Promise.race([
    Promise.all([loaded, document.fonts.ready]),
    new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS)),
  ]);
}

// Any video playing behind the loader drops Chrome to the clip's 30 fps. Unlike
// holdVideos() in page-transition.ts, this also holds the ones driven by their
// own component: the loader hides them all. Returns the release function, which
// only acts once.
export function pauseVideosBehindLoader() {
  const held = new Set<HTMLVideoElement>();

  function hold(video: HTMLVideoElement) {
    held.add(video);
    video.pause();
  }

  // Capture phase: media events don't bubble.
  function onPlay(event: Event) {
    if (event.target instanceof HTMLVideoElement) hold(event.target);
  }

  document.addEventListener("play", onPlay, true);
  document.querySelectorAll("video").forEach((video) => {
    if (!video.paused) hold(video);
  });

  return () => {
    document.removeEventListener("play", onPlay, true);
    held.forEach((video) => {
      if (video.isConnected) video.play().catch(() => {});
    });
    held.clear();
  };
}
