"use client";

import { Navbar } from "@/components/Navbar";
import { Hero, GasFlowComparison } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { NFTBadge } from "@/components/NFTBadge";
import { CreatorCard } from "@/components/CreatorCard";
import { CREATORS } from "@/lib/creators";
import Link from "next/link";
import { Shield, Zap, Globe, Coins, ArrowRight, MousePointerClick, HeartHandshake, Wallet } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const featuredCreators = CREATORS.slice(0, 3); // Get top 3 creators

  return (
    <main className="bg-black">
      <Navbar />
      
      {/* 1. Hero Band (Dark) */}
      <Hero />

      {/* 2. The Problem / Gas Flow (Dark - Seamless transition from Hero) */}
      <section id="how-it-works" className="band-dark pb-[160px] px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="display-lg mb-4 tracking-tight">The gasless revolution.</h2>
            <p className="text-xl text-on-dark-mute font-medium max-w-2xl mx-auto">
              Compare the legacy Web3 experience with the frictionless UGF powered FlowFund flow.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <GasFlowComparison />
          </motion.div>
        </div>
      </section>

      {/* 3. Feature Catalogue Band (Light) */}
      <section className="band-light py-[120px] px-6 rounded-t-[40px] mt-[-40px] relative z-10 border-b border-hairline-light">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="display-xl mb-6 tracking-tight">The easiest way to <br/>fund creativity.</h2>
            <p className="text-xl text-mute max-w-2xl font-medium leading-relaxed">
              We've abstracted the blockchain away so that supporting creators feels just like a normal internet payment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="feature-card-light h-full flex flex-col"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-soft mb-8">
                <Zap size={24} className="text-primary" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Zero Gas Friction</h3>
              <p className="text-[var(--color-mute)] text-lg leading-relaxed flex-grow">
                No need to hold ETH. The Universal Gas Framework acts as a relayer, covering gas costs under the hood instantly.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="feature-card-light h-full flex flex-col"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-surface-soft)] mb-8">
                <Coins size={24} className="text-accent-teal" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Real USD Value</h3>
              <p className="text-[var(--color-mute)] text-lg leading-relaxed flex-grow">
                Pay with Mock USD stablecoins. Creators receive exactly what you send them, insulated from volatile gas spikes.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="feature-card-light h-full flex flex-col"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-surface-soft)] mb-8">
                <Shield size={24} className="text-ink" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">On-Chain Proof</h3>
              <p className="text-[var(--color-mute)] text-lg leading-relaxed flex-grow">
                Everything is settled on Base Sepolia. Donors automatically mint untransferable Supporter Badges.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Step-by-Step Guide (Light) */}
      <section className="band-light pb-[120px] px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="display-lg mb-16 tracking-tight text-ink"
          >
            Three steps to support.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-hairline-strong)] to-transparent" />
            
            {[
              { icon: Wallet, title: "Connect Wallet", desc: "Sign in with your Web3 wallet. Ensure you have Mock USD on Base Sepolia." },
              { icon: MousePointerClick, title: "Pick a Creator", desc: "Browse our curated list of builders, artists, and educators." },
              { icon: HeartHandshake, title: "Donate Gaslessly", desc: "Send your support. UGF handles the transaction fees for you." }
            ].map((step, idx) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="relative flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-white border-4 border-canvas-light text-ink">
                  <step.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-[var(--color-mute)] text-lg max-w-[280px] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Creators (Dark) */}
      <section className="band-dark py-[120px] px-6 rounded-t-[40px] mt-[-40px] relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div>
              <h2 className="display-xl mb-4 tracking-tight text-white">Top Creators</h2>
              <p className="text-xl text-[var(--color-on-dark-mute)] font-medium max-w-2xl">
                Discover the builders shaping the future of the internet.
              </p>
            </div>
            <Link href="/creators" className="btn-outline-dark text-white border-[var(--color-hairline-dark)] hover:bg-[var(--color-surface-soft)] shrink-0">
              View All Creators
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCreators.map((creator, idx) => (
              <motion.div
                key={creator.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CreatorCard creator={creator} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Supporter Badges Section (Dark) */}
      <section className="band-dark pb-[120px] px-6 border-t border-[var(--color-hairline-dark)] pt-[120px]">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="display-xl mb-6 tracking-tight text-white">Supporter Badges</h2>
            <p className="text-xl text-[var(--color-on-dark-mute)] font-medium max-w-2xl mx-auto">
              Your donations are instantly rewarded with dynamic, on-chain NFT badges. Unlock higher tiers to prove your dedication.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Bronze Tier */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="feature-card-dark flex flex-col items-center text-center"
            >
              <div className="w-32 h-32 mb-8">
                <NFTBadge tier="Bronze" className="w-full h-full" />
              </div>
              <h3 className="text-3xl font-semibold mb-2 text-[#cd7f32]">Bronze</h3>
              <p className="text-[var(--color-on-dark-mute)] text-lg mb-6">Any donation under 0.01 ETH equivalent.</p>
              <div className="badge-tag mt-auto">Entry Tier</div>
            </motion.div>

            {/* Gold Tier (Featured) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="plan-card-featured flex flex-col items-center text-center transform md:-translate-y-4 shadow-2xl relative"
            >
              <div className="absolute -top-4 bg-[var(--color-surface-card)] text-[var(--color-ink)] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Top Tier
              </div>
              <div className="w-40 h-40 mb-8">
                <NFTBadge tier="Gold" className="w-full h-full" />
              </div>
              <h3 className="text-3xl font-semibold mb-2 text-white">Gold</h3>
              <p className="text-white/80 text-lg mb-6">Donations over 0.05 ETH equivalent.</p>
              <div className="badge-tag bg-white/20 text-white mt-auto border-none">Exclusive Tier</div>
            </motion.div>

            {/* Silver Tier */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="feature-card-dark flex flex-col items-center text-center"
            >
              <div className="w-32 h-32 mb-8">
                <NFTBadge tier="Silver" className="w-full h-full" />
              </div>
              <h3 className="text-3xl font-semibold mb-2 text-[#c0c0c0]">Silver</h3>
              <p className="text-[var(--color-on-dark-mute)] text-lg mb-6">Donations between 0.01 and 0.05 ETH.</p>
              <div className="badge-tag mt-auto">Dedicated Tier</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Final CTA (Light) */}
      <section className="band-light py-[120px] px-6 text-center rounded-t-[40px] mt-[-40px] relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center mx-auto mb-8">
            <Globe size={32} />
          </div>
          <h2 className="display-xl mb-8 tracking-tight text-[var(--color-ink)]">Ready to support the next generation of builders?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/creators" className="btn-dark px-10 py-5 text-lg flex items-center justify-center gap-2 shadow-xl">
              Browse Creators <ArrowRight size={20} />
            </Link>
            <a href="https://universalgasframework.com/" target="_blank" rel="noopener noreferrer" className="btn-outline-dark text-[var(--color-ink)] border-[var(--color-hairline-strong)] hover:bg-[var(--color-surface-soft)] px-10 py-5 text-lg">
              What is UGF?
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
