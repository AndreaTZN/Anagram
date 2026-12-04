"use client";

import Image from "next/image";
import { useRef } from "react";
import { useNativeVideo } from "@/hooks/useNativeVideo";

type CardProps = {
  videoSrc: string;
  src: string;
  alt?: string;
};

type Props = {
  card1: CardProps;
  card2: CardProps;
};

export default function VideoTwoCards({ card1, card2 }: Props) {
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);

  useNativeVideo({ videoRef: videoRef1, videoSrc: card1.videoSrc });
  useNativeVideo({ videoRef: videoRef2, videoSrc: card2.videoSrc });

  return (
    <div className="video-two_component">
      <div className="video-two_container relative">
        <div className="video-two_wrapper aspect-video grid grid-cols-2 gap-4 w-full relative overflow-hidden z-4">
          {[
            { ref: videoRef1, card: card1 },
            { ref: videoRef2, card: card2 },
          ].map(({ ref, card }, i) => (
            <div
              key={i}
              className="video-two_card w-full h-full relative overflow-hidden"
            >
              <Image
                src={card.src}
                alt={card.alt ?? ""}
                fill
                loading="lazy"
                sizes="(max-width: 992px) 100vw, 50vw"
                className="object-cover z-1 scale-[1.01]"
              />
              <video
                ref={ref}
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover z-2 scale-[1.01] opacity-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
