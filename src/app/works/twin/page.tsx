import type { Metadata } from "next";
import { Fragment } from "react";
import CaseNavSetter from "@/components/CaseNavSetter";
import CaseStudyJsonLd from "@/components/CaseStudyJsonLd";
import CaseTabContent from "@/components/CaseTabContent";
import Frame01 from "@/components/cases-frame/Frame01";
import type { CaseNavData } from "@/contexts/CaseNavContext";
import NextCase from "@/components/cases-frame/NextCase";
import Frame02 from "@/components/cases-frame/Frame02";
import Video169 from "@/components/cases-frame/Video169";
import VideoImageCards from "@/components/cases-frame/VideoImageCards";
import VideoTwoCards from "@/components/cases-frame/VideoTwoCards";
import ProjectInfoFaq from "@/components/cases-frame/ProjectInfoFaq";

const R2_TWIN = "https://media.anagram.club/twin";

export const metadata: Metadata = {
  title: "Twin — Anagram Club",
  description:
    "Explore Twin, the wearable AI that understands you. Branding and website design by Anagram Club. View the complete project showcase.",
  alternates: { canonical: "/works/twin" },
  openGraph: { images: ["/opengraph.webp"] },
  robots: { index: true, follow: true },
};

const navData: CaseNavData = {
  title: "Twin",
  description:
    "Twin is the wearable AI built to understand its user, an invisible and highly technical system that needed to become immediately legible. We partnered with Twin to create a brand identity and website capable of expressing that system: a logo conceived as an evolving pattern of points and blocks, evoking an interconnected network.",
  liveUrl: "https://twin.so/",
};

const projectDescription = (
  <Fragment key="twin-project-description">
    <p>
      Twin is the wearable AI that understands you. Branding and website design
      by Anagram Club.
    </p>
    <p className="mt-4">
      anagram created the brand identity and website for Twin with the goal of
      making an invisible, highly technical system immediately legible. The logo
      is conceived as an evolving system: its pattern of points and blocks
      evokes an interconnected network representing the management and
      optimization of energy flows.
    </p>
  </Fragment>
);

export default function TwinCasePage() {
  return (
    <main className="relative flex-1 pt-4 pr-4 pl-2 pb-4 max-[766px]:px-4 max-[766px]:pt-4">
      <CaseStudyJsonLd slug="twin" data={navData} image="/works/twin/1.avif" />
      <CaseNavSetter data={navData} />
      <div id="case-page" className="flex flex-col gap-4">
        <CaseTabContent
          release={
            <div className="flex flex-col gap-4">
              <Frame01 src="/works/twin/1.avif" alt="Twin 1" priority />
              <Frame02
                img1={{ src: "/works/twin/2.avif", alt: "Twin 2" }}
                img2={{ src: "/works/twin/3.avif", alt: "Twin 3" }}
              />
              <Frame01 src="/works/twin/4.avif" alt="Twin 4" />
              <Frame01 src="/works/twin/5.avif" alt="Twin 5" />
              <Frame01 src="/works/twin/6.avif" alt="Twin 6" />
              <Video169
                src="/works/twin/7.avif"
                alt="poster 7"
                videoSrc={`${R2_TWIN}/release/1.mp4`}
              />
              <VideoImageCards
                video={{
                  videoSrc: `${R2_TWIN}/release/2.mp4`,
                  src: "/works/twin/8.avif",
                  alt: "Poster 8",
                }}
                image={{
                  src: "/works/twin/9.avif",
                  alt: "Twin 9",
                }}
              />
              <VideoTwoCards
                card1={{
                  src: "/works/twin/10.avif",
                  alt: "Twin 10",
                  videoSrc: `${R2_TWIN}/release/3.mp4`,
                }}
                card2={{
                  src: "/works/twin/11.avif",
                  alt: "Twin 11",
                  videoSrc: `${R2_TWIN}/release/4.mp4`,
                }}
              />
              <Frame01 src="/works/twin/12.avif" alt="Twin 12" />
              <ProjectInfoFaq projectDescription={projectDescription} />
            </div>
          }
        />
        <NextCase
          projectName="Henoo"
          href="/works/henoo"
          media={{
            type: "video",
            videoSrc: "https://media.anagram.club/henoo/release/1.mp4",
            posterSrc: "/works/Henoo/2.avif",
            posterAlt: "Henoo",
          }}
        />
      </div>
    </main>
  );
}
