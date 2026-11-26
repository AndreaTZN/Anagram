import type { ReactNode } from "react";
import BrandbookPage from "./BrandbookPage";

// The text is drawn as outlines in the SVGs: the alt carries it for screen readers and search.
const PAGES = [
  { page: 10, alt: "Concept" },
  {
    page: 11,
    alt: "We want a bank: human, transparent, high-performing, competitive, expert, regulated, premium, free. That’s a great bank.",
  },
  { page: 12, alt: "Let’s build a playground" },
  { page: 13, alt: "And a ball to play with" },
  { page: 14, alt: "1-0. And the scores that come with it" },
  { page: 15, alt: "All of it within a premium and welcoming universe" },
  {
    page: 16,
    alt: "In our concept, the “O” becomes a ball. It turns into a signature element at the heart of our visual compositions.",
  },
  { page: 17, alt: "Ready? 0, 1, 2, 3. Let’s play. Together, preferably." },
  {
    page: 18,
    alt: "In our concept, the “O” becomes a ball. More than a number, it becomes a signature element: it embodies Fortuneo’s promise (free banking) and structures our compositions. Mobile, dynamic and instantly recognizable, it brings rhythm, energy and coherence across the entire visual territory. At Fortuneo, there are numbers we love: 0 €, that’s the price of our Gold card.",
  },
  {
    page: 19,
    alt: "The choice of the circle is intentional: it is a universal shape associated with balance, harmony and perfection. Unlike the square, which is more rigid and static, the circle symbolizes fluidity, energy and creativity. It represents both infinity and the full stop. Above all, it naturally lends itself to movement — it rolls, like a ball. This movement becomes the visual language of Fortuneo: simple, positive and premium. Fortuneo ranked as the most affordable bank.",
  },
];

export const fortuneoBrandbookSlides: ReactNode[] = PAGES.map(({ page, alt }) => (
  <BrandbookPage key={page} page={page} alt={alt} />
));
