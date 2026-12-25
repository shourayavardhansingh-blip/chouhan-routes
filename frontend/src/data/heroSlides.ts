/**
 * Hero Background Slideshow Configuration
 *
 * IMAGE GUIDELINES FOR EDITORS:
 * - Dimensions: Landscape orientation, approximately 1920x1080 pixels (16:9 aspect ratio).
 * - Format: JPG or modern WebP format for fast delivery.
 * - File Size: Target under 300 KB per image for optimal page speed and Core Web Vitals.
 * - Storage: Place image files in /public/hero/ matching the src paths below.
 * - Accessibility: Provide a concise, descriptive alt text for each photograph.
 *
 * NOTE: The slideshow dynamically supports any array length from 1 to 15 slides without code changes.
 * If slides are empty or an image fails to load, the hero automatically falls back to the static royal architectural artwork.
 */

export interface HeroSlide {
  src: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/hero/hero-01.jpg",
    alt: "Amber Fort palace ramparts illuminated at twilight in Jaipur",
  },
  {
    src: "/hero/hero-02.jpg",
    alt: "Lake Pichola marble palaces reflecting morning light in Udaipur",
  },
  {
    src: "/hero/hero-03.jpg",
    alt: "Taj Mahal ivory dome framed by Mughal sandstone arches at sunrise in Agra",
  },
  {
    src: "/hero/hero-04.jpg",
    alt: "Mehrangarh Fort towering above the cobalt blue city of Jodhpur",
  },
  {
    src: "/hero/hero-05.jpg",
    alt: "Golden sand dunes and royal desert encampment under starlight in the Thar Desert",
  },
  {
    src: "/hero/hero-06.jpg",
    alt: "Intricate jali latticework and royal balconies at Hawa Mahal in the Pink City",
  },
  {
    src: "/hero/hero-07.jpg",
    alt: "Royal Bengal Tiger resting near historic ruins in Ranthambore sanctuary",
  },
  {
    src: "/hero/hero-08.jpg",
    alt: "Ornate Shekhawati frescoed haveli courtyard in Mandawa",
  },
  {
    src: "/hero/hero-09.jpg",
    alt: "Bespoke royal dinner illuminated by oil lanterns at a heritage desert palace",
  },
  {
    src: "/hero/hero-10.jpg",
    alt: "Serene sacred ghats and lotus waters at sunset in Pushkar",
  },
];
