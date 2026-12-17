import type { Metadata } from "next";
import { Fragment } from "react";
import CaseNavSetter from "@/components/CaseNavSetter";
import CaseStudyJsonLd from "@/components/CaseStudyJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import CaseTabContent from "@/components/CaseTabContent";
import Frame01 from "@/components/cases-frame/Frame01";
import type { CaseNavData } from "@/contexts/CaseNavContext";
import SplitTextImage from "@/components/cases-frame/SplitTextImage";
import NextCase from "@/components/cases-frame/NextCase";
import Video169 from "@/components/cases-frame/Video169";
import Frame02 from "@/components/cases-frame/Frame02";
import FourPhones from "@/components/cases-frame/FourPhones";
import VideoImageCards from "@/components/cases-frame/VideoImageCards";
import TeamCredits from "@/components/cases-frame/TeamCredits";
import Faq from "@/components/cases-frame/Faq";

const R2_BEE = "https://media.anagram.club/bee";

export const metadata: Metadata = {
  title: "Bee branding | Brand identity for wearable AI | anagram",
  description:
    "anagram created the brand identity for Bee, the wearable AI assistant that adapts to you. Logo, brand design and website for a hardware AI startup.",
  alternates: { canonical: "/works/bee" },
  openGraph: { images: ["/opengraph.webp"] },
  robots: { index: true, follow: true },
};

const navData: CaseNavData = {
  title: "Bee",
  description:
    "Bee is the wearable AI assistant designed to understand and adapt to each user, betting on hardware in a market flooded with software-based AI interfaces. We partnered with Bee to create a brand identity, website, and photography direction capable of expressing that bet: making AI feel desirable and reassuring as an everyday physical object.",
  liveUrl: "https://bee.computer/",
  release: {
    sections: [
      {
        id: "objectives",
        label: "Objectives",
        description:
          "Bee set out to become the warm, human face of ambient AI, building trust in a category shaped by privacy anxiety and cold, techy aesthetics. The brand needed to feel alive and modular, while carrying enough technical credibility to justify a device people talk to and rely on every day.",
      },
      {
        id: "strategy",
        label: "Strategy",
        description:
          "Bee built its identity around the bee itself: a symbol of small, quiet intelligence working constantly in the background. The metaphor became an abstract, modular mark, its two \"wings\" organically connected to evoke connectivity, tilted upward to signal evolution. Through this, an always-listening device is reframed as a companion that learns and grows with you, rather than one that watches you.",
      },
    ],
  },
};

const projectDescription = (
  <Fragment key="bee-project-description">
    <p>
      Bee is the wearable AI assistant designed to understand and adapt to
      each user. In a market flooded with software-based AI interfaces, Bee
      bets on hardware: a discreet, always-available physical device that
      learns from you over time. Bee was acquired by Amazon in 2025, marking
      its entry into the wearable AI space.
    </p>
    <p className="mt-4">
      anagram created the logo, full brand identity, website, and photography
      direction for Bee. Every element of the logo carries intentional
      meaning. The organic curves evoke modularity and adaptability, the
      connected wings symbolize seamless connectivity, and the 20 degree
      upward tilt signals evolution and forward momentum.
    </p>
    <p className="mt-4">
      The creative challenge was to make AI feel both desirable and
      reassuring as a physical everyday object. Not too technical, not too
      generic, a premium brand capable of owning a space that barely existed
      yet.
    </p>
  </Fragment>
);

const faqItems = [
  {
    question: "What does the Bee logo represent?",
    answer:
      "Each element is intentional. The curves evoke modularity and adaptability, the connected wings symbolize connectivity, and the 20 degree upward tilt signals evolution and progress.",
  },
  {
    question: "What did anagram deliver for Bee?",
    answer: "Logo, full brand identity, website, and photography direction.",
  },
  {
    question: "How do you brand a wearable AI product for mainstream appeal?",
    answer:
      "By centering the identity on daily use and personal adaptation rather than the underlying technology, making AI feel tangible, comfortable, and emotionally desirable rather than intimidating.",
  },
];

export default function BeeCasePage() {
  return (
    <main className="relative flex-1 pt-4 pr-4 pl-2 pb-4 max-[766px]:px-4 max-[766px]:pt-4">
      <CaseStudyJsonLd slug="bee" data={navData} image="/works/Bee/1.avif" />
      <FaqJsonLd path="/works/bee" items={faqItems} />
      <CaseNavSetter data={navData} />
      <h1 id="case-bee-seo-title" className="sr-only">
        Bee branding: brand identity for the wearable AI assistant that understands you
      </h1>
      <div id="case-page" className="flex flex-col gap-4">
        <CaseTabContent
          release={
            <div className="flex flex-col gap-4">
              <Frame01 src="/works/Bee/1.avif" alt="Bee 1" priority />
              <Frame01 src="/works/Bee/2.avif" alt="Bee 2" />
              <SplitTextImage
                title="Logo"
                description={`This logo represents a bee in an abstract manner. Its curves and graphic rendering evoke modularity, symbolizing Bee's ability to adapt to any user. The "wings" of the bee are organically connected to represent connectivity. The relatively smooth curves convey a sense of security and make the idea of using an AI device in everyday life more comforting. The icon is tilted 20% upwards to symbolize evolution.`}
                imageSrc="/works/Bee/3.avif"
                bgColor="#f3f0ed"
                imageFit="contain"
              />
              <Video169
                src="/works/Bee/4.avif"
                alt="poster video"
                videoSrc={`${R2_BEE}/release/1.mp4`}
              />
              <Frame01 src="/works/Bee/5.avif" alt="Bee 5" />
              <Frame01 src="/works/Bee/6.avif" alt="Bee 6" />
              <Frame02
                img1={{ src: "/works/Bee/7.avif", alt: "Bee 7" }}
                img2={{ src: "/works/Bee/8.avif", alt: "Bee 8" }}
              />
              <Frame01 src="/works/Bee/9.avif" alt="Bee 9" />
              <Frame01 src="/works/Bee/10.avif" alt="Bee 10" />
              <Frame02
                img1={{ src: "/works/Bee/11.avif", alt: "Bee 11" }}
                img2={{ src: "/works/Bee/12.avif", alt: "Bee 12" }}
              />
              <FourPhones
                bgColor="#000000"
                phone1={{ src: "/works/Bee/13.avif", alt: "Bee 13" }}
                phone2={{ src: "/works/Bee/14.avif", alt: "Bee 14" }}
                phone3={{ src: "/works/Bee/15.avif", alt: "Bee 15" }}
                phone4={{ src: "/works/Bee/16.avif", alt: "Bee 16" }}
              />
              <VideoImageCards
                video={{
                  videoSrc: `${R2_BEE}/release/2.mp4`,
                  src: "/works/Bee/17.webp",
                  alt: "Poster image",
                }}
                image={{
                  src: "/works/Bee/18.avif",
                  alt: "Bee 18",
                }}
              />
              <Frame01 src="/works/Bee/19.avif" alt="Bee 19" />
              <Frame01 src="/works/Bee/20.avif" alt="Bee 20" />
              <Frame01 src="/works/Bee/21.avif" alt="Bee 21" />
              <TeamCredits
                rows={[
                  {
                    role: "Global direction",
                    names: "Valentin Salmon, Emmanuel Julliot",
                  },
                  { role: "Project management", names: "Emmanuel Julliot" },
                  {
                    role: "Strategy",
                    names: "Emmanuel Julliot, Priscillia Vebret, Romance",
                  },
                  {
                    role: "Creative direction",
                    names: "Valentin Salmon, Emmanuel Julliot",
                  },
                  {
                    role: "3D Design",
                    names: "Rémy Godet, Emmanuel Julliot, Julien Brisson",
                  },
                  { role: "Motion Design", names: "Rémy Godet, Kévin Robin" },
                  { role: "Interactive Design", names: "Valentin Salmon" },
                  {
                    role: "UX/UI",
                    names:
                      "Gael Sauzeau, Emmanuel Julliot, David Amsellem, Francois-Xavier Manceau, Vincenzo Tilleul",
                  },
                  { role: "Copywriting", names: "Julie Barthélemy" },
                  {
                    role: "Integration",
                    names: "Andrea Tuysuzian, Alexandre Tuysuzian",
                  },
                  { role: "Photography", names: "Sébastien Marchand" },
                  { role: "Photography assistant", names: "Pénélope Torres" },
                  { role: "Lighting", names: "Sébastien Marchand" },
                  { role: "Models", names: "Celine Hillion" },
                  {
                    role: "Clients",
                    names: "Maria de Lourdes Zollo, Ethan Sutin",
                  },
                ]}
                projectDescription={projectDescription}
                faq={<Faq key="bee-faq" items={faqItems} />}
              />
            </div>
          }
        />
        <NextCase
          projectName="Fortuneo"
          href="/works/fortuneo"
          media={{
            type: "video",
            videoSrc: "https://media.anagram.club/fortuneo/release/1.mp4",
            posterSrc: "/works/Fortuneo/release/2.webp",
            posterAlt: "Fortuneo project case study cover",
          }}
        />
      </div>
    </main>
  );
}
