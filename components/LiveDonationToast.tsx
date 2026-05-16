"use client";

import { useEffect, useState } from "react";
import { useWatchContractEvent } from "wagmi";
import { CREATOR_SUPPORT_ABI, CREATOR_SUPPORT_ADDRESS } from "@/lib/chains";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";
import { formatEther } from "viem";

interface Toast {
  id: string;
  donor: string;
  creator: string;
  amount: string;
}

export function LiveDonationToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useWatchContractEvent({
    address: CREATOR_SUPPORT_ADDRESS as `0x${string}`,
    abi: CREATOR_SUPPORT_ABI,
    eventName: "Donated",
    onLogs(logs) {
      logs.forEach((log) => {
        const { donor, creator, amount } = log.args as any;
        
        // Format the address for display (0x123...456)
        const formatAddress = (addr: string) => 
          addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "Someone";

        const newToast: Toast = {
          id: Math.random().toString(),
          donor: formatAddress(donor),
          creator: formatAddress(creator),
          amount: amount ? formatEther(amount) : "0",
        };

        setToasts((prev) => [newToast, ...prev].slice(0, 3)); // Keep max 3 toasts
      });
    },
  });

  // Auto-remove toasts after 5 seconds
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      setToasts((prev) => prev.slice(0, prev.length - 1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [toasts]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-[#111111] border border-[var(--color-primary)]/30 shadow-[0_10px_40px_rgba(73,79,223,0.2)] rounded-2xl p-4 flex items-center gap-4 min-w-[300px]"
          >
            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
              <Heart size={20} className="text-[var(--color-primary-bright)]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[var(--color-on-dark-mute)]">Live Donation 🎉</p>
              <p className="text-base text-white font-medium">
                <span className="text-[var(--color-primary-bright)]">{toast.donor}</span> donated <br/>
                <span className="font-bold">{toast.amount} mUSD</span>
              </p>
            </div>
            <button 
              onClick={() => setToasts((prev) => prev.filter(t => t.id !== toast.id))}
              className="text-[var(--color-on-dark-mute)] hover:text-white"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
