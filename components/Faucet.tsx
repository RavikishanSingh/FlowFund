"use client";

import { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { MOCK_USD_ADDRESS, MOCK_USD_ABI } from "@/lib/chains";
import { parseEther } from "viem";
import { Loader2, Coins, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Faucet() {
  const { address, isConnected } = useAccount();
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const { writeContractAsync, isPending, data: hash } = useWriteContract();

  const { isLoading: isWaiting, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleMint = async () => {
    if (!address) return;
    try {
      setError("");
      await writeContractAsync({
        address: MOCK_USD_ADDRESS as `0x${string}`,
        abi: MOCK_USD_ABI,
        functionName: "mint",
        args: [address, parseEther("1000")],
      });
    } catch (err: any) {
      setError(err.shortMessage || "Failed to mint tokens. Ensure you are on Base Sepolia.");
    }
  };

  if (!isConnected) return null;

  return (
    <div className="fixed bottom-8 left-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-72 feature-card-dark p-6 border border-primary/30 shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <Coins size={18} className="text-primary-bright" />
              Testnet Faucet
            </h3>
            <p className="text-sm text-on-dark-mute mb-4">
              Get 1,000 Mock USD for free to test the donation flow on Base Sepolia.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-accent-danger/10 text-accent-danger text-xs flex items-start gap-2 border border-accent-danger/20">
                <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {isSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-accent-light-green/10 text-accent-light-green text-xs flex items-start gap-2 border border-accent-light-green/20">
                <CheckCircle size={14} className="mt-0.5 flex-shrink-0" />
                <span>Tokens minted! They should appear in your wallet shortly.</span>
              </div>
            )}

            <button
              onClick={handleMint}
              disabled={isPending || isWaiting}
              className="w-full btn-primary py-3 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isPending || isWaiting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Minting...
                </>
              ) : (
                "Get 1,000 mUSD"
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all ${
          isOpen ? "bg-white text-black rotate-45" : "bg-primary text-white hover:scale-110"
        }`}
      >
        <Coins size={24} />
      </button>
    </div>
  );
}
