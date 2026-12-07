export interface DirectoryPoster {
  title: string;
  caption?: string;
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
    posters: [
      {
        title: "Main Service Poster",
        caption: "Modular Kitchen, Almirah, Bed, Dining Set & Custom Furniture",
        src: "/images/carpenter-services-directory.jpg",
        alt: "Alam Saifi Carpenter promotional poster showcasing modular kitchens, TV units, doors, beds, and contact numbers",
        width: 935,
        height: 1024,
      },
    ],
    videos: [],
  },
];

export function getDirectoryBusiness(slug: string) {
  return directoryBusinesses.find((business) => business.slug === slug);
}
