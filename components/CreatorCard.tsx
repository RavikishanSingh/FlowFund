"use client";

import { useState } from "react";
import { Creator } from "@/lib/creators";
import { DonateModal } from "./DonateModal";
import { Users, TrendingUp, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";

interface CreatorCardProps {
  creator: Creator;
}

export function CreatorCard({ creator }: CreatorCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [lastTx, setLastTx] = useState<string | null>(null);
  
  const progress = (creator.currentProgress / creator.monthlyGoal) * 100;
  const progressCapped = Math.min(progress, 100);

  const handleSuccess = (txHash: string, amount: string) => {
    setLastTx(txHash);
    setModalOpen(false);
  };

  return (
    <>
      <Link href={`/creators/${creator.id}`} className="block feature-card-dark cursor-pointer group hover:bg-[var(--color-surface-deep)] transition-colors p-0 overflow-hidden border border-[var(--color-hairline-dark)]">
        {/* Cover Header (Photo Asset Stand-in) */}
        <div className={`relative h-32 w-full bg-gradient-to-br ${creator.coverGradient}`}>
          {/* Category badge */}
          <div className="absolute top-4 right-4 badge-tag bg-black/30 text-white backdrop-blur-md">
            {creator.category}
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-8">
          <div className={`-mt-10 mb-4 w-20 h-20 rounded-2xl bg-gradient-to-br ${creator.coverGradient} 
            flex items-center justify-center text-white font-bold text-2xl
            border-4 border-[var(--color-surface-elevated)]`}>
            {creator.avatar}
          </div>

          <div className="mb-4">
            <h3 className="text-2xl font-semibold mb-1">{creator.name}</h3>
            <p className="text-[var(--color-on-dark-mute)] text-base line-clamp-2">{creator.bio}</p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {creator.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="badge-tag">{tag}</span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <Users size={14} className="text-[var(--color-on-dark-mute)]" />
                <span className="text-sm text-[var(--color-on-dark-mute)]">Supporters</span>
              </div>
              <p className="text-lg font-semibold">{creator.supporters.toLocaleString()}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp size={14} className="text-[var(--color-on-dark-mute)]" />
                <span className="text-sm text-[var(--color-on-dark-mute)]">Total Raised</span>
              </div>
              <p className="text-lg font-semibold">{creator.totalRaised}</p>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-[var(--color-on-dark-mute)]">Monthly Goal</span>
              <span className="font-semibold">
                ${creator.currentProgress.toLocaleString()} / ${creator.monthlyGoal.toLocaleString()}
              </span>
            </div>
            <div className="h-2 w-full bg-[var(--color-surface-deep)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--color-primary)] rounded-full" style={{ width: `${progressCapped}%` }} />
            </div>
          </div>

          {lastTx && (
            <div className="mb-6 px-4 py-3 rounded-lg text-sm bg-[var(--color-accent-light-green)]/10 text-[var(--color-accent-light-green)] flex items-center gap-2 border border-[var(--color-accent-light-green)]/20">
              <div className="w-2 h-2 rounded-full bg-[var(--color-accent-light-green)]" />
              Donation confirmed via UGF!
            </div>
          )}

          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setModalOpen(true); }}
            className="w-full btn-primary text-base py-3">
            <Zap size={16} className="mr-2" />
            Support Gaslessly
          </button>
        </div>
      </Link>

      <DonateModal
        creator={creator}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
      />
    </>
  );
}
