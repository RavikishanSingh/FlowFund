"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

// Mock data for the hackathon demonstration
// In production, this would be indexed via an RPC log scraper or subgraph
const LEADERBOARD_DATA = [
  { rank: 1, address: "0x71F...9A2b", amount: "15,400.00", badge: "Gold" },
  { rank: 2, address: "0x34A...22Cc", amount: "8,250.00", badge: "Gold" },
  { rank: 3, address: "0x99B...14Ff", amount: "4,100.00", badge: "Gold" },
  { rank: 4, address: "0x11C...88Ee", amount: "1,200.00", badge: "Silver" },
  { rank: 5, address: "0x44D...55Aa", amount: "850.00", badge: "Silver" },
  { rank: 6, address: "0x88E...77Bb", amount: "420.00", badge: "Silver" },
  { rank: 7, address: "0x22F...99Dd", amount: "150.00", badge: "Bronze" },
  { rank: 8, address: "0x55A...33Cc", amount: "95.00", badge: "Bronze" },
  { rank: 9, address: "0x66B...11Aa", amount: "40.00", badge: "Bronze" },
  { rank: 10, address: "0x77C...44Ff", amount: "15.00", badge: "Bronze" },
];

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />

      <section className="flex-1 pt-32 pb-24 px-6 band-dark relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[var(--color-primary)]/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="w-16 h-16 rounded-full bg-[var(--color-surface-soft)] mx-auto mb-6 flex items-center justify-center border border-[var(--color-hairline-dark)] shadow-[0_0_30px_var(--color-primary)]/20">
              <Trophy size={28} className="text-[#FFD700]" />
            </div>
            <h1 className="display-xl mb-4 text-white tracking-tight">Top Supporters</h1>
            <p className="text-xl text-[var(--color-on-dark-mute)] max-w-2xl mx-auto">
              The most generous wallets fueling the Web3 creator economy using Mock USD.
            </p>
          </div>

          <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-hairline-dark)] rounded-[32px] overflow-hidden shadow-2xl">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-8 py-5 border-b border-[var(--color-hairline-dark)] text-sm font-semibold text-[var(--color-on-dark-mute)] uppercase tracking-wider">
              <div className="col-span-2 text-center">Rank</div>
              <div className="col-span-5">Wallet Address</div>
              <div className="col-span-2 text-center">Badge</div>
              <div className="col-span-3 text-right">Total Donated</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-[var(--color-hairline-dark)]">
              {LEADERBOARD_DATA.map((user, idx) => (
                <motion.div
                  key={user.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`grid grid-cols-12 gap-4 px-8 py-6 items-center transition-colors hover:bg-[var(--color-surface-deep)] ${
                    idx < 3 ? "bg-[var(--color-primary)]/5" : ""
                  }`}
                >
                  {/* Rank */}
                  <div className="col-span-2 flex justify-center">
                    {idx === 0 ? (
                      <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 flex items-center justify-center border border-[#FFD700]/50">
                        <Trophy size={18} className="text-[#FFD700]" />
                      </div>
                    ) : idx === 1 ? (
                      <div className="w-10 h-10 rounded-full bg-[#C0C0C0]/20 flex items-center justify-center border border-[#C0C0C0]/50">
                        <Medal size={18} className="text-[#C0C0C0]" />
                      </div>
                    ) : idx === 2 ? (
                      <div className="w-10 h-10 rounded-full bg-[#CD7F32]/20 flex items-center justify-center border border-[#CD7F32]/50">
                        <Medal size={18} className="text-[#CD7F32]" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[var(--color-surface-soft)] flex items-center justify-center text-[var(--color-on-dark-mute)] font-bold">
                        {user.rank}
                      </div>
                    )}
                  </div>

                  {/* Address */}
                  <div className="col-span-5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-accent-teal)] opacity-80" />
                    <span className="font-medium text-white text-lg">{user.address}</span>
                  </div>

                  {/* Badge */}
                  <div className="col-span-2 flex justify-center">
                    <span className={`badge-tag border-none ${
                      user.badge === "Gold" ? "bg-[#FFD700]/20 text-[#FFD700]" :
                      user.badge === "Silver" ? "bg-[#C0C0C0]/20 text-[#C0C0C0]" :
                      "bg-[#CD7F32]/20 text-[#CD7F32]"
                    }`}>
                      <Award size={14} className="mr-1 inline-block" /> {user.badge}
                    </span>
                  </div>

                  {/* Amount */}
                  <div className="col-span-3 text-right">
                    <span className="text-xl font-bold text-white">{user.amount}</span>
                    <span className="text-sm text-[var(--color-primary-bright)] ml-1">mUSD</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
