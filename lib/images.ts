/**
 * Centralized image configuration for The Vault landing page.
 */

export interface HeroImage {
  src: string;
  alt: string;
  label: string;
}

export interface StatementChipConfig {
  src: string;
  alt: string;
  afterWord: string;
  focusWords: string[];
}

export const heroImages: HeroImage[] = [
  { src: "/images/image-40.jpg", alt: "The Vault archive frame 40", label: "QUIET HORIZON" },
  { src: "/images/image-31.jpg", alt: "The Vault archive frame 31", label: "COASTAL DRIFT" },
  { src: "/images/image-25.jpg", alt: "The Vault archive frame 25", label: "EMPTY ROAD" },
  { src: "/images/image-4.jpg", alt: "The Vault archive frame 04", label: "STILL WATER" },
  { src: "/images/image-5.jpg", alt: "The Vault archive frame 05", label: "GOLDEN HOUR" },
  { src: "/images/image-6.jpg", alt: "The Vault archive frame 06", label: "OPEN SKY" },
  { src: "/images/image-41.jpg", alt: "The Vault archive frame 41", label: "SUNSET TARMAC" },
  { src: "/images/image-38.jpg", alt: "The Vault archive frame 38", label: "OLD MACHINE" },
  { src: "/images/image-26.jpg", alt: "A quiet hillside at sunset", label: "LAST LIGHT" },
];

export const statementChips = {
  skies: {
    src: "/images/image-2.jpg",
    alt: "Open sky",
    afterWord: "Quiet",
    focusWords: ["Quiet", "skies."],
  },
  machines: {
    src: "/images/image-8.jpg",
    alt: "Classic car",
    afterWord: "Old",
    focusWords: ["Old", "machines."],
  },
  building: {
    src: "/images/image-24.jpg",
    alt: "Design workspace",
    afterWord: "is",
    focusWords: ["is", "building", "something."],
  },
  roads: {
    src: "/images/image-3.jpg",
    alt: "Empty road",
    afterWord: "Empty",
    focusWords: ["Empty", "roads."],
  },
  planes: {
    src: "/images/image-7.jpg",
    alt: "Planes waiting for sunset",
    afterWord: "the",
    focusWords: ["Planes", "waiting", "for", "the", "sun", "to", "go", "down."],
  },
  light: {
    src: "/images/image-9.jpg",
    alt: "Light at dusk",
    afterWord: "like",
    focusWords: ["Light", "that", "looks", "like", "it's", "about", "to", "say", "something."],
  },
} satisfies Record<string, StatementChipConfig>;

export type StatementChipKey = keyof typeof statementChips;

export const footerImages: string[] = [
  "/images/image-39.jpg",
  "/images/image-21.jpg",
  "/images/image-29.jpg",
  "/images/image-17.jpg",
  "/images/image-18.jpg",
  "/images/image-15.jpg",
  "/images/image-11.jpg",
  "/images/image-20.jpg",
  "/images/image-13.jpg",
];
