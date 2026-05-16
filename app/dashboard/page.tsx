"use client";

import { useState } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { CREATOR_SUPPORT_ADDRESS, CREATOR_SUPPORT_ABI } from "@/lib/chains";
import { formatEther } from "viem";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Wallet, Download, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const { address, isConnected } = useAccount();

  const { data: balanceData, refetch } = useReadContract({
    address: CREATOR_SUPPORT_ADDRESS as `0x${string}`,
    abi: CREATOR_SUPPORT_ABI,
    functionName: "getCreatorBalance",
    args: [address],
    query: {
      enabled: !!address,
    }
  });

  const { writeContractAsync, isPending } = useWriteContract();
  const [txHash, setTxHash] = useState<string>("");
  const [error, setError] = useState<string>("");

  const { isLoading: isWaiting, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash as `0x${string}`,
  });

  const handleWithdraw = async () => {
    try {
      setError("");
      const hash = await writeContractAsync({
        address: CREATOR_SUPPORT_ADDRESS as `0x${string}`,
        abi: CREATOR_SUPPORT_ABI,
        functionName: "withdraw",
      });
      setTxHash(hash);
      // Wait for success, then refetch
    } catch (err: any) {
      setError(err.shortMessage || err.message || "Failed to withdraw funds.");
    }
  };

  const balance = balanceData ? formatEther(balanceData as bigint) : "0";
  const hasFunds = parseFloat(balance) > 0;

  return (
    <main className="min-h-screen bg-black flex flex-col">
      <Navbar />
      
      <section className="flex-1 pt-32 pb-16 px-6 band-dark">
        <div className="max-w-3xl mx-auto">
          <h1 className="display-lg mb-4 text-white tracking-tight">Creator Dashboard</h1>
          <p className="text-xl text-on-dark-mute mb-12">
            Manage your incoming donations and withdraw your Mock USD directly to your wallet.
          </p>

          {!isConnected ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="feature-card-dark text-center py-16"
            >
              <div className="w-16 h-16 rounded-full bg-surface-soft mx-auto mb-6 flex items-center justify-center">
                <Wallet size={24} className="text-ink" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">Connect your wallet</h3>
              <p className="text-on-dark-mute mb-8 max-w-md mx-auto">
                Please connect the wallet address you use to receive donations.
              </p>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Balance Card */}
              <div className="feature-card-dark p-8 border border-primary/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
                
                <p className="text-on-dark-mute font-medium mb-2">Available Balance</p>
                <div className="flex items-end gap-3 mb-8">
                  <h2 className="text-6xl font-bold tracking-tight text-white">{balance}</h2>
                  <span className="text-2xl text-primary-bright mb-2 font-semibold">mUSD</span>
                </div>

                {error && (
                  <div className="mb-6 p-4 rounded-xl flex items-center gap-3 bg-[var(--color-accent-danger)]/10 text-[var(--color-accent-danger)] border border-[var(--color-accent-danger)]/20">
                    <AlertCircle size={18} />
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}

                {isSuccess && (
                  <div className="mb-6 p-4 rounded-xl flex items-center gap-3 bg-[var(--color-accent-light-green)]/10 text-[var(--color-accent-light-green)] border border-[var(--color-accent-light-green)]/20">
                    <CheckCircle size={18} />
                    <p className="text-sm font-medium">Withdrawal successful! Tokens are in your wallet.</p>
                  </div>
                )}

                <button
                  onClick={handleWithdraw}
                  disabled={!hasFunds || isPending || isWaiting}
                  className="w-full sm:w-auto btn-primary py-4 px-10 text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending || isWaiting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Download size={20} />
                      Withdraw Funds
                    </>
                  )}
                </button>
              </div>

              {/* Connected Address Info */}
              <div className="bg-[var(--color-surface-elevated)] rounded-2xl p-6 flex items-center justify-between border border-[var(--color-hairline-dark)]">
                <div>
                  <p className="text-sm text-on-dark-mute mb-1">Connected Address</p>
                  <p className="text-base font-medium text-white">{address}</p>
                </div>
                <ConnectButton showBalance={false} chainStatus="icon" />
              </div>

            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
