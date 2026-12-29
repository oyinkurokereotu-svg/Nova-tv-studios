export interface CharacterProfile {
  name: string;
  role: string;
  bio: string;
}

export interface Episode {
  number: number;
  title: string;
  duration: string;
  status: "free" | "paid" | "soon";
  cliffhangerNote?: string;
  /** Paste your Bunny.net Stream Video GUID here */
  bunnyVideoId?: string;
  /** Optional direct MP4 URL */
  videoUrl?: string;
}

export interface DramaSeries {
  slug: string;
  title: string;
  koreanSubLabel?: string;
  tagline: string;
  synopsis: string;
  genre: string;
  categories: string[];
  year: number;
  rating: number;
  trendingRank?: number;
  isPopular?: boolean;
  status: "NOW STREAMING" | "NEW RELEASE" | "COMING SOON";
  /** Custom episode count per series: 10, 12, 16, 20, 30+ */
  totalEpisodes: number;
  releasedEpisodes: number;
  /** Custom free preview count per series */
  freeEpisodeCount: number;
  singleEpisodePriceUsd: number;
  seasonPriceUsd: number;
  lemonSqueezySeasonVariantId?: string;
  lemonSqueezyEpisodeVariantId?: string;
  paypalSeasonCheckoutUrl?: string;
  posterGradient: string;
  posterImage?: string;
  characters: CharacterProfile[];
  episodes: Episode[];
}

export const GENRE_CHIPS = [
  "All",
  "Romance",
  "BL Drama",
  "Revenge",
  "Thriller",
  "Mystery",
  "Slow-Burn",
  "Drama",
];

export const STUDIO_CONFIG = {
  brandWordmark: "NOVATV",
  studioName: "Nova TV Studios",
  channelName: "Nova TV Drama Series",
  handle: "@novatvdramaseries",
  country: "South Africa",
  defaultSingleEpisodePriceUsd: 0.99,
  defaultSeasonPassPriceUsd: 4.99,
  supportEmail: "support@novatvstudios.com",
  socials: {
    tiktok: "https://www.tiktok.com/@novatvdramaseries",
    instagram: "https://www.instagram.com/novatvdramaseries",
    youtube: "https://www.youtube.com/@novatvdramaseries",
  },
};

export function buildEpisodes(
  total: number,
  released: number,
  freeCount: number,
  titles: string[] = []
): Episode[] {
  return Array.from({ length: total }, (_, idx) => {
    const num = idx + 1;
    let status: Episode["status"] = "soon";
    if (num <= freeCount && num <= released) {
      status = "free";
    } else if (num <= released) {
      status = "paid";
    }
    return {
      number: num,
      title: titles[idx] ?? `Episode ${num}`,
      duration: num <= freeCount ? "1:15" : "1:35",
      status,
      cliffhangerNote:
        num === freeCount
          ? `End of free preview (Ep. 1–${freeCount}) — unlock Episode ${
              freeCount + 1
            } or the Full Series Pass (Ep. ${
              freeCount + 1
            }–${total}) to keep watching.`
          : undefined,
    };
  });
}

export const SERIES_CATALOG: DramaSeries[] = [
  {
    slug: "velvet-contract",
    title: "The Velvet Contract",
    koreanSubLabel: "벨벳 계약",
    tagline: "One signature bought his silence. One secret will break them both.",
    synopsis:
      "When an ambitious architect signs a high-stakes NDA with Seoul's most guarded heir, a cold business arrangement spirals into obsession and betrayal.",
    genre: "ROMANCE · SLOW-BURN",
    categories: ["Romance", "BL Drama", "Drama"],
    year: 2026,
    rating: 9.4,
    trendingRank: 1,
    isPopular: true,
    status: "NOW STREAMING",
    totalEpisodes: 12,
    releasedEpisodes: 12,
    freeEpisodeCount: 5,
    singleEpisodePriceUsd: 0.99,
    seasonPriceUsd: 4.99,
    posterGradient: "from-[#3a0d16] via-[#17121a] to-[#08080b]",
    characters: [
      {
        name: "Kang Jae-Hyun",
        role: "The Heir",
        bio: "Cold, calculating CEO hiding the real reason behind the midnight NDA.",
      },
      {
        name: "Ethan Cole",
        role: "The Architect",
        bio: "Refuses to be bought—until the contract pulls him into Jae-Hyun's inner circle.",
      },
      {
        name: "Seo Min-Ji",
        role: "Chief Counsel",
        bio: "Drafted every clause of the agreement and knows where every secret is buried.",
      },
    ],
    episodes: buildEpisodes(12, 12, 5, [
      "The Midnight Clause",
      "Do Not Look Back",
      "Penthouse Rules",
      "Caught on Camera",
      "The Locked Drawer",
      "Who Paid You?",
      "Broken Alibi",
      "No Way Out",
      "The Confession Tape",
      "All Bets Off",
      "Before the Gala",
      "Final Signature",
    ]),
  },
  {
    slug: "glass-heirs",
    title: "Glass Heirs",
    koreanSubLabel: "유리 상속자",
    tagline: "Every family has a favorite. The other one keeps receipts.",
    synopsis:
      "Cut out of a billion-dollar estate, the quiet younger sibling returns to the family gala with a new identity—and twenty episodes of ruthless payback.",
    genre: "REVENGE · THRILLER",
    categories: ["Revenge", "Thriller", "Drama"],
    year: 2026,
    rating: 9.1,
    trendingRank: 2,
    isPopular: true,
    status: "NEW RELEASE",
    totalEpisodes: 20,
    releasedEpisodes: 20,
    freeEpisodeCount: 6,
    singleEpisodePriceUsd: 0.99,
    seasonPriceUsd: 5.99,
    posterGradient: "from-[#1a2234] via-[#12141c] to-[#07070a]",
    characters: [
      {
        name: "Liam Vance",
        role: "The Exiled Son",
        bio: "Spent three years gathering evidence to dismantle the dynasty piece by piece.",
      },
      {
        name: "Julian Park",
        role: "The Golden Brother",
        bio: "Inherited the throne—unaware his own inner circle has already flipped.",
      },
      {
        name: "Hana Song",
        role: "The Whistleblower",
        bio: "Holds the encrypted ledger from the night the estate will was altered.",
      },
    ],
    episodes: buildEpisodes(20, 20, 6, [
      "Uninvited Guest",
      "The Will Reading",
      "First Cracks",
      "Dinner With Wolves",
      "The USB Key",
      "The Recording",
      "Hostile Takeover",
      "Boardroom Trap",
      "Blood & Ink",
      "Double Cross",
      "The Witness",
      "Midnight Call",
      "Shattered",
      "Last Offer",
      "Hidden Ledger",
      "No Alibi",
      "Press Leak",
      "Emergency Vote",
      "Checkmate",
      "New Crown",
    ]),
  },
  {
    slug: "after-midnight-call",
    title: "After the Midnight Call",
    koreanSubLabel: "자정의 전화",
    tagline: "He promised never to call again. Tonight, he had no choice.",
    synopsis:
      "Three years after vanishing without a word, a former rival calls at 2:00 AM with a single warning—pulling two strangers with a shared past into one sleepless night.",
    genre: "MYSTERY · SLOW-BURN",
    categories: ["Mystery", "Slow-Burn", "BL Drama"],
    year: 2026,
    rating: 8.9,
    trendingRank: 3,
    isPopular: false,
    status: "NOW STREAMING",
    totalEpisodes: 10,
    releasedEpisodes: 10,
    freeEpisodeCount: 4,
    singleEpisodePriceUsd: 0.99,
    seasonPriceUsd: 3.99,
    posterGradient: "from-[#12272c] via-[#10161c] to-[#07080b]",
    characters: [
      {
        name: "Han Min-Ho",
        role: "The Caller",
        bio: "Disappeared three years ago to protect a truth that just resurfaced tonight.",
      },
      {
        name: "Noah Brooks",
        role: "The Reporter",
        bio: "Never deleted Min-Ho's number—and answers on the second ring at 2:00 AM.",
      },
    ],
    episodes: buildEpisodes(10, 10, 4, [
      "Unknown Number",
      "Three Years Late",
      "Rain on 5th",
      "The Safe House",
      "Who Is Watching?",
      "Old Scars",
      "Wrong Train",
      "Truth at Dawn",
      "Point of No Return",
      "Sunrise",
    ]),
  },
];

export function getSeriesBySlug(slug: string): DramaSeries | undefined {
  return SERIES_CATALOG.find((s) => s.slug === slug);
}
