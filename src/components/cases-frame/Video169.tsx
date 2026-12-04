"use client";

import Image from "next/image";
import { useRef } from "react";
import { useNativeVideo } from "@/hooks/useNativeVideo";

type Props = {
  videoSrc: string;
  src: string;
  alt?: string;
  priority?: boolean;
};

export default function Video169({
  videoSrc,
  src,
  alt = "",
  priority = false,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useNativeVideo({ videoRef, videoSrc });

  return (
    <div className="framevideo16-9_component overflow-hidden">
      <div className="framevideo16-9_wrapper aspect-video relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          loading={priority ? undefined : "lazy"}
          priority={priority}
          sizes="100vw"
          className="object-cover z-1 scale-[1.01]"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover z-2 scale-[1.01] opacity-0"
        />
      </div>
    </div>
  );
}
