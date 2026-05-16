"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { CREATORS } from "@/lib/creators";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NFTBadge } from "@/components/NFTBadge";
import { DonateModal } from "@/components/DonateModal";
import { ArrowLeft, Zap, Heart, Shield, CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CreatorDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const creator = CREATORS.find((c) => c.id === id);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  if (!creator) {
    return (
      <main className="min-h-screen band-dark pt-24 text-center">
        <Navbar />
        <h1 className="text-4xl mt-32">Creator not found</h1>
        <Link href="/creators" className="text-[var(--color-primary)] mt-4 inline-block hover:underline">
          Return to creators
        </Link>
      </main>
    );
  }

  const goal = creator.supporters * 1000; // Fake goal metric
  const progress = Math.min((creator.totalRaised / goal) * 100, 100);

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <section className="band-dark pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/creators" className="inline-flex items-center text-[var(--color-on-dark-mute)] hover:text-white mb-8 transition-colors">
            <ArrowLeft size={20} className="mr-2" /> Back to Creators
          </Link>

          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Left: Profile Image & Badges */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-1/3 space-y-6"
            >
              <div className="relative w-full aspect-square rounded-[32px] overflow-hidden border border-[var(--color-hairline-dark)] shadow-2xl">
                <Image src={creator.imageUrl} alt={creator.name} fill className="object-cover" />
                <div className="absolute top-4 right-4 badge-tag bg-black/60 backdrop-blur-md text-white border-none">
                  {creator.category}
                </div>
              </div>

              {/* Verified Badge */}
              <div className="feature-card-dark p-4 flex items-center justify-center gap-3 border-[var(--color-accent-light-green)]/20 bg-[var(--color-accent-light-green)]/5">
                <CheckCircle size={20} className="text-[var(--color-accent-light-green)]" />
                <span className="text-sm font-semibold text-[var(--color-accent-light-green)]">On-Chain Verified Creator</span>
              </div>
            </motion.div>

            {/* Right: Info & Donation */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full md:w-2/3"
            >
              <h1 className="display-lg mb-4">{creator.name}</h1>
              <p className="text-xl text-[var(--color-on-dark-mute)] mb-6 leading-relaxed">
                {creator.bio}
              </p>

              <div className="flex flex-wrap gap-2 mb-10">
                {creator.tags.map((tag) => (
                  <span key={tag} className="badge-tag bg-[var(--color-surface-elevated)] border-none text-[var(--color-on-dark-mute)]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Progress Tracker */}
              <div className="feature-card-dark p-8 mb-8 border border-[var(--color-hairline-dark)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-surface-soft)]">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary)]" 
                  />
                </div>
                
                <div className="flex justify-between items-end mb-4 mt-2">
                  <div>
                    <p className="text-sm text-[var(--color-on-dark-mute)] mb-1">Total Raised</p>
                    <p className="text-3xl font-bold text-white">${creator.totalRaised.toLocaleString()} <span className="text-lg text-[var(--color-on-dark-mute)]">mUSD</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[var(--color-on-dark-mute)] mb-1">Supporters</p>
                    <p className="text-2xl font-bold text-white flex items-center gap-2 justify-end"><Heart size={18} className="text-[var(--color-accent-danger)]" /> {creator.supporters}</p>
                  </div>
                </div>
              </div>

              {/* CTA Area */}
              <div className="flex flex-col sm:flex-row gap-4 items-center p-6 rounded-3xl bg-[var(--color-surface-elevated)] border border-[var(--color-primary)]/30">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">Support this creator</h3>
                  <p className="text-sm text-[var(--color-on-dark-mute)] flex items-center gap-1">
                    <Zap size={14} className="text-[var(--color-primary)]" /> 100% Gasless via UGF
                  </p>
                </div>
                <button 
                  onClick={() => setIsDonateOpen(true)}
                  className="btn-primary px-8 py-4 w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  Donate Now
                </button>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* NFT Preview Section */}
      <section className="band-light py-24 px-6 rounded-t-[40px] mt-[-40px] relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <Shield size={40} className="mx-auto mb-6 text-[var(--color-ink)]" />
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Earn an On-Chain Supporter Badge</h2>
          <p className="text-lg text-[var(--color-mute)] mb-12 max-w-xl mx-auto">
            When you support {creator.name}, a unique NFT badge will automatically be minted to your wallet on Base Sepolia.
          </p>

          <div className="grid grid-cols-3 gap-6 opacity-80 scale-90">
            <div className="flex flex-col items-center">
              <NFTBadge tier="Bronze" className="w-24 h-24 mb-4" />
              <p className="font-semibold">Bronze Supporter</p>
            </div>
            <div className="flex flex-col items-center scale-110 opacity-100 z-10 drop-shadow-xl">
              <NFTBadge tier="Gold" className="w-32 h-32 mb-4" />
              <p className="font-bold text-lg">Gold Supporter</p>
            </div>
            <div className="flex flex-col items-center">
              <NFTBadge tier="Silver" className="w-24 h-24 mb-4" />
              <p className="font-semibold">Silver Supporter</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {isDonateOpen && (
        <DonateModal 
          creator={creator} 
          onClose={() => setIsDonateOpen(false)} 
        />
      )}
    </main>
  );
}
