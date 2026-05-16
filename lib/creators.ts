export interface Creator {
  id: string;
  name: string;
  bio: string;
  category: string;
  avatar: string;
  walletAddress: string;
  supporters: number;
  totalRaised: string;
  coverGradient: string;
  tags: string[];
  monthlyGoal: number;
  currentProgress: number;
}

export const CREATORS: Creator[] = [
  {
    id: "1",
    name: "Alex Rivera",
    bio: "Open-source developer building tools that help millions of developers ship faster. Creating the future of developer tooling, one commit at a time.",
    category: "Developer",
    avatar: "AR",
    walletAddress: "0x742d35Cc6634C0532925a3b8D4C9C9C6a4b9f5d1",
    supporters: 1247,
    totalRaised: "12.4 ETH",
    coverGradient: "from-violet-500 to-purple-700",
    tags: ["Open Source", "DevTools", "TypeScript"],
    monthlyGoal: 5000,
    currentProgress: 3750,
  },
  {
    id: "2",
    name: "Maya Chen",
    bio: "Digital artist and 3D animator pushing the boundaries of generative art. Each piece is a bridge between technology and human creativity.",
    category: "Artist",
    avatar: "MC",
    walletAddress: "0x8A4f2c1B7E9D3a5F8C2b1E4D7A9F3c6E1D5B8A2f",
    supporters: 3892,
    totalRaised: "28.7 ETH",
    coverGradient: "from-pink-500 to-rose-600",
    tags: ["Generative Art", "3D", "NFTs"],
    monthlyGoal: 8000,
    currentProgress: 6200,
  },
  {
    id: "3",
    name: "Jordan Park",
    bio: "Music producer and composer creating lo-fi beats and ambient soundscapes. All tracks are released under Creative Commons.",
    category: "Musician",
    avatar: "JP",
    walletAddress: "0x3C7b5D2E9F1A4c8B6e3D0F7A2C5b8E1d4F7c3A9b",
    supporters: 2156,
    totalRaised: "8.1 ETH",
    coverGradient: "from-emerald-500 to-teal-600",
    tags: ["Lo-Fi", "Ambient", "CC Licensed"],
    monthlyGoal: 3000,
    currentProgress: 1890,
  },
  {
    id: "4",
    name: "Sam Okafor",
    bio: "Web3 educator breaking down complex blockchain concepts into simple, actionable lessons. Over 200 free tutorials published.",
    category: "Educator",
    avatar: "SO",
    walletAddress: "0x6F1c3E8B9D2a7F5c4E1A3D8B6F2c9E5D3A7B1F4c",
    supporters: 5421,
    totalRaised: "41.2 ETH",
    coverGradient: "from-amber-500 to-orange-600",
    tags: ["Web3", "Education", "DeFi"],
    monthlyGoal: 10000,
    currentProgress: 7800,
  },
  {
    id: "5",
    name: "Priya Sharma",
    bio: "Independent journalist covering decentralized governance and DAO politics. Bringing accountability to the blockchain space.",
    category: "Writer",
    avatar: "PS",
    walletAddress: "0x9A2d4F7c1E8B5a3D6F2c9E4B7A1d5F8c2E9B4A7d",
    supporters: 987,
    totalRaised: "5.6 ETH",
    coverGradient: "from-sky-500 to-blue-600",
    tags: ["Journalism", "DAOs", "Governance"],
    monthlyGoal: 2500,
    currentProgress: 1200,
  },
  {
    id: "6",
    name: "Felix Wagner",
    bio: "Game developer creating open-world blockchain games where players truly own their assets. Redefining gaming economics.",
    category: "Game Dev",
    avatar: "FW",
    walletAddress: "0x1B8e6D3F9a2C5b7E4D1F8c3A6b9E2D5F7c4A1b8E",
    supporters: 6734,
    totalRaised: "89.3 ETH",
    coverGradient: "from-indigo-500 to-violet-600",
    tags: ["GameFi", "NFT Gaming", "Open World"],
    monthlyGoal: 15000,
    currentProgress: 12400,
  },
];

export const DONATION_PRESETS = [0.001, 0.005, 0.01, 0.05];

export const BADGE_TIERS = {
  BRONZE: { tier: 1, name: "Bronze Supporter", minAmount: 0.001, color: "#CD7F32", emoji: "🥉" },
  SILVER: { tier: 2, name: "Silver Supporter", minAmount: 0.005, color: "#C0C0C0", emoji: "🥈" },
  GOLD: { tier: 3, name: "Gold Supporter", minAmount: 0.01, color: "#FFD700", emoji: "🥇" },
};

export function getBadgeTier(amountEth: number) {
  if (amountEth >= BADGE_TIERS.GOLD.minAmount) return BADGE_TIERS.GOLD;
  if (amountEth >= BADGE_TIERS.SILVER.minAmount) return BADGE_TIERS.SILVER;
  return BADGE_TIERS.BRONZE;
}
