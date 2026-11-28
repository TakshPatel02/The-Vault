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
  { src: "/images/image-1.jpg", alt: "The Vault archive frame 01", label: "QUIET HORIZON" },
  { src: "/images/image-2.jpg", alt: "The Vault archive frame 02", label: "COASTAL DRIFT" },
  { src: "/images/image-3.jpg", alt: "The Vault archive frame 03", label: "EMPTY ROAD" },
  { src: "/images/image-4.jpg", alt: "The Vault archive frame 04", label: "STILL WATER" },
  { src: "/images/image-5.jpg", alt: "The Vault archive frame 05", label: "GOLDEN HOUR" },
  { src: "/images/image-6.jpg", alt: "The Vault archive frame 06", label: "OPEN SKY" },
  { src: "/images/image-7.jpg", alt: "The Vault archive frame 07", label: "SUNSET TARMAC" },
  { src: "/images/image-8.jpg", alt: "The Vault archive frame 08", label: "OLD MACHINE" },
];

export const statementChips = {
  skies: {
    src: "/images/image-31.jpg",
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
  "/images/image-31.jpg",
  "/images/image-8.jpg",
  "/images/image-24.jpg",
  "/images/image-1.jpg",
  "/images/image-4.jpg",
  "/images/image-10.jpg",
  "/images/image-22.jpg",
  "/images/image-29.jpg",
];
