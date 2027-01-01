/*
AVATAR: THE LAST AIRBENDER — SAMPLE CHARACTER DATA
This is a local mock API for the Holiday Break Character Explorer.
Images use Wikimedia Commons Special:FilePath URLs as convenient placeholders.
Students should verify image availability and may replace them with other
appropriately licensed images or locally stored assets.
*/

export const avatarCharacters = [
  {
    id: 1,
    name: "Aang",
    nation: "Air Nomads",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aang.png",
    description: "The last surviving Airbender and the Avatar.",
  },
  {
    id: 2,
    name: "Katara",
    nation: "Southern Water Tribe",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Katara.png",
    description: "A determined waterbender who becomes a skilled healer.",
  },
  {
    id: 3,
    name: "Sokka",
    nation: "Southern Water Tribe",
    bendingPower: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sokka.png",
    description: "A strategic and inventive warrior who relies on skill rather than bending.",
  },
  {
    id: 4,
    name: "Zuko",
    nation: "Fire Nation",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Prince_Zuko.png",
    description: "A banished prince on a journey to understand honor and identity.",
  },
  {
    id: 5,
    name: "Iroh",
    nation: "Fire Nation",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iroh.png",
    description: "A wise firebending master known for his patience, humor, and tea.",
  },
  {
    id: 6,
    name: "Toph Beifong",
    nation: "Earth Kingdom",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toph_Beifong.png",
    description: "A powerful earthbender who develops metalbending.",
  },
  {
    id: 7,
    name: "Azula",
    nation: "Fire Nation",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Azula.png",
    description: "A highly talented and formidable firebender.",
  },
  {
    id: 8,
    name: "Suki",
    nation: "Earth Kingdom",
    bendingPower: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Suki_(Avatar).png",
    description: "A Kyoshi Warrior known for discipline and combat skill.",
  },
  {
    id: 9,
    name: "Appa",
    nation: "Air Nomads",
    bendingPower: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Appa_(Avatar).png",
    description: "Aang's loyal flying bison companion.",
  },
  {
    id: 10,
    name: "Momo",
    nation: "Air Nomads",
    bendingPower: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Momo_(Avatar).png",
    description: "A curious winged lemur and member of the group.",
  },
  {
    id: 11,
    name: "Avatar Roku",
    nation: "Fire Nation",
    bendingPower: true,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Avatar_Roku.png",
    description: "Aang's predecessor as the Avatar.",
  },
  {
    id: 12,
    name: "Mai",
    nation: "Fire Nation",
    bendingPower: false,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mai_(Avatar).png",
    description: "A skilled fighter known for precision with throwing weapons.",
  },
];

if (typeof module !== "undefined") {
  module.exports = avatarCharacters;
}
