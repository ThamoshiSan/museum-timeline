// src/data/items.js
// Starter content for "150 Years -> 40,000 Years"
// Source: Grade 10 History textbook (Educational Publications Department), lessons 2-6.
//
// year      : calendar year used only to POSITION the item on the timeline (negative = BC).
// yearLabel : the text shown to visitors.
// verify    : true  -> the date comes from general knowledge, NOT stated in the book. Check it before the final demo.
// model     : the Blender model we will build for this item (3D room phase).

export const eras = [
  { id: "ancient-settlements", lesson: 2, name: "Ancient Settlements",      nameSi: "පුරාණ ජනාවාස",                color: "#d97706" },
  { id: "political-power",     lesson: 3, name: "Rise of Political Power",  nameSi: "දේශපාලන බලය පරිණාමය",        color: "#b91c1c" },
  { id: "ancient-society",     lesson: 4, name: "Ancient Society",          nameSi: "පුරාණ සමාජය",                 color: "#7c3aed" },
  { id: "science-technology",  lesson: 5, name: "Science & Technology",     nameSi: "පුරාණ විද්‍යාව සහ තාක්ෂණය",   color: "#0891b2" },
  { id: "living-knowledge",    lesson: 6, name: "History in Daily Life",    nameSi: "ඓතිහාසික දැනුමේ භාවිතය",      color: "#16a34a" },
];

export const items = [
  // ---------- Lesson 2: Ancient Settlements ----------
  {
    id: "pahiyangala",
    era: "ancient-settlements",
    name: "Pahiyangala Cave",
    nameSi: "පහියංගල ගුහාව",
    year: -36000,
    yearLabel: "about 38,000 years ago",
    summary:
      "A cave at Bulathsinhala in Kalutara District where prehistoric people lived about 38,000 years ago. It is one of the oldest dated cave habitations in the country and tells us how early humans sheltered and survived.",
    model: "Low-poly cave room (walk-in)",
  },
  {
    id: "batadombalena",
    era: "ancient-settlements",
    name: "Batadombalena Cave",
    nameSi: "බටදොඹලෙන",
    year: -26000,
    yearLabel: "about 28,000 years ago",
    summary:
      "A cave near Kuruwita used by Stone Age people some 28,000 years ago. Excavations here show how long human life continued in the wet-zone rainforest.",
    model: "Cave entrance with stone tools",
  },
  {
    id: "bellanbendipelassa",
    era: "ancient-settlements",
    name: "Bellanbendipelassa Open Settlement",
    nameSi: "බැල්ලන්බැඳිපැලැස්ස",
    year: -10000,
    yearLabel: "about 12,000 years ago",
    summary:
      "Not every prehistoric community lived in caves. At Bellanbendipelassa people lived in an open area, in a living space of roughly 120 square metres, about 12,000 years ago.",
    model: "Simple open-air hut cluster",
  },
  {
    id: "ibbankatuwa",
    era: "ancient-settlements",
    name: "Ibbankatuwa Megalithic Tomb",
    nameSi: "ඉබ්බන්කටුව මහාශිලා සොහොන",
    year: -575,
    yearLabel: "700 - 450 BC",
    summary:
      "A burial ground near Dambulla from the proto-historic era. Ashes were placed in clay pots inside stone-slab tombs, and some beads found here were imported, showing contacts beyond the island.",
    model: "Stone-slab tomb with clay pots",
  },

  // ---------- Lesson 3: Rise of Political Power ----------
  {
    id: "pandukabhaya",
    era: "political-power",
    name: "King Pandukabhaya",
    nameSi: "පණ්ඩුකාභය රජ",
    year: -400,
    yearLabel: "4th century BC (approx.)",
    verify: true,
    summary:
      "According to the Mahawamsa, Pandukabhaya defeated rival rulers and chose Anuradhapura as his ruling centre, building it up as a city.",
    model: "Throne / royal seal",
  },
  {
    id: "devanampiyatissa",
    era: "political-power",
    name: "King Devanampiyatissa",
    nameSi: "දේවානම්පියතිස්ස රජ",
    year: -250,
    yearLabel: "3rd century BC (approx.)",
    verify: true,
    summary:
      "The Mahawamsa says he held a second coronation. His reign is linked with the growth of a stronger central kingdom at Anuradhapura.",
    model: "Coronation seat",
  },
  {
    id: "dutugemunu",
    era: "political-power",
    name: "King Dutugemunu",
    nameSi: "දුටුගැමුණු රජ",
    year: -150,
    yearLabel: "2nd century BC (approx.)",
    verify: true,
    summary:
      "He united the country under one centralised rule and began building the Ruwanweli Seya. The book highlights the alms halls he ran at the four gates of the stupa during its construction.",
    model: "Ruwanweli Seya (simplified)",
  },
  {
    id: "vasabha",
    era: "political-power",
    name: "King Vasabha",
    nameSi: "වසභ රජ",
    year: 70,
    yearLabel: "1st century AD (approx.)",
    verify: true,
    summary:
      "The first ruler of his lineage, remembered for a well-run kingdom, for investing public money wisely, and as a pioneer of building large tanks.",
    model: "Tank bund cross-section",
  },
  {
    id: "vijayabahu1",
    era: "political-power",
    name: "King Vijayabahu I",
    nameSi: "පළමුවන විජයබාහු රජ",
    year: 1055,
    yearLabel: "1055 - 1110 AD",
    verify: true, // the book says 1055 in lesson 3 but 1070 in section 4.1
    summary:
      "A great ruler of the Polonnaruwa era who restored the unity and administration of the country after a period of foreign rule.",
    model: "Royal edict / ola-leaf manuscript",
  },

  // ---------- Lesson 4: Ancient Society ----------
  {
    id: "brahmi-inscriptions",
    era: "ancient-society",
    name: "Brahmi Cave Inscriptions",
    nameSi: "බ්‍රාහ්මී ලිපි",
    year: -300,
    yearLabel: "3rd century BC onwards (approx.)",
    verify: true,
    summary:
      "Short inscriptions carved beside a drip ledge on cave rock record gifts of caves to monks and the names of ordinary people. They are written in early Sinhala (Sinhala Prakrit) and are priceless first-hand sources.",
    model: "Rock face with carved letters",
  },
  {
    id: "ruwanweli-seya",
    era: "ancient-society",
    name: "Ruwanweli Seya",
    nameSi: "රුවන්වැලි සෑය",
    year: -140,
    yearLabel: "2nd century BC (approx.)",
    verify: true,
    summary:
      "One of the great stupas of Anuradhapura. Its construction shows organised labour, royal support and the central place of religion in ancient society.",
    model: "Stupa with dome and square railing",
  },

  // ---------- Lesson 5: Science & Technology ----------
  {
    id: "clay-tub-burial",
    era: "science-technology",
    name: "Clay Tub Burial",
    nameSi: "මැටි බඳුන් සොහොන",
    year: -1350,
    yearLabel: "about 1350 BC",
    summary:
      "Basin-shaped tombs made of raw clay. Builders chose suitable clay and kept the walls upright, and one tomb even had a clay tube fixed to bring air in so the cremation would burn well.",
    model: "Clay basin tomb (Spin tool - easy first model)",
  },
  {
    id: "udaranchamadama-house",
    era: "science-technology",
    name: "House at Udaranchamadama",
    nameSi: "උදරංචාමඩම නිවස",
    year: -1129,
    yearLabel: "1129 BC",
    summary:
      "The remains of a house in Ratnapura District: a floor strengthened with stone pieces and clay, clay-and-wattle walls, a dividing inner wall and a wooden door frame. A woman's eyeliner stick was found inside too.",
    model: "Wattle-and-clay house",
  },
  {
    id: "tank-bund",
    era: "science-technology",
    name: "The Great Tank Bund",
    nameSi: "වැව් බැම්ම",
    year: -100,
    yearLabel: "Ancient period",
    summary:
      "Builders set the bund on natural rock between two hills and beat it in layers of clay, soil and gravel. Stones on the inner slope (Ralapanawa) broke the force of waves. The bund of Yoda Wewa is about seven miles long and 44 feet high.",
    model: "Bund cross-section with layers",
  },
  {
    id: "sluice",
    era: "science-technology",
    name: "The Sluice (Sorowwa)",
    nameSi: "සොරොව්ව",
    year: 960,
    yearLabel: "Mentioned c. 10th century AD",
    verify: true,
    summary:
      "A stone outlet built at a set level in the bund to release water safely under great pressure. The Wessagiriya inscription of King Mahinda IV mentions the term for it.",
    model: "Sluice cross-section (the main 'wow' model)",
  },

  // ---------- Lesson 6: History in Daily Life ----------
  {
    id: "kahapana",
    era: "living-knowledge",
    name: "Kahapana Coins",
    nameSi: "කහවනු",
    year: -250,
    yearLabel: "from about 250 BC",
    summary:
      "Silver coins first brought by merchants from North India, stamped with symbols such as an elephant and a swastika. Later kings issued their own, and an officer called 'Rupa Adyaksha' was in charge of making coins.",
    model: "Coin set (simple discs)",
  },
  {
    id: "beligala-food",
    era: "living-knowledge",
    name: "Food of the Cave People",
    nameSi: "පුරාණ ආහාර",
    year: -8500,
    yearLabel: "about 10,500 years ago",
    summary:
      "Evidence from the Beligala cave shows prehistoric people ate wild breadfruit and a plant called Atikesel. In the historic era paddy, kurakkan, green gram and sesame became everyday foods, with yams and many vegetables beside them.",
    model: "Clay pot with grains",
  },
  {
    id: "parumakalu",
    era: "living-knowledge",
    name: "Parumakalu: A Woman Leader",
    nameSi: "පරුමකලු",
    year: -150,
    yearLabel: "2nd century BC (approx.)",
    summary:
      "An inscription at Brahmanayagama in Anuradhapura District names a woman, Parumakalu, the wife of a Parumaka (a provincial leader). It is evidence that women took part in leadership and could use their wealth to support religion.",
    model: "Inscribed stone slab",
  },
  {
    id: "forest-law",
    era: "living-knowledge",
    name: "Laws to Protect the Forest",
    nameSi: "පරිසර ආරක්ෂණ නීති",
    year: 936,
    yearLabel: "935 - 938 AD",
    summary:
      "An inscription of King Udaya III at Buddhannehela in Anuradhapura forbade cutting trees in forests. Other inscriptions protected highland forests, wildlife and soil, showing that caring for the environment is an old tradition.",
    model: "Inscription pillar",
  },

  // ---------- Added from lesson 3, 4 and 6.2 ----------
  {
    id: "bhatikabhaya",
    era: "political-power",
    name: "King Bhatikabhaya",
    nameSi: "භාතිකාභය රජ",
    year: -8,
    yearLabel: "23 BC - 7 AD",
    summary:
      "According to the Mahawamsa he sent ambassadors to 'Romanuka Desha', which means Rome, to fetch glass pebbles for a ceremony at the Ruwanweli Seya. It is an early sign of Sri Lanka's long-distance foreign relations.",
    model: "Ambassador's ship / glass pebbles",
  },
  {
    id: "gajabahu1",
    era: "political-power",
    name: "King Gajabahu I",
    nameSi: "ගජබාහු රජ",
    year: 125,
    yearLabel: "114 - 136 AD",
    summary:
      "South Indian inscriptions say he travelled to the Chera state to attend the opening of a Pattini Devala, probably to strengthen friendship between the two kingdoms. His inscription at Sithulpawwa also mentions a high court whose fines were given to the temple's monks.",
    model: "Inscription slab",
  },
  {
    id: "vallipuram",
    era: "ancient-society",
    name: "Vallipuram Gold Plate",
    nameSi: "වල්ලිපුරම් රන් පත",
    year: 70,
    yearLabel: "Reign of King Vasabha",
    verify: true,
    summary:
      "A gold plate from the time of King Vasabha records that a minister named Rishigiri, who governed Nagadeepa, built a temple called Piyangukatissa there. It shows how the capital appointed officers to rule far-away regions.",
    model: "Engraved gold plate",
  },
  {
    id: "hospitals",
    era: "ancient-society",
    name: "Ancient Hospitals",
    nameSi: "පුරාණ රෝහල්",
    year: 370,
    yearLabel: "2nd century BC onwards; Buddhadasa 340 - 368 AD",
    summary:
      "Inscriptions from the 2nd century BC mention doctors called Veja. Later kings built hospitals: Buddhadasa worked hard on them, Upatissa I (365 - 406 AD) built halls for pregnant women called Paswantinama Sala, and Kashyapa IV (898 - 914 AD) built a special hospital when a dangerous fever spread near Anuradhapura.",
    model: "Hospital hall with herbal pots",
  },
  {
    id: "chena",
    era: "ancient-society",
    name: "Chena Cultivation",
    nameSi: "හේන් ගොවිතැන",
    year: -800,
    yearLabel: "Ancient period (the older farming method)",
    verify: true,
    summary:
      "Villagers cleared a patch of jungle, burned it once dry and grew grains and vegetables such as kurakkan, green gram, millet, brinjal and pumpkin. They avoided cutting big trees and shouted to chase animals away before lighting the fire. Sugar cane and cotton grew so well that the country made its own jaggery and cloth; the book says sugar was not imported until the 16th century.",
    model: "Chena plot with crop plants",
  },
  {
    id: "hopitigama",
    era: "ancient-society",
    name: "Hopitigama Market",
    nameSi: "හෝපිටිගම වෙළඳපොළ",
    year: 900,
    yearLabel: "Soraborawewa inscription (c. 10th century)",
    verify: true,
    summary:
      "The Soraborawewa inscription lists the king's rules for a market at Hopitigama. Tax was charged on carts coming into the market but not on those passing by, betel had to be sold under a covered hut, and trading on poya days was fined: offenders had to supply lamp oil to the Mahiyangana temple.",
    model: "Market stall with cart",
  },
  {
    id: "tax-laws",
    era: "living-knowledge",
    name: "Tax Laws and Godawaya",
    nameSi: "බදු නීති",
    year: 50,
    yearLabel: "1st - 2nd century AD inscriptions",
    summary:
      "Early inscriptions set out rules for irrigation and for taxes on state land, with one sixth of the harvest paid to the government. Named taxes included Dakapathi (for tank water), Bojakapathi (for farming royal land) and one for fishing in water courses. A 1st-century inscription at Godawaya shows that customs fees from a fort were given to a temple.",
    model: "Inscription stone",
  },
  {
    id: "wadala-sabhawa",
    era: "living-knowledge",
    name: "Wadala & Sabhawa",
    nameSi: "වාඩල සහ සභාව",
    year: 810,
    yearLabel: "9th century AD inscriptions",
    summary:
      "Inscriptions of the 9th-century Manawamma kings use the word Wadala for the king's court that made laws and Sabhawa for the council that acted as the judiciary. Security officers called Mekapper enforced the laws, which points to a methodical system of justice.",
    model: "Council hall / seal",
  },
];
