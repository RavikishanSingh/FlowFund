"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NFTBadge } from "@/components/NFTBadge";
import { getBadgeTier } from "@/lib/creators";
import { Check, ExternalLink, Share2, ArrowLeft } from "lucide-react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(true);

  const txHash = searchParams.get("tx") || "0x123...abc";
  const amountStr = searchParams.get("amount") || "0.01";
  const creatorName = searchParams.get("creator") || "a Creator";
  const amount = parseFloat(amountStr);
  const badgeTier = getBadgeTier(amount);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-grow flex items-center justify-center py-20 px-6">
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={500} />}

      <div className="w-full max-w-2xl text-center">
        <div className="w-20 h-20 rounded-full mx-auto mb-8 flex items-center justify-center bg-[var(--color-accent-light-green)] text-white shadow-lg shadow-[var(--color-accent-light-green)]/20">
          <Check size={40} strokeWidth={3} />
        </div>

        <h1 className="display-lg mb-6">
          You supported {creatorName}!
        </h1>
        <p className="text-xl text-[var(--color-on-dark-mute)] mb-12">
          Your donation of <span className="font-semibold text-[var(--color-on-dark)]">{amount} ETH</span> was processed gaslessly.
        </p>

        {/* Badge Card */}
        <div className="feature-card-dark mb-12 flex flex-col items-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary-bright)] mb-8">
            Unlocked Supporter Badge
          </p>
          <div className="w-48 h-48 mb-8">
            <NFTBadge tier={badgeTier} className="w-full h-full shadow-2xl" />
          </div>
          <h3 className="text-2xl font-semibold mb-2">{badgeTier.name}</h3>
          <p className="text-[var(--color-on-dark-mute)]">
            This NFT has been minted directly to your wallet without any ETH gas fees.
          </p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto">
          <button
            onClick={() => router.push("/creators")}
            className="btn-outline-dark">
            <ArrowLeft size={16} className="mr-2 inline" />
            Back to Creators
          </button>
          
          <a
            href={`https://sepolia.basescan.org/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center justify-center gap-2 sm:col-span-2">
            <ExternalLink size={18} />
            Verify on Basescan
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex flex-col band-dark pt-16">
      <Navbar />
      <Suspense fallback={<div className="flex-grow flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[var(--color-primary)]"></div></div>}>
        <SuccessContent />
      </Suspense>
      <Footer />
    </main>
  );
}
