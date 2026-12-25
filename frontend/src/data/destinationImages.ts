/**
 * Centralized destination image & alt-text mapping.
 * Every image resides in /public/images/destinations/<slug>.jpg
 * Attribution & licences are preserved in /public/images/destinations/photo-credits.txt
 * and displayed on /photo-credits.
 */
export interface DestinationImageAsset {
  src: string;
  alt: string;
}

export const DESTINATION_IMAGES: Record<string, DestinationImageAsset> = {
  delhi: {
    src: "/images/destinations/delhi.jpg",
    alt: "Historic landmark in Delhi, India",
  },
  agra: {
    src: "/images/destinations/agra.jpg",
    alt: "The Taj Mahal in Agra, Uttar Pradesh, India",
  },
  jaipur: {
    src: "/images/destinations/jaipur.jpg",
    alt: "Hawa Mahal in Jaipur, Rajasthan",
  },
  amer: {
    src: "/images/destinations/amer.jpg",
    alt: "Amer (Amber) Fort near Jaipur, Rajasthan",
  },
  samode: {
    src: "/images/destinations/samode.jpg",
    alt: "Samode Palace nestled in the Aravalli hills of Rajasthan",
  },
  mandawa: {
    src: "/images/destinations/mandawa.jpg",
    alt: "Frescoed heritage havelis in Mandawa, Shekhawati, Rajasthan",
  },
  nawalgarh: {
    src: "/images/destinations/nawalgarh.jpg",
    alt: "Painted historic havelis in Nawalgarh, Shekhawati, Rajasthan",
  },
  alwar: {
    src: "/images/destinations/alwar.jpg",
    alt: "Bala Qila fort overlooking Alwar and Sariska hills, Rajasthan",
  },
  udaipur: {
    src: "/images/destinations/udaipur.jpg",
    alt: "Lake Pichola and palaces in Udaipur, Rajasthan",
  },
  kumbhalgarh: {
    src: "/images/destinations/kumbhalgarh.jpg",
    alt: "The ramparts and fortress walls of Kumbhalgarh Fort, Rajasthan",
  },
  ranakpur: {
    src: "/images/destinations/ranakpur.jpg",
    alt: "Carved marble architecture of Ranakpur Jain Temple, Rajasthan",
  },
  chittorgarh: {
    src: "/images/destinations/chittorgarh.jpg",
    alt: "Chittorgarh Fort overlooking the Mewar plains, Rajasthan",
  },
  bundi: {
    src: "/images/destinations/bundi.jpg",
    alt: "Garh Palace rising above the historic town of Bundi, Rajasthan",
  },
  jodhpur: {
    src: "/images/destinations/jodhpur.jpg",
    alt: "Mehrangarh Fort overlooking Jodhpur, Rajasthan",
  },
  jaisalmer: {
    src: "/images/destinations/jaisalmer.jpg",
    alt: "Golden sandstone citadel of Jaisalmer Fort in Rajasthan",
  },
  bikaner: {
    src: "/images/destinations/bikaner.jpg",
    alt: "Junagarh Fort in Bikaner, Rajasthan",
  },
  ranthambore: {
    src: "/images/destinations/ranthambore.jpg",
    alt: "Wildlife and landscape of Ranthambore National Park, Rajasthan",
  },
  jawai: {
    src: "/images/destinations/jawai.jpg",
    alt: "Granite hill landscape of Jawai and Bera, Rajasthan",
  },
  bharatpur: {
    src: "/images/destinations/bharatpur.jpg",
    alt: "Wetland birds at Keoladeo National Park, Bharatpur, Rajasthan",
  },
  "mount-abu": {
    src: "/images/destinations/mount-abu.jpg",
    alt: "Nakki Lake surrounded by the Aravalli hills in Mount Abu, Rajasthan",
  },
  pushkar: {
    src: "/images/destinations/pushkar.jpg",
    alt: "Sacred Pushkar Lake and ghats near Ajmer, Rajasthan",
  },
  sambhar: {
    src: "/images/destinations/sambhar.jpg",
    alt: "Expansive salt flats of Sambhar Salt Lake, Rajasthan",
  },
};

export function getDestinationImage(
  slug: string,
  fallbackSrc?: string,
  fallbackAlt?: string
): DestinationImageAsset {
  return (
    DESTINATION_IMAGES[slug] || {
      src: fallbackSrc || `/images/destinations/${slug}.jpg`,
      alt: fallbackAlt || slug,
    }
  );
}
