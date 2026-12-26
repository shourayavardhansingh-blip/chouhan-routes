export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TravelGuideArticle {
  slug: string;
  keyTakeaways: string[];
  sections: GuideSection[];
}

export const TRAVEL_GUIDE_ARTICLES: Record<string, TravelGuideArticle> = {
  "health-hygiene-and-water-safety-guide": {
    slug: "health-hygiene-and-water-safety-guide",
    keyTakeaways: [
      "Drink only sealed bottled water—even when brushing your teeth.",
      "Choose freshly cooked, hot dishes over room-temperature buffets or raw salads outside top hotels.",
      "Carry basic rehydration salts, hand sanitizer, and personal prescriptions in your daypack.",
      "Consult a travel health clinic 4–6 weeks before departure for routine and destination-specific vaccines.",
    ],
    sections: [
      {
        heading: "Safe Drinking Water & Ice",
        paragraphs: [
          "The single most effective precaution when travelling in Northern India is paying strict attention to water. Tap water is not suitable for drinking for international visitors, even in major cities.",
          "Your Chouhan Travels vehicle is stocked daily with sealed bottled drinking water. In heritage hotels and partner restaurants, always check that bottle caps have an intact factory seal before pouring.",
        ],
        bullets: [
          "Use bottled water for brushing teeth and rinsing mouthguards.",
          "Keep your mouth closed in the shower.",
          "Accept ice only at established luxury hotels and trusted fine-dining venues that use filtered RO water.",
          "Carry a reusable insulated bottle to refill from large sealed bottles and reduce plastic waste.",
        ],
      },
      {
        heading: "Smart Dining Habits Across Delhi, Agra & Rajasthan",
        paragraphs: [
          "Indian cuisine is remarkably safe when prepared fresh and served piping hot. Most stomach upsets occur not from spices themselves, but from unwashed raw produce or lukewarm food.",
          "Your driver and local guides can recommend clean, reputable dining stops along highway routes between cities such as Agra, Jaipur, Jodhpur, and Udaipur.",
        ],
        bullets: [
          "Favour freshly grilled kebabs, hot curries, dal, rice, and naan or chapati straight from the tandoor.",
          "Peel fruits yourself (bananas, oranges, papayas) rather than eating pre-cut fruit salads at roadside stops.",
          "Save raw salads and chilled dairy desserts for major palace hotels with strict kitchen standards.",
          "Ease into rich spices over your first two days, especially if you are recovering from jet lag.",
        ],
      },
      {
        heading: "Medical Preparation & On-Trip Support",
        paragraphs: [
          "Before flying to India, schedule a brief travel medicine consultation in your home country. Depending on your itinerary and medical history, your doctor will review routine vaccinations alongside Hepatitis A, Typhoid, and tetanus boosters.",
          "Major cities—New Delhi, Jaipur, Jodhpur, and Udaipur—have modern private hospitals with English-speaking physicians. Should you feel unwell during your journey, our team is reachable by phone and WhatsApp to help coordinate pharmacy runs or local clinic visits.",
        ],
      },
    ],
  },
  "rajasthan-tipping-and-etiquette-guide": {
    slug: "rajasthan-tipping-and-etiquette-guide",
    keyTakeaways: [
      "Tipping is customary across India for good service, though never mandatory.",
      "Keep small INR notes (₹100, ₹200, ₹500) handy for bellboys, rickshaw riders, and shoe attendants.",
      "Remove shoes before entering Hindu, Jain, and Sikh temples, and cover shoulders and knees.",
      "Always ask permission before photographing local people, priests, or artisans.",
    ],
    sections: [
      {
        heading: "Practical Tipping Ranges (INR & USD Equivalent)",
        paragraphs: [
          "International travellers often ask how much to tip without over- or under-tipping. The ranges below reflect customary appreciation for private, well-executed service in Rajasthan.",
          "Tipping in Indian Rupees (INR) is preferred, as local staff and drivers cannot easily exchange foreign coins or small-denomination foreign notes.",
        ],
        bullets: [
          "Private Driver (multi-day circuit): ₹800 – ₹1,200 per day (~$10 – $15 USD), typically given at the end of the journey.",
          "Local Monument Guide (half or full day): ₹1,000 – ₹1,500 per day (~$12 – $18 USD) for 1–2 guests.",
          "Safari Naturalist / Jeep Driver (Ranthambore, Sariska, Jawai): ₹500 – ₹1,000 per game drive per vehicle.",
          "Hotel Bellboys / Porters: ₹100 – ₹200 per room/delivery.",
          "Palace Hotel Housekeeping: ₹200 – ₹300 per day left in the room.",
          "Restaurants: Check if a 10% service charge is already included; if not, 10% is appreciated.",
        ],
      },
      {
        heading: "Temple, Mosque & Heritage Etiquette",
        paragraphs: [
          "Sacred sites in Pushkar, Ranakpur, Ajmer, and Udaipur welcome respectful visitors of all backgrounds. Following simple local customs ensures a warm reception.",
        ],
        bullets: [
          "Footwear: Remove shoes at temple and dargah entrances (carry thick socks for hot marble courtyards in midday sun).",
          "Leather items: At Jain temples like Ranakpur and Dilwara, leather belts, bags, and camera straps are not permitted inside.",
          "Photography: Many inner sanctums prohibit photography entirely; look for signage or ask your guide before raising a camera.",
          "Right hand: Use your right hand when giving or receiving money, gifts, prasad (blessed offerings), or dining by hand.",
        ],
      },
      {
        heading: "Respectful Village & Artisan Visits",
        paragraphs: [
          "When visiting rural communities—such as Bishnoi villages near Jodhpur or Rabari settlements in Jawai—treat homes as private spaces rather than photo studios.",
          "Avoid handing out cash or sweets directly to village children, as it can encourage begging and disrupt school attendance. If you wish to support a local community, ask your guide about reputable local school or craft initiatives.",
        ],
      },
    ],
  },
  "india-evisa-guide-for-us-uk-travellers": {
    slug: "india-evisa-guide-for-us-uk-travellers",
    keyTakeaways: [
      "Use only the official Government of India portal (indianvisaonline.gov.in) to avoid third-party markups.",
      "Apply at least 2–3 weeks before departure, ensuring your passport has 6+ months validity and 2 blank pages.",
      "Have a digital passport-style portrait photo (JPEG) and passport bio-page scan (PDF) ready.",
      "Print a paper copy of your Electronic Travel Authorization (ETA) to show at airport check-in and immigration.",
    ],
    sections: [
      {
        heading: "Choosing the Right e-Tourist Visa",
        paragraphs: [
          "Passport holders from the US, UK, Canada, Australia, and most European nations are eligible for India's online e-Tourist Visa, eliminating the need to mail your physical passport to an embassy.",
        ],
        bullets: [
          "30-Day e-Tourist Visa: Valid for double entry within 30 days of arrival; ideal for a single 1–3 week trip.",
          "1-Year e-Tourist Visa: Multiple entries allowed (max 90 days per visit for most nationalities, 180 days for US/UK/Canada).",
          "5-Year e-Tourist Visa: Multiple entries for frequent visitors to India.",
        ],
      },
      {
        heading: "Documents & Technical Requirements",
        paragraphs: [
          "Preparing your digital files before starting the online form prevents session timeouts on the government portal.",
        ],
        bullets: [
          "Passport valid for at least 6 months from your date of arrival in India, with at least two blank pages.",
          "Recent square front-facing photograph against a plain white background (JPEG format, 10 KB – 1 MB).",
          "Clear scan of your passport's biographical photo page (PDF format, 10 KB – 300 KB).",
          "Your first hotel name and address in India (for example, The Oberoi, New Delhi) as your Indian reference.",
        ],
      },
      {
        heading: "Arrival at Delhi IGI Airport (Terminal 3)",
        paragraphs: [
          "Upon landing in Delhi, follow signs for 'e-Visa Immigration Counters' before baggage claim. Present your passport, printed ETA approval email, and completed arrival card if requested.",
          "Immigration officers will capture your photograph and fingerprints, stamp your passport, and return it to you. Once you collect your luggage and clear customs, your Chouhan Travels representative will meet you at the arrivals exit.",
        ],
      },
    ],
  },
  "best-time-to-visit-rajasthan-month-by-month": {
    slug: "best-time-to-visit-rajasthan-month-by-month",
    keyTakeaways: [
      "Peak season runs October to March, offering sunny days (20–28°C) and cool desert evenings.",
      "November hosts the Pushkar Camel Fair; February/March brings pleasant spring warmth and Holi.",
      "April to June is very hot (38–45°C), best suited only for early-morning wildlife tracking.",
      "July to September (Monsoon) turns Udaipur, Bundi, and the Aravalli hills lush green with lower hotel rates.",
    ],
    sections: [
      {
        heading: "Peak Winter Season: November to February",
        paragraphs: [
          "This is Rajasthan's finest weather window. Daytime highs hover comfortably between 20°C and 26°C (68–79°F), ideal for walking through Amber Fort, Mehrangarh, and Jaisalmer's sandstone lanes.",
          "Evenings and early-morning safari drives in Ranthambore or Jawai can drop to 5–10°C (41–50°F), so pack a warm jacket or cashmere wrap.",
        ],
        bullets: [
          "November: Pushkar Camel Fair and post-monsoon clarity.",
          "December – January: Festive peak; reserve palace hotels 6–9 months in advance.",
          "February: Clear blue skies, mild evenings, and vibrant desert festivals in Jaisalmer.",
        ],
      },
      {
        heading: "Shoulder & Spring: October and March",
        paragraphs: [
          "October and March offer warm, sunny days (28–33°C) with fewer crowds at major monuments. In March, the colourful festival of Holi takes place across northern India, best experienced in the safety of a heritage palace courtyard.",
        ],
      },
      {
        heading: "Summer (April – June) & Green Monsoon (July – September)",
        paragraphs: [
          "From April through June, desert temperatures soar above 40°C. While sightseeing in Jodhpur or Jaisalmer is exhausting midday, wildlife sighting odds in Ranthambore often peak in April and May as tigers gather near shrinking waterholes.",
          "From July to September, monsoon showers transform Mewar (Udaipur, Kumbhalgarh, Bundi) into emerald valleys with overflowing lakes and tranquil palaces—Note that Ranthambore's core zones close from July 1 to September 30.",
        ],
      },
    ],
  },
  "what-to-wear-living-palaces-temples-safaris": {
    slug: "what-to-wear-living-palaces-temples-safaris",
    keyTakeaways: [
      "Choose breathable natural fabrics—cotton, linen, and light wool—for comfort across shifting climates.",
      "Pack slip-on walking shoes for effortless removal at temples, mosques, and heritage stepwells.",
      "Bring neutral earth tones (khaki, olive, beige) plus a warm windproof layer for open-top safaris.",
      "Smart-casual resort elegance works well for palace dinners; formal black-tie is rarely required.",
    ],
    sections: [
      {
        heading: "Palace Hotels & Fine Dining",
        paragraphs: [
          "Historic residences such as Rambagh Palace, Taj Lake Palace, and Umaid Bhawan Palace have an atmosphere of understated elegance. While strict formal dress codes are uncommon, smart resort wear suits the setting.",
        ],
        bullets: [
          "Evenings: Linen trousers, collared shirts, maxi dresses, or light shawls over smart separates.",
          "Footwear: Comfortable loafers, flats, or block heels—historic palace courtyards have uneven sandstone paving.",
        ],
      },
      {
        heading: "Temples, Mosques & Old City Walks",
        paragraphs: [
          "Modesty is warmly appreciated throughout Rajasthan, especially in sacred towns like Pushkar, Ajmer, and Ranakpur.",
        ],
        bullets: [
          "Keep shoulders and knees covered (avoid tank tops or very short shorts).",
          "Carry a lightweight scarf or pashmina in your daypack—useful for sun protection, dust, or covering your head in mosques and gurdwaras.",
          "Wear shoes you can slip off easily, plus spare socks for warm marble temple floors.",
        ],
      },
      {
        heading: "Tiger & Leopard Safaris",
        paragraphs: [
          "Early morning game drives in open 4x4 vehicles start before dawn, when windchill can feel surprisingly cold in winter.",
        ],
        bullets: [
          "Layer up: thermal base or fleece, windproof jacket, beanie, and light gloves for December–February mornings.",
          "Stick to muted greens, browns, and khakis; avoid bright neon colours or strong perfumes.",
          "Bring sunglasses and a buff or scarf to shield against dust on forest tracks.",
        ],
      },
    ],
  },
  "monsoon-magic-mewar-lakes-secret-season": {
    slug: "monsoon-magic-mewar-lakes-secret-season",
    keyTakeaways: [
      "Udaipur, Kumbhalgarh, Ranakpur, and Bundi shine brightest between July and September.",
      "Expect refreshing afternoon showers rather than nonstop rain, leaving mornings crisp and dramatic.",
      "Lake Pichola and Fateh Sagar fill to capacity, restoring classic island views around Taj Lake Palace.",
      "Enjoy quieter monuments and attractive seasonal value at Rajasthan's top heritage hotels.",
    ],
    sections: [
      {
        heading: "Why Mewar Thrives in the Monsoon",
        paragraphs: [
          "While Western Rajasthan is arid desert, Southern Rajasthan—framed by the ancient Aravalli hills—comes alive during the monsoon. Dry riverbeds swell into waterfalls, hills turn deep emerald, and peacocks dance across palace lawns.",
          "For photographers and repeat visitors to India, the interplay of slate-grey storm clouds and glowing white marble over Lake Pichola is unforgettable.",
        ],
      },
      {
        heading: "Best Monsoon Destinations",
        paragraphs: [
          "Not every part of Rajasthan is ideal in August, so route selection matters.",
        ],
        bullets: [
          "Udaipur: Full lakes, boat rides on Lake Pichola, and misty views from Monsoon Palace (Sajjangarh).",
          "Kumbhalgarh & Ranakpur: Cool mountain breezes, lush forest trails, and dramatic clouds drifting across the Great Wall.",
          "Bundi & Deeg: Historic stepwells and 18th-century monsoon water palaces designed specifically for this season.",
        ],
      },
      {
        heading: "Practical Monsoon Notes",
        paragraphs: [
          "Pack a compact travel umbrella, waterproof walking sandals or quick-dry sneakers, and insect repellent for dusk by the lakes. Keep in mind that major tiger reserves like Ranthambore and Sariska close their core zones from July through September.",
        ],
      },
    ],
  },
  "ranthambore-tiger-safari-timing-and-zones": {
    slug: "ranthambore-tiger-safari-timing-and-zones",
    keyTakeaways: [
      "Ranthambore National Park is open October 1 to June 30; core zones close July to September.",
      "Safaris are allotted strictly by the Rajasthan Forest Department across Zones 1–10.",
      "Book safaris 90–120 days ahead, as passport details are required for permit issuance.",
      "Morning and late-afternoon drives offer the best light and wildlife activity; sightings are never guaranteed.",
    ],
    sections: [
      {
        heading: "How Safari Permits & Zones Work",
        paragraphs: [
          "Unlike private African game reserves, Ranthambore is a strictly regulated Indian government national park. Entry permits, vehicle types (6-seat open 4x4 Gypsy or 20-seat Canter), and specific zone assignments are controlled by the Forest Department.",
          "Zones 1–5 encompass the historic core lakes and ruins around Ranthambore Fort, while Zones 6–10 cover scenic outer ravines, riverbeds, and meadows. Tigers move freely across all zones, and memorable sightings occur in both core and buffer areas.",
        ],
      },
      {
        heading: "Best Seasons & Time of Day",
        paragraphs: [
          "Every season in Ranthambore offers a different atmosphere:",
        ],
        bullets: [
          "October – November: Lush post-monsoon greenery and pleasant daytime temperatures.",
          "December – February: Crisp winter mornings; animals often bask in open sunlight once the mist clears.",
          "March – June: Dry deciduous foliage drops, improving visibility around lakes and waterholes.",
          "Drive Timings: Morning safaris run roughly 6:30 AM – 10:00 AM; afternoon drives run roughly 2:30 PM – 6:00 PM (shifting slightly by sunrise/sunset each month).",
        ],
      },
      {
        heading: "Ethics & Photography Tips",
        paragraphs: [
          "Always remember that tigers are wild animals and sightings can never be guaranteed. Enjoy the broader ecosystem too—sloth bears, sambar deer, marsh crocodiles, langurs, and over 300 bird species thrive here.",
          "A 70–200mm or 100–400mm zoom lens paired with high shutter speeds handles both stationary portraits and moving jeeps well. Avoid flash photography and maintain quiet voices during trackings.",
        ],
      },
    ],
  },
  "collectors-guide-to-rajasthan-crafts-and-gems": {
    slug: "collectors-guide-to-rajasthan-crafts-and-gems",
    keyTakeaways: [
      "Jaipur is a historic global center for hand-cut coloured gemstones, Kundan Meena jewelry, and block-printed textiles.",
      "Look for natural vegetable-dye indigo and madder root prints in Bagru and Sanganer workshops.",
      "Purchase high-value carpets, antiques, or jewelry only from established houses providing itemized invoices and certificates.",
      "Indian law strictly prohibits exporting genuine antiques over 100 years old.",
    ],
    sections: [
      {
        heading: "Hand-Block Textiles: Bagru & Sanganer",
        paragraphs: [
          "Around Jaipur, hereditary Chhipa artisans still carve intricate botanical motifs into seasoned teak wood blocks, dipping them into earthen vats of natural indigo, pomegranate rind, iron rust, and turmeric.",
          "Authentic hand-block prints show slight, charming variations in ink saturation and alignment along seams—signs of human hands rather than screen-printed factory fabric.",
        ],
      },
      {
        heading: "Gemstones, Kundan & Silver Filigree",
        paragraphs: [
          "Since the 18th century, Jaipur's Johari Bazaar has been renowned for coloured gemstone cutting (emeralds, rubies, tourmalines, garnets) and Kundan Meena jewelry—where 24-karat gold foil frames uncut stones backed by vibrant enamelwork.",
        ],
        bullets: [
          "Always request an itemized receipt stating metal purity, stone weight, and any treatments.",
          "For significant gemstones, ask for independent gemological lab certification.",
          "Take your time: reputable studios welcome quiet inspection without high-pressure sales tactics.",
        ],
      },
      {
        heading: "Miniature Paintings, Carpets & Export Rules",
        paragraphs: [
          "Udaipur, Bundi, and Jaipur preserve delicate miniature painting traditions on handmade paper or silk using fine squirrel-hair brushes and mineral pigments.",
          "If purchasing decorative heritage pieces, remember that items over 100 years old are protected national antiquities and cannot leave India. Reputable galleries specialize in contemporary masterworks painted in classical styles, packaged with clear export paperwork.",
        ],
      },
    ],
  },
};
