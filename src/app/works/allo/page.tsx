import type { Metadata } from "next";
import { Fragment } from "react";
import CaseNavSetter from "@/components/CaseNavSetter";
import CaseStudyJsonLd from "@/components/CaseStudyJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import CaseTabContent from "@/components/CaseTabContent";
import Frame01 from "@/components/cases-frame/Frame01";
import type { CaseNavData } from "@/contexts/CaseNavContext";
import NextCase from "@/components/cases-frame/NextCase";
import TeamCredits from "@/components/cases-frame/TeamCredits";
import Faq from "@/components/cases-frame/Faq";

export const metadata: Metadata = {
  title: "Allo branding | Brand identity for AI phone system | anagram",
  description:
    "anagram created the brand identity and website for Allo, the AI phone system for small teams that frees entrepreneurs from their inbound calls.",
  alternates: { canonical: "/works/allo" },
  openGraph: { images: ["/opengraph.webp"] },
  robots: { index: true, follow: true },
};

const navData: CaseNavData = {
  title: "Allo",
  description:
    "Allo is the AI phone system built for small teams, handling inbound calls and qualification so entrepreneurs can focus on their business instead of their phone. We partnered with Allo to create a brand identity and website capable of expressing that simplicity: an instantly trustworthy identity for small businesses with no bandwidth for complexity.",
  liveUrl: "https://www.withallo.com/",
  release: {
    sections: [
      {
        id: "objectives",
        label: "Objectives",
        description:
          "The challenge was to position a traditionally overlooked layer of business, the phone call, as a core driver of performance, giving small teams an AI phone system that feels as simple to set up as it is powerful to use.",
      },
      {
        id: "strategy",
        label: "Strategy",
        description:
          "We shaped a clear, product-driven identity built around immediacy, reliability, and automation, reframing every phone call as a source of structured, actionable business data rather than a conversation that disappears the moment it ends.",
      },
    ],
  },
};

const projectDescription = (
  <Fragment key="allo-project-description">
    <p>
      Allo is the AI phone system built for small teams. It handles inbound
      calls, automates qualification and responses, and lets entrepreneurs
      focus on their business instead of their phone.
    </p>
    <p className="mt-4">
      anagram created the logo, brand identity, and website for Allo with a
      clear objective: build a reassuring, instantly trustworthy identity for
      a target audience of small businesses and solo founders who have no
      bandwidth for complexity and need to trust a brand immediately.
    </p>
    <p className="mt-4">
      The result is an identity that directly reflects Allo&apos;s core
      promise: simplicity, efficiency, and time saved. Accessible and
      professional, making AI feel like a natural tool rather than an
      intimidating one.
    </p>
  </Fragment>
);

const faqItems = [
  {
    question: "What did anagram create for Allo?",
    answer: "Logo, full brand identity, and website.",
  },
  {
    question: "What was the creative challenge for the Allo brand?",
    answer:
      "Building a brand that makes AI telephony feel simple and trustworthy for small business owners who want results, not complexity, accessibility without sacrificing professionalism.",
  },
  {
    question: "How do you brand an AI product for non-technical users?",
    answer:
      "By centering the identity on the concrete benefit, saving time, staying focused, rather than the technology. For Allo, that meant a clear, direct, and reassuring brand voice and visual language.",
  },
];

export default function AlloCasePage() {
  return (
    <main className="relative flex-1 pt-4 pr-4 pl-2 pb-4 max-[766px]:px-4 max-[766px]:pt-4">
      <CaseStudyJsonLd slug="allo" data={navData} image="/works/Allo/1.webp" />
      <FaqJsonLd path="/works/allo" items={faqItems} />
      <CaseNavSetter data={navData} />
      <h1 id="case-allo-seo-title" className="sr-only">
        Allo branding: brand identity and website for the AI phone system that handles your calls for you
      </h1>
      <div id="case-page" className="flex flex-col gap-4">
        <CaseTabContent
          release={
            <div className="flex flex-col gap-4">
              <Frame01 src="/works/Allo/1.webp" alt="Allo 1" priority />
              <Frame01 src="/works/Allo/2.webp" alt="Allo 2" />
              <Frame01 src="/works/Allo/3.webp" alt="Allo 3" />
              <Frame01 src="/works/Allo/4.webp" alt="Allo 4" />
              <Frame01 src="/works/Allo/5.webp" alt="Allo 5" />
              <Frame01 src="/works/Allo/6.webp" alt="Allo 6" />
              <Frame01 src="/works/Allo/7.webp" alt="Allo 7" />
              <Frame01 src="/works/Allo/8.webp" alt="Allo 8" />
              <Frame01 src="/works/Allo/9.webp" alt="Allo 9" />
              <Frame01 src="/works/Allo/10.webp" alt="Allo 10" />
              <Frame01 src="/works/Allo/11.webp" alt="Allo 11" />
              <Frame01 src="/works/Allo/12.webp" alt="Allo 12" />
              <Frame01 src="/works/Allo/13.webp" alt="Allo 13" />
              <TeamCredits
                rows={[
                  { role: "Global direction", names: "Valentin Salmon" },
                  { role: "Project management", names: "Valentin Salmon" },
                  { role: "Strategy", names: "Valentin Salmon" },
                  {
                    role: "Creative direction",
                    names: "Valentin Salmon, François-Xavier Manceau",
                  },
                  { role: "3D Design", names: "François-Xavier Manceau" },
                  { role: "Motion Design", names: "François-Xavier Manceau" },
                  { role: "Interactive Design", names: "Valentin Salmon" },
                  { role: "UX/UI", names: "Valentin Salmon" },
                  {
                    role: "Integration",
                    names: "Andrea Tuysuzian, Alexandre Tuysuzian",
                  },
                  { role: "Client", names: "Jérémy Goillot" },
                ]}
                projectDescription={projectDescription}
                faq={<Faq key="allo-faq" items={faqItems} />}
              />
            </div>
          }
        />
        <NextCase
          projectName="Tilt"
          href="/works/tilt"
          media={{
            type: "video",
            videoSrc: "https://media.anagram.club/tilt/release/1.mp4",
            posterSrc: "/works/Tilt/1.avif",
            posterAlt: "Tilt",
          }}
        />
      </div>
    </main>
  );
}
