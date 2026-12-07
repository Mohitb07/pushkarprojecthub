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
    videos: Array.from({ length: 4 }, (_, index) => {
      const num = index + 1;
      return {
        title: `Carpentry Showcase #${num}`,
        description: "A look at the work of Alam Saifi Carpenter.",
        src: `/videos/carpenter-${num}.mp4`,
      };
    }),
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
];

export function getDirectoryBusiness(slug: string) {
  return directoryBusinesses.find((business) => business.slug === slug);
}
