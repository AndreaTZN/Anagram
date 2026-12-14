"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import {
  getActiveLoader,
  isLoaderPreview,
  markLoaderSeen,
  pageReady,
  pauseVideosBehindLoader,
  setActiveLoader,
  subscribeLoader,
  type LoaderName,
} from "@/lib/site-loader";
import LoaderPicker from "./LoaderPicker";
import LoaderPlain from "./LoaderPlain";

// Split per loader, so a visitor only downloads the one that plays.
const LOADERS = {
  monogram: dynamic(() => import("./LoaderMonogram"), { ssr: false }),
  palette: dynamic(() => import("./LoaderPalette"), { ssr: false }),
};

function LoaderStage({ name }: { name: LoaderName | null }) {
  const ready = useRef(false);
  const releaseVideos = useRef(() => {});
  const [painted, setPainted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!name) return;
    const release = pauseVideosBehindLoader();
    releaseVideos.current = release;
    pageReady().then(() => {
      ready.current = true;
    });
    return release;
  }, [name]);

  const isReady = useCallback(() => ready.current, []);
  const onFirstFrame = useCallback(() => setPainted(true), []);
  const onReveal = useCallback(() => releaseVideos.current(), []);
  const onDone = useCallback(() => {
    markLoaderSeen();
    setActiveLoader(null);
  }, []);
  const onError = useCallback(() => setFailed(true), []);

  const plain =
    failed ||
    (name !== null &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const Loader = name && (plain ? LoaderPlain : LOADERS[name]);

  return (
    <div
      id="site-loader"
      aria-hidden="true"
      style={painted ? { backgroundColor: "transparent" } : undefined}
      className="fixed inset-0 z-100 hidden bg-[#0c0c0c] [html[data-loader]_&]:block"
    >
      {Loader && (
        <Loader
          isReady={isReady}
          onFirstFrame={onFirstFrame}
          onReveal={onReveal}
          onDone={onDone}
          onError={onError}
        />
      )}
    </div>
  );
}

export default function SiteLoader() {
  const name = useSyncExternalStore(
    subscribeLoader,
    getActiveLoader,
    () => null,
  );
  const preview = useSyncExternalStore(
    subscribeLoader,
    isLoaderPreview,
    () => false,
  );
  const [run, setRun] = useState(0);

  function play(next: LoaderName) {
    const url = new URL(window.location.href);
    url.searchParams.set("loader", next);
    window.history.replaceState(window.history.state, "", url);
    setRun(run + 1);
    setActiveLoader(next);
  }

  return (
    <>
      <LoaderStage key={run} name={name} />
      {preview && <LoaderPicker playing={name} onPlay={play} />}
    </>
  );
}
