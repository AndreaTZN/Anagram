import type { Metadata } from "next";
import { Fragment } from "react";
import CaseNavSetter from "@/components/CaseNavSetter";
import CaseStudyJsonLd from "@/components/CaseStudyJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import CaseTabContent from "@/components/CaseTabContent";
import Frame01 from "@/components/cases-frame/Frame01";
import Video169 from "@/components/cases-frame/Video169";
import TeamCredits from "@/components/cases-frame/TeamCredits";
import NextCase from "@/components/cases-frame/NextCase";
import type { CaseNavData } from "@/contexts/CaseNavContext";
import Faq from "@/components/cases-frame/Faq";

const R2_VIZZIA = "https://media.anagram.club/vizzia";

export const metadata: Metadata = {
  title: "Vizzia branding | Brand identity for deeptech B2B | anagram",
  description:
    "anagram created the brand identity and website for Vizzia, a deeptech startup building legally robust mobile systems for ground-level action",
  alternates: { canonical: "/works/vizzia" },
  openGraph: { images: ["/opengraph.webp"] },
  robots: { index: true, follow: true },
};

const navData: CaseNavData = {
  title: "Vizzia",
  description:
    "Vizzia designs legally robust mobile systems that make action visible and accountable on the ground, where operations actually happen. We partnered with Vizzia to build a brand identity and website capable of expressing that credibility: turning a technically demanding value proposition into an immediate signal of trust for institutional buyers.",
  liveUrl: "https://www.vizzia.com/",
  release: {
    sections: [
      {
        id: "objectives",
        label: "Objectives",
        description:
          "The challenge was to position Vizzia beyond traditional security narratives, creating a brand that resonates with a broad range of municipalities and builds trust across diverse communities, all while remaining legally robust and easy to deploy.",
      },
      {
        id: "strategy",
        label: "Strategy",
        description:
          "The strategy centers on visibility without surveillance: mobile, repositionable devices paired with ready-to-use legal procedures, designed to make municipal action visible to residents on the ground, where it actually matters, rather than relying on heavy, fixed infrastructure.",
      },
    ],
  },
};

const projectDescription = (
  <Fragment key="vizzia-project-description">
    <p>
      Vizzia designs mobile systems that are legally robust and instantly
      effective, built to make action visible where it truly matters: on the
      ground, among people. A technically demanding value proposition that
      needed a brand capable of communicating clarity, reliability, and
      operational credibility.
    </p>
    <p className="mt-4">
      anagram created the logo, brand identity, and website for Vizzia. The
      challenge was to translate the robustness and ground-level efficiency of
      the solution into a visual identity that builds immediate trust with
      institutional and private decision-makers.
    </p>
    <p className="mt-4">
      For a deeptech startup, the logo and brand are the first signals of
      seriousness sent to prospects before any product demo. Every creative
      decision on this project was guided by that principle: credibility first.
    </p>
  </Fragment>
);

const faqItems = [
  {
    question: "What did anagram create for Vizzia?",
    answer:
      "Logo, full brand identity, and website, designed to communicate robustness and operational credibility to institutional and private B2B buyers.",
  },
  {
    question: "What was the creative challenge on this project?",
    answer:
      "Translating a technically complex, ground-level solution into a visual identity that reads as trustworthy and professional at first glance, before the product is even explained.",
  },
  {
    question: "Why does a deeptech B2B startup need a strong brand identity?",
    answer:
      "In complex B2B sales cycles, the brand signals seriousness before any conversation happens. A credible identity accelerates trust and reduces friction with institutional decision-makers.",
  },
];

export default function VizziaPage() {
  return (
    <main className="relative flex-1 pt-4 pr-4 pl-2 pb-4 max-[766px]:px-4 max-[766px]:pt-4">
      <CaseStudyJsonLd
        slug="vizzia"
        data={navData}
        image="/works/Vizzia/1.avif"
      />
      <FaqJsonLd path="/works/vizzia" items={faqItems} />
      <CaseNavSetter data={navData} />
      <h1 id="case-vizzia-seo-title" className="sr-only">
        Vizzia branding: brand identity for a deeptech startup making action
        visible where it matters
      </h1>
      <div id="case-page" className="flex flex-col gap-10">
        <CaseTabContent
          release={
            <div className="flex flex-col gap-4">
              <Video169
                src="/works/Vizzia/1.avif"
                alt="Vizzia video 1"
                videoSrc={`${R2_VIZZIA}/release/1.mp4`}
                priority
              />
              <Frame01 src="/works/Vizzia/2.avif" alt="Vizzia 2 " />
              <Video169
                src="/works/Vizzia/3.avif"
                alt="Vizzia video 3"
                videoSrc={`${R2_VIZZIA}/release/2.mp4`}
              />
              <Video169
                src="/works/Vizzia/4.avif"
                alt="Vizzia video 4"
                videoSrc={`${R2_VIZZIA}/release/3.mp4`}
              />

              <Frame01 src="/works/Vizzia/5.avif" alt="Vizzia 5" />
              <Frame01 src="/works/Vizzia/6.avif" alt="Vizzia 6" />
              <Video169
                src="/works/Vizzia/7.avif"
                alt="Vizzia video 7"
                videoSrc={`${R2_VIZZIA}/release/4.mp4`}
              />
              <Frame01 src="/works/Vizzia/8.avif" alt="Vizzia 8" />
              <Frame01 src="/works/Vizzia/9.avif" alt="Vizzia 9" />
              <Video169
                src="/works/Vizzia/10.avif"
                alt="Vizzia video 10"
                videoSrc={`${R2_VIZZIA}/release/5.mp4`}
              />
              <Frame01 src="/works/Vizzia/11.jpg" alt="Vizzia 11" />
              <Frame01 src="/works/Vizzia/12.avif" alt="Vizzia 12" />
              <Video169
                src="/works/Vizzia/13.avif"
                alt="Vizzia video 13"
                videoSrc={`${R2_VIZZIA}/release/6.mp4`}
              />
              <Frame01 src="/works/Vizzia/14.avif" alt="Vizzia 14" />
              <Frame01 src="/works/Vizzia/15.avif" alt="Vizzia 15" />
              <Frame01 src="/works/Vizzia/16.jpg" alt="Vizzia 16" />
              <Frame01 src="/works/Vizzia/17.jpg" alt="Vizzia 17" />
              <Frame01 src="/works/Vizzia/18.jpg" alt="Vizzia 18" />
              <TeamCredits
                rows={[
                  { role: "Global direction", names: "Emmanuel Julliot" },
                  { role: "Project management", names: "Emmanuel Julliot" },
                  { role: "Strategy", names: "Lou Bontemps, Diana Ipate" },
                  {
                    role: "Creative direction",
                    names: "Rémy Godet, Emmanuel Julliot",
                  },
                  { role: "3D Design", names: "Rémy Godet" },
                  { role: "Motion Design", names: "Rémy Godet, Kévin Robin" },
                  { role: "Interactive Design", names: "Emmanuel Julliot" },
                  { role: "UX/UI", names: "Emmanuel Julliot" },
                  { role: "Illustration", names: "Lou Bontemps" },
                  { role: "Copywriting", names: "Diana Ipate" },
                  {
                    role: "Integration",
                    names: "Andrea Tuysuzian, Alexandre Tuysuzian",
                  },
                  {
                    role: "Clients",
                    names:
                      "Katrin de Proyart, Léa Hennequart, Chloë Barre, Alexandre Leboucher, Benoît Renard",
                  },
                ]}
                projectDescription={projectDescription}
                faq={<Faq key="vizzia-faq" items={faqItems} />}
              />
            </div>
          }
        />
        <NextCase
          projectName="Founders Future"
          href="/works/founders-future"
          media={{
            type: "video",
            videoSrc: "https://media.anagram.club/founders-future/release/1.mp4",
            posterSrc: "/works/FoundersFuture/release/2.webp",
            posterAlt: "Founders Future project case study cover",
          }}
        />
      </div>
    </main>
  );
}
