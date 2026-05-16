"use client";

import { BADGE_TIERS } from "@/lib/creators";
import { Award } from "lucide-react";

interface NFTBadgeProps {
  tier: 1 | 2 | 3 | "Bronze" | "Silver" | "Gold" | any;
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

const TIER_DATA = {
  1: { ...BADGE_TIERS.BRONZE, gradient: "from-amber-700 via-yellow-600 to-amber-500" },
  2: { ...BADGE_TIERS.SILVER, gradient: "from-slate-400 via-gray-200 to-slate-400" },
  3: { ...BADGE_TIERS.GOLD, gradient: "from-yellow-400 via-amber-300 to-yellow-400" },
};

const SIZES = {
  sm: { outer: "w-16 h-16", emoji: "text-3xl", text: "text-xs" },
  md: { outer: "w-24 h-24", emoji: "text-4xl", text: "text-sm" },
  lg: { outer: "w-36 h-36", emoji: "text-6xl", text: "text-base" },
};

export function NFTBadge({ tier, size = "md", animated = true, className = "" }: NFTBadgeProps) {
  let t = 1;
  if (typeof tier === "string") {
    if (tier.includes("Silver")) t = 2;
    else if (tier.includes("Gold")) t = 3;
  } else if (typeof tier === "object" && tier.tier) {
    t = tier.tier;
  } else if (typeof tier === "number") {
    t = tier;
  }
  
  const data = TIER_DATA[t as 1 | 2 | 3] || TIER_DATA[1];
  const s = SIZES[size];

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        className={`${s.outer} rounded-2xl flex items-center justify-center relative overflow-hidden
          ${animated ? "float-animation" : ""}`}
        style={{
          background: `linear-gradient(135deg, ${data.color}33, ${data.color}66)`,
          border: `2px solid ${data.color}99`,
          boxShadow: `0 0 30px ${data.color}44`,
        }}
      >
        {/* Shine overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)",
          }}
        />
        <Award className={`${s.emoji} text-white relative z-10 w-1/2 h-1/2`} strokeWidth={1.5} />
      </div>
      <div className="text-center">
        <p className={`${s.text} font-bold text-white`}>{data.name}</p>
        <p className="text-xs text-white/40">NFT · ERC-721</p>
      </div>
    </div>
  );
}
