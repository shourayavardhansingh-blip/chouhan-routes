import { Destination, RouteCalculationResult, RouteStop, TourPace } from "@/types/content";
import { DESTINATIONS } from "@/data/seedData";

// Recommended baseline nights for quiet luxury pacing
const DEFAULT_NIGHTS_BY_DESTINATION: Record<string, number> = {
  delhi: 2,
  agra: 1,
  jaipur: 3,
  udaipur: 3,
  jodhpur: 2,
  jaisalmer: 2,
  ranthambore: 2,
  bikaner: 2,
  pushkar: 2,
  "shekhawati-mandawa": 2,
  chittorgarh: 1,
  kumbhalgarh: 2,
  neemrana: 1,
  alwar: 1,
  ranakpur: 1,
  "mount-abu": 2,
  bundi: 2,
  kota: 1,
  bharatpur: 1,
  jawai: 2,
};

// Known luxury en-route rest/sightseeing pauses
const EN_ROUTE_STOPS: Record<string, string> = {
  "delhi-agra": "Sikandra Tomb of Akbar the Great",
  "agra-delhi": "Sikandra Tomb of Akbar the Great",
  "agra-jaipur": "Fatehpur Sikri & Chand Baori Stepwell at Abhaneri",
  "jaipur-agra": "Chand Baori Stepwell at Abhaneri & Fatehpur Sikri",
  "jaipur-jodhpur": "Nimaj or Pushkar Sacred Lake",
  "jodhpur-jaipur": "Pushkar Sacred Lake or Sambhar Salt Horizon",
  "jodhpur-udaipur": "15th-Century Marble Temple Complex of Ranakpur",
  "udaipur-jodhpur": "15th-Century Marble Temple Complex of Ranakpur",
  "udaipur-kumbhalgarh": "Great Wall of Mewar & Haldi Ghati",
  "jaipur-ranthambore": "Sawai Madhopur Countryside & Local Guava Orchards",
  "ranthambore-jaipur": "Chaksu Countryside Scenic Byway",
  "jodhpur-jaisalmer": "Osian Sand Dunes & 8th-Century Surya Temple",
  "jaisalmer-jodhpur": "Pokhran Fort & Thar Desert Watchtower",
  "bikaner-jaisalmer": "Ramdevra & Kheechan Demoiselle Crane Sanctuary",
  "jaipur-bikaner": "Fatehpur Shekhawati Frescoed Haveli Walk",
};

/**
 * Calculates Haversine distance in kilometers between two geo-coordinates
 */
function haversineDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Returns estimated road distance (km) and driving hours
 * Road multiplier ~1.3x for Indian expressways/state highways
 * Average luxury touring speed ~55 km/h including comfort breaks
 */
export function estimateTransfer(
  destA: Destination,
  destB: Destination
): { distanceKm: number; drivingHours: number; recommendedStop?: string } {
  const directDist = haversineDistanceKm(
    destA.coordinates.lat,
    destA.coordinates.lng,
    destB.coordinates.lat,
    destB.coordinates.lng
  );

  const roadKm = Math.round(directDist * 1.32);
  // Pacing: ~55 km/h touring average + 0.5h comfort pause
  const drivingHours = parseFloat(Math.max(1.0, roadKm / 52).toFixed(1));

  const key1 = `${destA.slug}-${destB.slug}`;
  const key2 = `${destB.slug}-${destA.slug}`;
  const recommendedStop = EN_ROUTE_STOPS[key1] || EN_ROUTE_STOPS[key2];

  return {
    distanceKm: roadKm,
    drivingHours,
    recommendedStop,
  };
}

/**
 * Computes an optimal circuit sequence (Nearest Neighbor heuristic)
 * and detailed metrics for a set of selected destination IDs.
 */
export function calculateCustomRoute(
  selectedIds: string[]
): RouteCalculationResult {
  if (selectedIds.length === 0) {
    return {
      orderedStops: [],
      totalNights: 0,
      totalDistanceKm: 0,
      totalDrivingHours: 0,
      segments: [],
      recommendedPace: "Unhurried & Restorative",
    };
  }

  const selectedDests = selectedIds
    .map((id) => DESTINATIONS.find((d) => d.id === id || d.slug === id))
    .filter((d): d is Destination => Boolean(d));

  if (selectedDests.length === 1) {
    const single = selectedDests[0];
    const nights = DEFAULT_NIGHTS_BY_DESTINATION[single.slug] || 2;
    return {
      orderedStops: [
        {
          destinationId: single.id,
          destinationName: single.name,
          nights,
        },
      ],
      totalNights: nights,
      totalDistanceKm: 0,
      totalDrivingHours: 0,
      segments: [],
      recommendedPace: "Unhurried & Restorative",
    };
  }

  // Nearest-Neighbor sequencing starting from Delhi if included, or the first destination
  const remaining = [...selectedDests];
  const delhiIdx = remaining.findIndex((d) => d.slug === "delhi");
  let current: Destination;
  if (delhiIdx !== -1) {
    current = remaining.splice(delhiIdx, 1)[0];
  } else {
    current = remaining.shift()!;
  }

  const ordered: Destination[] = [current];

  while (remaining.length > 0) {
    let nearestIdx = 0;
    let minDistance = Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const dist = haversineDistanceKm(
        current.coordinates.lat,
        current.coordinates.lng,
        remaining[i].coordinates.lat,
        remaining[i].coordinates.lng
      );
      if (dist < minDistance) {
        minDistance = dist;
        nearestIdx = i;
      }
    }

    current = remaining.splice(nearestIdx, 1)[0];
    ordered.push(current);
  }

  // Build segments & aggregate metrics
  const segments: RouteCalculationResult["segments"] = [];
  let totalDistanceKm = 0;
  let totalDrivingHours = 0;

  for (let i = 0; i < ordered.length - 1; i++) {
    const transfer = estimateTransfer(ordered[i], ordered[i + 1]);
    segments.push({
      from: ordered[i].name,
      to: ordered[i + 1].name,
      distanceKm: transfer.distanceKm,
      drivingHours: transfer.drivingHours,
      recommendedStop: transfer.recommendedStop,
    });
    totalDistanceKm += transfer.distanceKm;
    totalDrivingHours += transfer.drivingHours;
  }

  const orderedStops: RouteStop[] = ordered.map((d) => ({
    destinationId: d.id,
    destinationName: d.name,
    nights: DEFAULT_NIGHTS_BY_DESTINATION[d.slug] || 2,
  }));

  const totalNights = orderedStops.reduce((sum, s) => sum + s.nights, 0);

  // Determine Pace
  const avgNightsPerStop = totalNights / orderedStops.length;
  let recommendedPace: TourPace = "Balanced & Cultural";
  if (avgNightsPerStop >= 2.5) {
    recommendedPace = "Unhurried & Restorative";
  } else if (avgNightsPerStop < 1.8) {
    recommendedPace = "Active & Immersive";
  }

  return {
    orderedStops,
    totalNights,
    totalDistanceKm,
    totalDrivingHours: parseFloat(totalDrivingHours.toFixed(1)),
    segments,
    recommendedPace,
  };
}
