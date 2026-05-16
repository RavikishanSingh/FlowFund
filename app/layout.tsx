import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";
import { LiveDonationToast } from "@/components/LiveDonationToast";
import { Faucet } from "@/components/Faucet";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FlowFund — Support Creators Without Crypto Gas",
  description:
    "The gasless Web3 creator support platform. Donate to your favorite creators using Mock USD — no ETH needed. Powered by Universal Gas Framework.",
  keywords: ["Web3", "Creator Support", "Gasless", "UGF", "Base Sepolia", "Blockchain"],
  openGraph: {
    title: "FlowFund",
    description: "Support creators without needing crypto gas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <Providers>
          {children}
          <LiveDonationToast />
          <Faucet />
        </Providers>
      </body>
    </html>
  );
}
