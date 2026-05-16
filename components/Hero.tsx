"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, ArrowRight, Shield, Check, User, Fuel, Wallet, Heart } from "lucide-react";
import { Particles } from "./Particles";
import { motion } from "framer-motion";

export function GasFlowComparison() {
// ... existing code in GasFlowComparison ...

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto">
      {/* Old Way */}
      <div className="feature-card-dark relative opacity-60">
        <div className="absolute top-6 right-6 badge-tag bg-black/40 text-on-dark-mute">Legacy Web3</div>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-soft text-black">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm text-on-dark-mute">User</p>
              <p className="text-base font-semibold">Has USDC but 0 ETH</p>
            </div>
          </div>
          <div className="h-px bg-hairline-dark" />
          <div className="flex items-center gap-4 opacity-50">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-accent-danger text-white">
              <Fuel size={20} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--color-accent-danger)" }}>Blocked</p>
              <p className="text-base font-semibold">Needs ETH for gas</p>
            </div>
          </div>
          <div className="h-px bg-hairline-dark" />
          <div className="flex items-center gap-3">
            <span className="text-2xl" style={{ color: "var(--color-accent-danger)" }}>×</span>
            <span className="text-lg font-medium" style={{ color: "var(--color-accent-danger)" }}>Transaction fails</span>
          </div>
        </div>
      </div>

      {/* UGF Way */}
      <div className="feature-card-dark relative border border-primary shadow-[0_0_40px_rgba(73,79,223,0.15)]">
        <div className="absolute top-6 right-6 badge-feature">With FlowFund & UGF</div>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-soft text-black">
              <User size={20} />
            </div>
            <div>
              <p className="text-sm text-[var(--color-on-dark-mute)]">User</p>
              <p className="text-base font-semibold">Has Mock USD</p>
            </div>
          </div>
          <div className="h-px bg-hairline-dark" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary text-white">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--color-primary-bright)" }}>UGF Relayer</p>
              <p className="text-base font-semibold">Pays gas automatically</p>
            </div>
          </div>
          <div className="h-px bg-hairline-dark" />
          <div className="flex items-center gap-3" style={{ color: "var(--color-accent-light-green)" }}>
            <Check size={24} strokeWidth={3} />
            <span className="text-lg font-medium">Transaction succeeds!</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 pt-[180px] pb-[160px] band-dark w-full overflow-hidden">
      <Particles />
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Column: Typography */}
        <div className="text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 badge-tag" style={{ backgroundColor: "rgba(255,255,255,0.05)", color: "var(--color-on-dark)", padding: "8px 20px" }}>
              <div className="w-2 h-2 rounded-full bg-accent-light-green animate-pulse" />
              <span className="font-semibold tracking-wide text-xs">BASE SEPOLIA LIVE</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="display-xxl mb-6 leading-[0.95] tracking-tighter"
          >
            Abstract <br className="hidden md:block"/> the gas. <br />
            <span className="text-primary-bright">Empower</span> <br className="hidden md:block"/> creativity.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-[var(--color-on-dark-mute)] mb-10 font-normal leading-snug max-w-lg"
          >
            Donate to Web3 creators using stablecoins. <strong className="text-white font-medium">Zero ETH required.</strong> We handle the complex blockchain transactions under the hood.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full"
          >
            <Link href="/creators" className="btn-primary px-8 py-5 text-xl w-full sm:w-auto flex justify-center">
              Start Supporting
              <ArrowRight size={20} className="ml-2" />
            </Link>
            <a href="#how-it-works" className="btn-outline-dark px-8 py-5 text-xl w-full sm:w-auto text-center border-none hover:bg-[var(--color-surface-soft)]">
              See how it works
            </a>
          </motion.div>
        </div>

        {/* Right Column: Abstract UI Composition */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="relative h-[500px] hidden lg:block"
        >
          {/* Main Floating Card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] bg-black/40 backdrop-blur-2xl border border-[var(--color-hairline-dark)] rounded-[32px] p-8 shadow-2xl z-20">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-violet-500 to-purple-700 p-[2px]">
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center text-sm font-bold">AR</div>
                </div>
                <div>
                  <p className="text-sm text-on-dark-mute">Donating to</p>
                  <p className="font-semibold">Alex Rivera</p>
                </div>
              </div>
              <Heart className="text-primary fill-primary" size={24} />
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
              <p className="text-on-dark-mute text-sm mb-1">Amount</p>
              <p className="text-4xl font-bold tracking-tight">50.00 <span className="text-xl text-on-dark-mute">mUSD</span></p>
            </div>

            <div className="flex items-center justify-between text-sm mb-8">
              <span className="text-[var(--color-on-dark-mute)]">Network Fee</span>
              <span className="text-accent-light-green font-medium flex items-center gap-1"><Zap size={14}/> Covered by UGF</span>
            </div>

            <div className="w-full py-4 rounded-full bg-primary text-center font-semibold text-white">
              Confirm Payment
            </div>
          </div>

          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-[10%] -left-[10%] w-[180px] bg-[#111] text-white border border-hairline-dark rounded-2xl p-4 shadow-xl z-30"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent-light-green/20 flex items-center justify-center">
                <Check size={16} className="text-accent-light-green" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-on-dark-mute)]">Transaction</p>
                <p className="text-sm font-semibold">Instant & Gasless</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[5%] -right-[5%] w-[200px] bg-[#111] text-white border border-[var(--color-hairline-dark)] rounded-2xl p-4 shadow-xl z-10"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Wallet size={16} className="text-primary-bright" />
              </div>
              <div>
                <p className="text-xs text-[var(--color-on-dark-mute)]">Your Wallet</p>
                <p className="text-sm font-semibold">0.00 ETH Needed</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
