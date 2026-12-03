"use client";

import Image from "next/image";
import { useRef } from "react";
import { useNativeVideo } from "@/hooks/useNativeVideo";

type Props = {
  video: {
    videoSrc: string;
    src: string;
    alt?: string;
  };
  image: {
    src: string;
    alt?: string;
  };
  imagePosition?: "left" | "right";
};

export default function VideoImageCards({
  video,
  image,
  imagePosition = "right",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useNativeVideo({ videoRef, videoSrc: video.videoSrc });

  const imageCard = (
    <div className="video-image-cards_card w-full h-full max-[992px]:h-auto max-[992px]:aspect-video relative overflow-hidden">
      <Image
        src={image.src}
        alt={image.alt ?? ""}
        fill
        loading="lazy"
        sizes="(max-width: 992px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );

  return (
    <div className="video-image-cards_component">
      <div className="video-image-cards_container relative">
        <div className="video-image-cards_wrapper aspect-video max-[992px]:aspect-auto grid grid-cols-2 max-[992px]:flex max-[992px]:flex-col gap-4 w-full relative overflow-hidden z-4">
          {imagePosition === "left" && imageCard}
          <div className="video-image-cards_card w-full h-full max-[992px]:h-auto max-[992px]:aspect-video relative overflow-hidden">
            <Image
              src={video.src}
              alt={video.alt ?? ""}
              fill
              loading="lazy"
              sizes="(max-width: 992px) 100vw, 50vw"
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
          {imagePosition === "right" && imageCard}
        </div>
      </div>
    </div>
  );
}
