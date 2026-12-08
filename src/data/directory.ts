export interface DirectoryPoster {
  title: string;
  caption?: string;
  category?: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface DirectoryVideo {
  title: string;
  description: string;
  src?: string;
  embedUrl?: string;
  duration?: string;
}

export interface DirectoryBusiness {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  serviceArea: string;
  phones: string[];
  email?: string;
  website?: string;
  address?: string;
  services: string[];
  coverImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  posters: DirectoryPoster[];
  videos: DirectoryVideo[];
}

const iconceptPortfolioPhotos: DirectoryPoster[] = Array.from(
  { length: 21 },
  (_, index) => {
    const num = index + 1;
    const isLandscape = num === 19;
    return {
      title: `Wedding Showcase #${num}`,
      category: "Wedding Portfolio",
      src: `/images/iconcept-and-productions/iconcept-and-productions-${num}.jpeg`,
      alt: `IConcept & Productions wedding photography showcase ${num}`,
      width: isLandscape ? 1280 : 854,
      height: isLandscape ? 854 : 1280,
    };
  },
);

const devbhoomiPortfolioPhotos: DirectoryPoster[] = Array.from(
  { length: 17 },
  (_, index) => {
    const num = index + 1;
    const isPortrait = num === 12 || num === 17;
    return {
      title: `Event Showcase #${num}`,
      src: `/images/devbhoomi-tent-house/devbhoomi-tent-house-${num}.jpeg`,
      alt: `Dev Bhoomi Tent House event setup ${num}`,
      width: num <= 4 ? 1448 : isPortrait ? 854 : 1280,
      height: num <= 4 ? 1086 : isPortrait ? 1280 : 854,
    };
  },
);

/**
 * Business & Services Directory listings.
 * Add additional posters or videos to any listing's `posters` / `videos` arrays.
 */
export const directoryBusinesses: DirectoryBusiness[] = [
  {
    slug: "alam-saifi-carpenter",
    name: "Alam Saifi Carpenter",
    category: "Carpenter Services",
    tagline: "Expert in Modular Kitchen & All Types of Furniture",
    description:
      "Custom woodwork and home furniture services including modular kitchens, beds, almirahs, dining sets, modular TV units, and designer doors across Delhi and adjacent states.",
    serviceArea: "Delhi & Adjacent States",
    phones: ["7055623532", "9368163982"],
    services: [
      "Bed",
      "Almirah",
      "Dining Set",
      "Modular TV Unit",
      "Doors",
      "Modular Kitchen",
      "Custom Furniture",
    ],
    coverImage: {
      src: "/images/carpenter-services-directory.jpg",
      alt: "Alam Saifi Carpenter — Expert in Modular Kitchen & All Types of Furniture",
      width: 935,
      height: 1024,
    },
    posters: Array.from({ length: 8 }, (_, index) => {
      const num = index + 1;
      const isLandscape = num === 2 || num === 5;
      return {
        title: `Carpentry Project #${num}`,
        src: `/images/carpenter/carpenter-${num}.jpeg`,
        alt: `Alam Saifi Carpenter project photo ${num}`,
        width: isLandscape ? 1448 : 1086,
        height: isLandscape ? 1086 : 1448,
      };
    }),
    videos: [
      {
        title: "Carpentry Showcase",
        description: "A look at the work of Alam Saifi Carpenter.",
        src: "/videos/carpenter-1.mp4",
      },
    ],
  },
  {
    slug: "iconcept-and-productions",
    name: "IConcept & Productions",
    category: "Photography & Videography",
    tagline:
      "By Hitul Manocha · Professional Wedding Photography & Cinematic Videography",
    description:
      "Full-service wedding photography, cinematic videography, drone coverage, album design, and professional editing studio based in Swasthya Vihar, New Delhi.",
    serviceArea: "Swasthya Vihar, New Delhi",
    phones: ["+91 9953470350"],
    email: "talkwithicp@gmail.com",
    website: "https://www.iconceptproductions.com",
    address:
      "1st Floor, Park End Park, Vikas Marg, Swasthya Vihar, New Delhi, Delhi - 110092",
    services: [
      "Wedding Photography",
      "Cinematic Videography",
      "Drone Coverage",
      "Album Design",
      "Professional Editing",
    ],
    coverImage: {
      src: "/images/iconcept-and-productions/iconcept-productions-directory.jpg",
      alt: "IConcept & Productions by Hitul Manocha — Professional Wedding Photography & Cinematic Videography",
      width: 935,
      height: 1024,
    },
    posters: iconceptPortfolioPhotos,
    videos: [
      {
        title: "Cinematic Wedding Highlight Film",
        description:
          "Featured wedding cinematography and storytelling reel by IConcept & Productions.",
        src: "/videos/iconcept-and-productions.mp4",
      },
    ],
  },
  {
    slug: "devbhoomi-tent-house",
    name: "Dev Bhoomi Tent House",
    category: "Catering & Event Decoration",
    tagline: "Complete Event & Party Setup",
    description:
      "Tent arrangements, catering, and venue decoration for weddings and parties, based in West Vinod Nagar, Delhi.",
    serviceArea: "West Vinod Nagar, Delhi",
    phones: ["011-22479710", "7838624604", "9818791542", "9582707676"],
    email: "Davinder_sajwan@yahoo.com",
    address: "E-191, Gali No. 3, Shanti Marg, West Vinod Nagar, Delhi-92",
    services: [
      "Tent Arrangement",
      "Stage Decoration",
      "Wedding & Party Setup",
      "Catering Services",
      "DJ & Sound System",
      "LED Dance Floor",
      "Lighting & Decoration",
      "Chairs & Tables",
    ],
    coverImage: {
      src: "/images/devbhoomi-tent-house/devbhoomi-tent-house-poster.jpeg",
      alt: "Dev Bhoomi Tent House catering and event decoration services poster",
      width: 1217,
      height: 1292,
    },
    posters: devbhoomiPortfolioPhotos,
    videos: [
      {
        title: "Dev Bhoomi Tent House Video Showcase",
        description: "A look at the event setups by Dev Bhoomi Tent House.",
        src: "/videos/devbhoomi-tent-house.mp4",
      },
    ],
  },
  {
    slug: "bird-netting-control",
    name: "Bird Netting Control",
    category: "Bird Control Services",
    tagline: "Professional Bird Control Services",
    description:
      "Installation of balcony safety nets, bird and pigeon netting, and anti-bird spikes for residential and commercial properties across Delhi.",
    serviceArea: "Delhi",
    phones: ["+91 93113 37082"],
    website: "https://www.birdnettingcontrol.com/",
    services: [
      "Balcony Safety Nets",
      "Anti-Bird Nets",
      "Pigeon Safety Nets",
      "Bird Netting",
      "Anti-Bird Spikes",
    ],
    coverImage: {
      src: "/images/bird-netting-control/Bird%20Netting%20Control%20Photo%2001.jpeg",
      alt: "Bird Netting Control services and contact information poster",
      width: 1199,
      height: 1312,
    },
    posters: [
      { number: "02", width: 1206, height: 892 },
      { number: "03", width: 188, height: 236 },
      { number: "04", width: 1206, height: 1558 },
      { number: "05", width: 1206, height: 1599 },
      { number: "06", width: 1206, height: 1435 },
      { number: "07", width: 1206, height: 1464 },
      { number: "08", width: 936, height: 1497 },
    ].map(({ number, width, height }) => ({
      title: `Bird Netting Control Photo ${number}`,
      alt: `Bird Netting Control gallery photo ${number}`,
      src: `/images/bird-netting-control/Bird%20Netting%20Control%20Photo%20${number}.jpeg`,
      width,
      height,
    })),
    videos: [
      {
        title: "Bird Netting Control Showcase",
        description: "A video from the Bird Netting Control showcase.",
        src: "/videos/Bird%20Netting%20Control%20Video%2002.mp4",
      },
    ],
  },
  {
    slug: "plus-is",
    name: "PLUS-IS Training Institute",
    category: "IT & Data Training",
    tagline: "Build In-Demand IT & Data Skills for a Better Career",
    description:
      "Classroom training in SQL Server, Power BI, Advanced Excel, VBA, Python, MIS reporting, and data visualization, with branches in Sangam Vihar and Devli Khanpur.",
    serviceArea: "Sangam Vihar & Devli Khanpur, New Delhi",
    phones: ["+91 81308 02001", "+91 98710 43396"],
    email: "info@plus-is.com",
    website: "https://www.plus-is.com/",
    services: [
      "SQL Server",
      "Power BI",
      "Advanced Excel",
      "VBA",
      "Python",
      "MIS Reporting",
      "Data Visualization",
    ],
    coverImage: {
      src: "/images/plus-is/PLUS-IS%20Institute%20Photo%2001.jpeg",
      alt: "PLUS-IS Training Institute courses and branch information poster",
      width: 1199,
      height: 1312,
    },
    posters: [
      { number: "02", height: 897 },
      { number: "03", height: 1515 },
      { number: "04", height: 1505 },
      { number: "05", height: 1526 },
      { number: "06", height: 1505 },
      { number: "07", height: 1516 },
    ].map(({ number, height }) => ({
      title: `PLUS-IS Institute Photo ${number}`,
      alt: `PLUS-IS Training Institute gallery photo ${number}`,
      src: `/images/plus-is/PLUS-IS%20Institute%20Photo%20${number}.jpeg`,
      width: 1206,
      height,
    })),
    videos: [
      {
        title: "PLUS-IS Training Institute Showcase",
        description: "A video from PLUS-IS Training Institute.",
        src: "/videos/PLUS-IS%20Institute%20Video%2001.mov",
      },
    ],
  },
];

export function getDirectoryBusiness(slug: string) {
  return directoryBusinesses.find((business) => business.slug === slug);
}
