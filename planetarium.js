import readline from "readline";

/* 
name – bolygó neve
mass – Földhöz viszonyított tömeg (Earth = 1)
radius – sugár km-ben
distanceFromSun – távolság a Naptól (millió km)
moons – holdak száma
habitable – élhető-e
type – bolygótípus: rocky, gas giant, ice giant, dwarf, exoplanet
orbitalPeriod – keringési idő (napokban)
dayLength – egy nap hossza órában
atmosphere – főbb gázok tömbben
*/

const planets = [
  {
    name: "Mercury",
    mass: 0.055,
    radius: 2439.7,
    distanceFromSun: 58,
    moons: 0,
    habitable: false,
    type: "rocky",
    orbitalPeriod: 88,
    dayLength: 1407,
    atmosphere: ["oxygen", "sodium", "hydrogen"],
  },
  {
    name: "Venus",
    mass: 0.815,
    radius: 6051.8,
    distanceFromSun: 108,
    moons: 0,
    habitable: false,
    type: "rocky",
    orbitalPeriod: 225,
    dayLength: 5832,
    atmosphere: ["carbon dioxide", "nitrogen"],
  },
  {
    name: "Earth",
    mass: 1,
    radius: 6371,
    distanceFromSun: 150,
    moons: 1,
    habitable: true,
    type: "rocky",
    orbitalPeriod: 365,
    dayLength: 24,
    atmosphere: ["nitrogen", "oxygen", "argon", "carbon dioxide"],
  },
  {
    name: "Mars",
    mass: 0.107,
    radius: 3389.5,
    distanceFromSun: 228,
    moons: 2,
    habitable: false,
    type: "rocky",
    orbitalPeriod: 687,
    dayLength: 24.6,
    atmosphere: ["carbon dioxide", "argon", "nitrogen"],
  },
  {
    name: "Jupiter",
    mass: 317.8,
    radius: 69911,
    distanceFromSun: 778,
    moons: 95,
    habitable: false,
    type: "gas giant",
    orbitalPeriod: 4333,
    dayLength: 9.9,
    atmosphere: ["hydrogen", "helium"],
  },
  {
    name: "Saturn",
    mass: 95.2,
    radius: 58232,
    distanceFromSun: 1434,
    moons: 83,
    habitable: false,
    type: "gas giant",
    orbitalPeriod: 10759,
    dayLength: 10.7,
    atmosphere: ["hydrogen", "helium"],
  },
  {
    name: "Uranus",
    mass: 14.5,
    radius: 25362,
    distanceFromSun: 2871,
    moons: 27,
    habitable: false,
    type: "ice giant",
    orbitalPeriod: 30687,
    dayLength: 17.2,
    atmosphere: ["hydrogen", "helium", "methane"],
  },
  {
    name: "Neptune",
    mass: 17.1,
    radius: 24622,
    distanceFromSun: 4495,
    moons: 14,
    habitable: false,
    type: "ice giant",
    orbitalPeriod: 60190,
    dayLength: 16.1,
    atmosphere: ["hydrogen", "helium", "methane"],
  },
  {
    name: "Pluto",
    mass: 0.0022,
    radius: 1188,
    distanceFromSun: 5906,
    moons: 5,
    habitable: false,
    type: "dwarf",
    orbitalPeriod: 90560,
    dayLength: 153,
    atmosphere: ["nitrogen", "methane", "carbon monoxide"],
  },
  {
    name: "Kepler-452b",
    mass: 5,
    radius: 9500,
    distanceFromSun: 1400000, // megjegyzés: más csillag körül, az egységek itt nem hasonlíthatók közvetlenül a Naprendszerhez
    moons: 0,
    habitable: true,
    type: "exoplanet",
    orbitalPeriod: 385,
    dayLength: 26,
    atmosphere: ["unknown"],
  },
];

/* FELADATOK
Megjegyzés: a függvények NE módosítsák az eredeti 'planets' tömböt!
Ahol rendezés szükséges, használj másolatot.
*/

// 1. Add vissza az összes élhető bolygót.
// Visszatérés: bolygó-objektumok tömbje.
function getHabitablePlanets(arr = planets) {}

// 2. Készíts listát a bolygók neveiből.
// Visszatérés: stringek tömbje.
function createPlanetNameList(arr = planets) {}

// 3. Számold ki az átlagos sugár értékét.
// Visszatérés: szám (átlag).
function calculateAvgRadius(arr = planets) {}

// 4. Keresd meg az első jégóriást.
// Visszatérés: egy bolygó-objektum vagy undefined, ha nincs.
function getFirstIceGiant(arr = planets) {}

// 5. Add vissza azokat, amelyek légkörében szerepel a „methane”.
// Visszatérés: bolygó-objektumok tömbje.
function getPlanetsWithMethane(arr = planets) {}

// 6. A legtöbb holddal rendelkező 3 bolygó (név + holdszám).
// Visszatérés: pl. [{ name: "Jupiter", moons: 95 }, ...] – 3 elem.
// Fontos: az eredeti sorrendet ne változtasd meg!
const getTop3Moons = (arr = planets) => {};

// 7. Csoportosíts típus szerint: darabszám típusonként.
// Visszatérés: pl. { rocky: 4, "gas giant": 2, ... }
const countPlanetsByType = (arr = planets) => {};

// 8. Add vissza a legrövidebb keringési idejű bolygót (napban).
// Visszatérés: egy bolygó-objektum.
const getFastestOrbit = (arr = planets) => {};

// 9. Számold ki a legnagyobb és legkisebb tömegű bolygó közötti különbséget.
// Visszatérés: szám (különbség). Megjegyzés: a 'mass' Föld=1 arány.
const calculateMassDiffBetweenSmallestAndBiggest = (arr = planets) => {};

// 10. Gyűjtsd ki az egyedi légköri gázokat (duplikátumok nélkül).
// Visszatérés: stringek tömbje (pl. ["oxygen", "nitrogen", ...]).
const getUniqueGases = (arr = planets) => {};

//-----------------NE MÓDOSÍTSD EZ ALATT-----------------------

// Menü szöveg
const menu = `
Válassz egy opciót (1–10):
1. Élhető bolygók
2. Bolygónevek listája
3. Átlagos sugár
4. Első jégóriás
5. Bolygók metánnal a légkörükben
6. Top 3 legtöbb holddal
7. Bolygók csoportosítása típus szerint
8. Legrövidebb keringési idejű bolygó
9. Legnagyobb és legkisebb tömeg közti különbség
10. Egyedi légköri gázok
`;

// readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Menü megjelenítése
console.log(menu);

// Felhasználó választása
rl.question("Add meg a választott számot: ", (answer) => {
  let result;

  switch (answer) {
    case "1":
      result = getHabitablePlanets(planets);
      break;
    case "2":
      result = createPlanetNameList(planets);
      break;
    case "3":
      result = calculateAvgRadius(planets);
      break;
    case "4":
      result = getFirstIceGiant(planets);
      break;
    case "5":
      result = getPlanetsWithMethane(planets);
      break;
    case "6":
      result = getTop3Moons(planets);
      break;
    case "7":
      result = countPlanetsByType(planets);
      break;
    case "8":
      result = getFastestOrbit(planets);
      break;
    case "9":
      result = calculateMassDiffBetweenSmallestAndBiggest(planets);
      break;
    case "10":
      result = getUniqueGases(planets);
      break;
    default:
      result = "Érvénytelen választás!";
  }

  console.log("\n--- Eredmény ---");
  console.log(result);

  rl.close();
});
