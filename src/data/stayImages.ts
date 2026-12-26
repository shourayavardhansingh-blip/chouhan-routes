/**
 * Centralized luxury stay image & alt-text mapping.
 * Only verified, commercially reusable Wikimedia Commons property photographs
 * are mapped here. Credits & licences are stored in
 * /public/images/stays/photo-credits.txt and displayed on /photo-credits.
 */
export interface StayImageAsset {
  src: string;
  alt: string;
}

export const STAY_IMAGES: Record<string, StayImageAsset> = {
  "rambagh-palace-jaipur": {
    src: "/images/stays/rambagh-palace-jaipur.jpg",
    alt: "Rambagh Palace heritage hotel in Jaipur, Rajasthan",
  },
  "taj-lake-palace-udaipur": {
    src: "/images/stays/taj-lake-palace-udaipur.jpg",
    alt: "Taj Lake Palace rising above Lake Pichola in Udaipur, Rajasthan",
  },
  "umaid-bhawan-palace-jodhpur": {
    src: "/images/stays/umaid-bhawan-palace-jodhpur.jpg",
    alt: "Umaid Bhawan Palace sandstone facade in Jodhpur, Rajasthan",
  },
  "samode-haveli-jaipur": {
    src: "/images/stays/samode-haveli-jaipur.jpg",
    alt: "Samode Haveli heritage residence in Jaipur, Rajasthan",
  },
  "oberoi-amarvilas-agra": {
    src: "/images/stays/oberoi-amarvilas-agra.webp",
    alt: "The Oberoi Amarvilas hotel with the Taj Mahal in the background, Agra",
  },
  "sujan-sher-bagh-ranthambore": {
    src: "/images/stays/sujan-sher-bagh-ranthambore.jpg",
    alt: "SUJÁN Sher Bagh luxury tented camp and pool at dusk, Ranthambore",
  },
  "sujan-jawai-leopard-camp": {
    src: "/images/stays/sujan-jawai-leopard-camp.jpg",
    alt: "SUJÁN Jawai tented camp overlooking the wilderness landscape, Jawai & Bera",
  },
  "amanbagh-alwar": {
    src: "/images/stays/amanbagh-alwar.jpg",
    alt: "Amanbagh rose sandstone palace pavilion and reflecting pool, Alwar & Sariska",
  },
  "six-senses-fort-barwara": {
    src: "/images/stays/six-senses-fort-barwara.jpg",
    alt: "Six Senses Fort Barwara illuminated courtyard and pool at night, Sawai Madhopur",
  },
  "shahpura-bagh-rural-estate": {
    src: "/images/stays/shahpura-bagh-rural-estate.avif",
    alt: "Shahpura Bagh rural heritage estate, Shahpura",
  },
};

export function getStayImage(slug: string): StayImageAsset | undefined {
  return STAY_IMAGES[slug];
}
