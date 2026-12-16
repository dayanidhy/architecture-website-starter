// Evidence and distinctions between the official page and supplied brief
// are recorded in research/studio-luck-research.md.
const studioLuck = {
  name: "Studio Luck",
  legalName: "Studio Luck, LLC",
  logo: { text: "Studio Luck" },
  navigation: [
    { label: "Studio", href: "#studio" },
    { label: "Practice", href: "#practice" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    headline: ["Architecture, Art, Furniture,", "and ", "Atmospheres."],
    description: "An interdisciplinary design studio based in Austin, Texas.",
    studies: [
      {
        src: "/studies/courtyard.webp",
        alt: "An oak casts shadows across a concrete courtyard and a timber-lined passage.",
      },
      {
        src: "/studies/interior.webp",
        alt: "Afternoon light falls across a long timber bench and a ceramic vessel.",
      },
      {
        src: "/studies/stair.webp",
        alt: "A sculptural concrete stair curves through a shaft of sunlight.",
      },
    ],
  },
  introduction: "Matt and Sarah Luck bring architecture, art and furniture together in their Austin design practice.",
  services: [
    "Architecture",
    "Interior Architecture & Design",
    "Planning & Urban Design",
    "Art, Furniture & Atmospheres",
  ],
  projects: [],
  work: {
    title: "Selected Work",
    text: "A chair changes how a room feels. A building changes the rhythm of a street. Studio Luck’s practice spans both scales, from individual pieces of furniture to proposals for urban spaces.",
    placeholder: "Project photography placeholder",
  },
  about: {
    founded: "2019",
    founders: ["Matt Luck", "Sarah Luck"],
    description: "Studio Luck is an interdisciplinary design studio in Austin, Texas. The studio specializes in cultural, commercial and residential projects, as well as urban design proposals.",
  },
  contact: {
    email: "team@studioluck.com",
    phone: "512.220.1404",
    phoneHref: "tel:+15122201404",
    address: ["1224 East 12th Street, No. 313", "Austin, TX 78702"],
  },
  disclaimer: "Independent redesign concept. Unaffiliated with Studio Luck, LLC. All visual studies are AI-generated and depict fictional spaces.",
};

export default studioLuck;
