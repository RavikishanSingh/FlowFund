"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/creators", label: "Creators" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-16 band-dark border-b border-[var(--color-hairline-dark)]">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--color-primary)]">
          <Zap size={16} className="text-[var(--color-on-primary)]" />
        </div>
        <span className="text-xl font-bold tracking-tight">
          FlowFund
        </span>
      </Link>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="btn-pill-sm"
            style={{
              backgroundColor: pathname === link.href ? "var(--color-surface-elevated)" : "transparent",
              color: "var(--color-on-dark)"
            }}>
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Wallet connect */}
        <ConnectButton
          showBalance={false}
          chainStatus="icon"
          accountStatus="avatar"
        />
      </div>
    </nav>
  );
}
