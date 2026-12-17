import type { Metadata } from "next";
import AgencyPageTemplate from "@/components/agency-page/AgencyPageTemplate";

// This page targets no search query. "Brand strategy", "brand positioning",
// "brand architecture" and "pitch deck" belong to /page/* pages, so they stay
// out of the title, description, H1 and H2s.
const TITLE = "Strategy at Anagram: Find the Idea, Then Draw the Brand";
const DESCRIPTION =
  "At Anagram, strategy ends in an idea a designer can draw. See the six parts of the offer and how Founders Future went from a financial image to a carabiner.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/strategy" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/services/strategy",
    images: ["/opengraph.webp"],
  },
  robots: { index: true, follow: true },
};

export default function ServicesStrategyPage() {
  return (
    <AgencyPageTemplate
      idPrefix="services-strategy"
      title="Strategy: One Idea, Clear Enough to Draw"
      description="Anagram is a branding and product design studio in Paris. Every branding project we take on starts with strategy. That work ends in one idea, concrete enough for a designer to draw."
      vision={{
        eyebrow: "Approach",
        heading: "An Idea You Can Draw",
        intro:
          "A strategy is useful when people can act on it. For a brand, that means an idea you can repeat, draw and build on. The strategy becomes the symbol.",
        blocks: [
          {
            id: "repeat",
            title: "You Can Repeat It",
            description:
              "Wastetide's positioning fits in one line: waste is a hidden financial asset. It speaks to procurement leads and CFOs, who think in terms of material recovery and return on asset. The tone follows from there: industrial, performance-driven, and financial in register.",
          },
          {
            id: "draw",
            title: "You Can Draw It",
            description:
              "Everyday is a mobile game studio exploring how AI can reshape play. Its strategy is built around the idea of daily presence. That idea already has a shape: the sun, which became the central symbol for rhythm, renewal and positive energy.",
          },
          {
            id: "build",
            title: "You Can Build On It",
            description:
              "A symbol earns its place when the rest of the brand can use it. For Founders Future, the carabiner is derived from the letter F, and that same letter is a structural principle across all compositions. Symbol, typography and storytelling stay connected, because they share one starting point.",
          },
        ],
      }}
      whyAnagram={{
        eyebrow: "Case Study",
        heading: "Founders Future: From a Financial Image to a Carabiner",
        intro:
          "Founders Future is an investment platform built by entrepreneurs. It supports tech companies across Europe and the United States with both capital and operational expertise.",
        blocks: [
          {
            id: "starting-point",
            title: "The Starting Point",
            description:
              "As the firm grew, it needed to evolve beyond a financial image toward something more strategic, human, and forward-looking. It also had to clarify its positioning in a competitive global investment landscape and strengthen its credibility with founders. The visual and narrative system had to support international growth.",
          },
          {
            id: "idea",
            title: "The Idea",
            description:
              "The strategy is built around the carabiner, the tool that enables climbers to progress safely and reach higher summits. Founders Future plays the same role for the companies it supports. It is a secure connection point throughout their growth journey, and a symbol of support, reliability, and momentum.",
          },
          {
            id: "drawing",
            title: "The Drawing",
            description:
              "The carabiner is derived from the letter F. We reimagined it as a living graphic element, which brings movement, fluidity and momentum into the identity. The letter then works as a compositional principle across all brand materials.",
          },
          {
            id: "brand-around-it",
            title: "The Brand Around It",
            description:
              "The photography balances sophistication with authority, and each image is designed to convey trust and credibility. The full scope covered strategy, identity, design system, motion, illustration, website, photography, and development. The result is an identity that communicates trust, structure, and momentum. The strategy is credited to Emmanuel Julliot, co-founder of Anagram.",
          },
        ],
      }}
      services={{
        eyebrow: "Offer",
        heading: "What the Offer Covers",
        subtitle:
          "Six areas of work, from understanding the market to finding the words the brand will use.",
        items: [
          // The Brand Pitch description is awaiting a co-founder's confirmation:
          // the site publishes no definition of it.
          {
            id: "brand-architecture",
            name: "Brand Architecture",
            tag: "Structure",
            description:
              "The structure of the brand: how sub-brands, product lines, and audience segments relate to each other and to the parent brand. The whole system stays legible as it grows.",
          },
          {
            id: "brand-positioning",
            name: "Brand Positioning",
            tag: "Position",
            description:
              "The market position the brand should own. We identify its target audiences, its competitive opportunities, and why it wins against alternatives. Deliverables include positioning statements, competitive mapping, and value propositions.",
          },
          {
            id: "market-consumer-analysis",
            name: "Market & Consumer Analysis",
            tag: "Insight",
            description:
              "We analyze audience expectations, market dynamics, and competitor positioning. The audit covers the visual codes, the messaging and the claims already in use. The goal is to define how the brand should evolve within its category.",
          },
          {
            id: "brand-narrative",
            name: "Brand Narrative",
            tag: "Story",
            description:
              "How the brand sounds and the story it tells: a verbal identity as distinctive and consistent as the visual one. Words and design both need to tell the same story.",
          },
          {
            id: "brand-pitch",
            name: "Brand Pitch",
            tag: "Pitch",
            description:
              "The short version of that story, written to be said out loud to a client, a candidate or an investor.",
          },
          {
            id: "tone-of-voice",
            name: "Tone of Voice",
            tag: "Voice",
            description:
              "The core message, the proof points, the variants for each audience, and the voice guidelines. They give a copywriter or a marketing team what they need to stay consistent across every channel.",
          },
        ],
      }}
      results={{
        eyebrow: "In Action",
        heading: "Three Ideas, Drawn",
        intro:
          "Each of these strategies came down to one idea. This is the form it took.",
        stats: [],
        cases: [
          {
            id: "founders-future",
            image: {
              src: "/works/FoundersFuture/release/1.webp",
              alt: "Founders Future logo framed by a metal carabiner held by blue ropes",
            },
            title: "Founders Future",
            industry: "Investment platform",
            description:
              "A carabiner derived from the letter F, for a firm that connects ambition and achievement.",
            metrics: ["Secure connection", "The carabiner"],
            href: "/works/founders-future",
          },
          {
            id: "wastetide",
            image: {
              src: "/works/Wastetide/1.webp",
              alt: "Wastetide posters on an outdoor wall",
            },
            title: "Wastetide",
            industry: "Industrial waste intelligence",
            description:
              "A torn paper pattern, pulled from shredded industrial waste, for a company that uncovers value beneath the surface.",
            metrics: ["Hidden value", "Torn paper"],
            href: "/works/wastetide",
          },
          {
            id: "everyday",
            image: {
              src: "/works/Everyday/release/1.webp",
              alt: "Everyday logo with its sun symbol on a yellow background",
            },
            title: "Everyday",
            industry: "AI mobile game studio",
            description:
              "A sun with a radial composition, for games people come back to every day.",
            metrics: ["Daily presence", "The sun"],
            href: "/works/everyday",
          },
        ],
      }}
      // `sectors` is the template's only list of links, used here for the
      // related service and sector pages.
      sectors={{
        eyebrow: "Go Further",
        heading: "Related Services",
        items: [
          {
            id: "brand-strategy-consulting",
            name: "Brand Strategy Consulting",
            description:
              "Our dedicated page on strategy engagements: positioning, messaging and brand platform.",
            href: "/page/brand-strategy-consulting",
          },
          {
            id: "brand-positioning",
            name: "Brand Positioning",
            description: "What the brand is for, who it's for, and why it wins.",
            href: "/page/brand-positioning-agency",
          },
          {
            id: "startup-branding",
            name: "Startup Branding",
            description:
              "For startups at every stage, from pre-launch companies to post-Series B organizations.",
            href: "/page/startup-branding-agency",
          },
          {
            id: "fintech-branding",
            name: "Fintech Branding",
            description:
              "For early-stage fintech startups building their first brand and for established financial institutions.",
            href: "/page/fintech-branding-agency",
          },
        ],
      }}
      faqCta={{
        faqTitle: "Questions About the Strategy Offer",
        ctaHeading: "Find the Idea First",
        ctaDescription:
          "Tell us where your brand stands today and how you want people to see it. The conversation starts there.",
        ctaButtons: [
          {
            label: "Book a call with Anagram",
            href: "https://cal.com/anagram/hello",
          },
          { label: "See our work", href: "/works" },
        ],
        faqItems: [
          {
            question: "Can we work with you on strategy only?",
            answer:
              "Yes. Strategy can operate as an independent engagement. Many clients continue into identity design and execution once the strategic platform has been validated.",
          },
          {
            question: "What happens after the strategy?",
            answer:
              "The identity is drawn from the idea. For Founders Future, the work continued with the identity, design system, motion, illustration, website, photography, and development.",
          },
          {
            question: "How is a strategy project priced?",
            answer:
              "Every project is scoped and priced individually based on your needs and ambition.",
          },
          {
            question: "Which sectors do you work with?",
            answer:
              "We primarily work across technology, SaaS, fintech, consumer, and B2B sectors. We also collaborate with any ambitious company looking to build a differentiated brand.",
          },
          {
            question: "Do you work with companies outside France?",
            answer:
              "Yes. Anagram is a Paris-based studio working with international clients, remote-first by default.",
          },
        ],
      }}
    />
  );
}
