"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CreatorCard } from "@/components/CreatorCard";
import { CREATORS } from "@/lib/creators";
import { Search, Zap, Users, TrendingUp } from "lucide-react";

const CATEGORIES = ["All", "Developer", "Artist", "Musician", "Educator", "Writer", "Game Dev"];

export default function CreatorsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = CREATORS.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.bio.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = activeCategory === "All" || c.category === activeCategory;
    return matchSearch && matchCat;
  });

  const totalSupporters = CREATORS.reduce((s, c) => s + c.supporters, 0);

  return (
    <main className="min-h-screen band-dark pt-16">
      <Navbar />

      {/* Header Band */}
      <section className="py-24 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 badge-feature mb-8">
          <Zap size={14} />
          All donations are gasless via UGF
        </div>

        <h1 className="display-xl mb-6">
          Support Your Favorite Creators
        </h1>
        <p className="text-xl text-[var(--color-on-dark-mute)] mb-16 max-w-3xl mx-auto font-normal">
          Choose a creator and donate using Mock USD — no ETH gas fees, ever.
        </p>

        {/* Stats bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {[
            { icon: Users, label: "Total Supporters", value: totalSupporters.toLocaleString() },
            { icon: Zap, label: "Gas Fees Saved", value: "$847K+" },
            { icon: TrendingUp, label: "Creators Funded", value: CREATORS.length.toString() },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="feature-card-dark flex items-center justify-start gap-4 p-6">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--color-surface-soft)] text-[var(--color-ink)]">
                <Icon size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm text-[var(--color-on-dark-mute)]">{label}</p>
                <p className="text-2xl font-semibold text-[var(--color-on-dark)]">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-on-dark-mute)]" />
          <input
            type="text"
            placeholder="Search creators, skills, or tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 text-input-dark bg-[var(--color-surface-elevated)] border-none rounded-full"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="btn-pill-sm"
              style={{
                backgroundColor: activeCategory === cat ? "var(--color-primary)" : "var(--color-surface-elevated)",
                color: activeCategory === cat ? "var(--color-on-primary)" : "var(--color-on-dark)",
                border: "none"
              }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Catalogue Band (Light Mode transition) */}
      <section className="band-light py-24 px-6 rounded-t-[40px]">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-32">
              <Search className="w-16 h-16 mx-auto mb-6 text-[var(--color-mute)] opacity-50" />
              <p className="text-xl text-[var(--color-mute)] font-medium">No creators found matching your search.</p>
            </div>
          ) : (
            <>
              <p className="text-base text-[var(--color-mute)] mb-8 font-medium">
                Showing {filtered.length} creator{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((creator) => (
                  <CreatorCard key={creator.id} creator={creator} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
