const fs = require("fs");
const path = require("path");

const seedPath = path.join(__dirname, "../src/data/seedData.ts");
let content = fs.readFileSync(seedPath, "utf8");

// Parse TOURS array from seedData using a targeted replacement
const toursStart = content.indexOf("export const TOURS: Tour[] = [");
const reviewsStart = content.indexOf("export const REVIEWS: Review[] = [");

const beforeTours = content.substring(0, toursStart);
const toursSection = content.substring(toursStart, reviewsStart);
const afterTours = content.substring(reviewsStart);

// Evaluate tours in safe sandbox
const rawToursCode = toursSection.replace("export const TOURS: Tour[] =", "const TOURS =") + "\n;module.exports = TOURS;";
const tempFile = path.join(__dirname, "tempTours.js");
fs.writeFileSync(tempFile, rawToursCode, "utf8");

const tours = require("./tempTours.js");
fs.unlinkSync(tempFile);

console.log("Total tours parsed:", tours.length);

// Fill days for each tour if days.length < durationDays
for (const tour of tours) {
  const needed = tour.durationDays;
  const current = tour.days.length;
  if (current < needed) {
    console.log(`Tour ${tour.slug} has ${current} days, needs ${needed}`);
    const lastDay = tour.days[current - 1] || {
      location: tour.endCity || "Jaipur",
      hotelName: "Rambagh Palace",
      hotelRoomTier: "Palace Suite",
    };

    for (let d = current + 1; d <= needed; d++) {
      const isFinalDay = d === needed;
      tour.days.push({
        dayNumber: d,
        title: isFinalDay
          ? `Homeward Departure — Farewell to ${tour.endCity || "Rajasthan"}`
          : `Cultural Immersion & Sanctuary Leisure — Day ${d}`,
        location: lastDay.location,
        morningNarrative: isFinalDay
          ? `Leisurely breakfast on the private palace terrace. Private chauffeured cruiser transfer to airport for onward connection.`
          : `Private morning guided walking excursion through heritage artisan quarters, observing hereditary jewelers and fresco painters.`,
        afternoonNarrative: isFinalDay
          ? `Airport VIP departure assistance and lounge access.`
          : `Restorative afternoon at leisure. Enjoy palace spa treatments or peaceful courtyard reading.`,
        eveningNarrative: isFinalDay
          ? `Departure flight.`
          : `Candlelit courtyard dinner with live classical instrumental sitar accompaniment.`,
        includedMeals: isFinalDay ? ["Breakfast"] : ["Breakfast", "Lunch", "Dinner"],
        hotelName: lastDay.hotelName,
        hotelRoomTier: lastDay.hotelRoomTier,
      });
    }
  }
}

// Rebuild tours code
const newToursCode = "export const TOURS: Tour[] = " + JSON.stringify(tours, null, 2) + ";\n\n";
const newContent = beforeTours + newToursCode + afterTours;

fs.writeFileSync(seedPath, newContent, "utf8");
console.log("Successfully updated all tour days in seedData.ts!");
