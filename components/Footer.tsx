"use client";

import { Zap } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="band-dark py-[80px] px-6 border-t border-[var(--color-hairline-dark)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--color-primary)]">
                <Zap size={16} className="text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">FlowFund</span>
            </div>
            <p className="text-sm text-[var(--color-on-dark-mute)] max-w-sm leading-relaxed mb-6">
              The gasless Web3 creator support platform. Built on Base Sepolia,
              powered by the Universal Gas Framework.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-tag bg-[var(--color-surface-elevated)] text-[var(--color-on-dark-mute)]">
                Base Sepolia
              </span>
              <span className="badge-feature">Powered by UGF</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-on-dark)] mb-6">Navigate</h4>
            <div className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "Creators", href: "/creators" },
              ].map((l) => (
                <Link key={l.href} href={l.href}
                  className="block text-sm font-medium text-[var(--color-on-dark-mute)] hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--color-on-dark)] mb-6">Resources</h4>
            <div className="space-y-4">
              {[
                { label: "UGF Docs", href: "https://universalgasframework.com/docs" },
                { label: "UGF Faucet", href: "https://universalgasframework.com/faucets" },
                { label: "Base Sepolia", href: "https://sepolia.basescan.org" },
                { label: "RainbowKit", href: "https://rainbowkit.com" },
              ].map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="block text-sm font-medium text-[var(--color-on-dark-mute)] hover:text-white transition-colors flex items-center justify-between group">
                  {l.label}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[var(--color-hairline-dark)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--color-on-dark-mute)]">
            © 2024 FlowFund. Built for ETHGlobal Hackathon.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-on-dark-mute)] hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-on-dark-mute)] hover:text-white transition-colors">
              𝕏
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
