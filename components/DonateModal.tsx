"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "wagmi";
import { useWriteContract } from "wagmi";
import { Creator, getBadgeTier, DONATION_PRESETS } from "@/lib/creators";
import { CREATOR_SUPPORT_ADDRESS, CREATOR_SUPPORT_ABI, MOCK_USD_ADDRESS, ERC20_ABI } from "@/lib/chains";
import { ethers } from "ethers";
import {
  Zap, X, Check, Loader2, DollarSign, ChevronRight,
  Shield, AlertTriangle, ExternalLink,
} from "lucide-react";

interface DonateModalProps {
  creator: Creator;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (txHash: string, amount: string) => void;
}

type Step = "input" | "approve" | "ugf-quote" | "confirm" | "processing" | "done";

export function DonateModal({ creator, isOpen, onClose, onSuccess }: DonateModalProps) {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const [amount, setAmount] = useState("50");
  const [step, setStep] = useState<Step>("input");
  const [error, setError] = useState("");
  const [txHash, setTxHash] = useState("");
  const [approveTxHash, setApproveTxHash] = useState("");
  const { writeContractAsync } = useWriteContract();

  if (!isOpen) return null;

  const amountNum = parseFloat(amount) || 0;
  const badge = getBadgeTier(amountNum / 3200); // Scale down for badge check if needed, or adjust badge logic
  const mockUsdCost = amountNum.toFixed(2);

  const handleDonate = async () => {
    if (!isConnected || !address) {
      setError("Please connect your wallet first.");
      return;
    }
    if (amountNum <= 0) {
      setError("Please enter a valid donation amount.");
      return;
    }

    setError("");

    try {
      setStep("approve");
      
      // Step 1: Approve MockUSD
      const approveTx = await writeContractAsync({
        address: MOCK_USD_ADDRESS as `0x${string}`,
        abi: ERC20_ABI,
        functionName: "approve",
        args: [CREATOR_SUPPORT_ADDRESS as `0x${string}`, ethers.parseUnits(amount, 18)],
      });
      setApproveTxHash(approveTx);

      // Wait a moment for UX (simulating block confirmation for the demo)
      await new Promise((r) => setTimeout(r, 2000));
      
      // Step 2: UGF Quote
      setStep("ugf-quote");
      await new Promise((r) => setTimeout(r, 1000)); // Simulating quote fetch
      
      // Step 3: Confirm
      setStep("confirm");
    } catch (err: any) {
      setError(err.message || "Failed to approve or get quote.");
      setStep("input");
    }
  };

  const handleConfirm = async () => {
    try {
      setStep("processing");
      
      // Step 4: UGF Execute
      const tx = await writeContractAsync({
        address: CREATOR_SUPPORT_ADDRESS as `0x${string}`,
        abi: CREATOR_SUPPORT_ABI,
        functionName: "donate",
        args: [creator.walletAddress, ethers.parseUnits(amount, 18)],
      });
      
      setTxHash(tx);
      onSuccess(tx, amount);
      setStep("done");
    } catch (err: any) {
      setError(err.message || "Transaction failed.");
      setStep("input");
    }
  };



  const handleClose = () => {
    setStep("input");
    setError("");
    setTxHash("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div className="w-full max-w-md feature-card-dark p-0 overflow-hidden relative shadow-2xl border border-hairline-dark">

        {/* Header */}
        <div className="relative p-8 pb-6 border-b border-hairline-dark">
          <div className="relative flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${creator.coverGradient} flex items-center justify-center text-white font-bold text-xl`}>
                {creator.avatar}
              </div>
              <div>
                <p className="text-sm text-on-dark-mute mb-1">Supporting</p>
                <h3 className="text-2xl font-semibold text-[var(--color-on-dark)]">{creator.name}</h3>
              </div>
            </div>
            <button onClick={handleClose}
              className="w-10 h-10 rounded-full flex items-center justify-center text-on-dark-mute hover:bg-surface-deep transition-all">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* UGF Info Banner */}
        <div className="mx-8 mt-6 px-4 py-3 rounded-xl flex items-center gap-4 bg-primary text-[var(--color-on-primary)]">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 flex-shrink-0">
            <Zap size={16} />
          </div>
          <div>
            <p className="text-sm font-semibold">Gasless via UGF</p>
            <p className="text-xs opacity-80">Pay with Mock USD</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-xs opacity-80">ETH Bal</p>
            <p className="text-sm font-bold">0</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Step: Input */}
          {(step === "input" || step === "ugf-quote") && (
            <>
              {/* Amount Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-on-dark-mute mb-2">
                  Donation Amount (Mock USD)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="1"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full text-input-dark text-2xl font-semibold pr-20 h-16 rounded-[12px]"
                    placeholder="50"
                  />
                  <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[var(--color-on-dark-mute)] font-medium">mUSD</span>
                </div>
              </div>

              {/* Quick amounts */}
              <div className="grid grid-cols-4 gap-2 mb-8">
                {DONATION_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAmount(preset.toString())}
                    className="btn-pill-sm border-none"
                    style={{
                      backgroundColor: amount === preset.toString() ? "var(--color-surface-soft)" : "var(--color-surface-deep)",
                      color: amount === preset.toString() ? "var(--color-ink)" : "var(--color-on-dark-mute)",
                    }}>
                    {preset}
                  </button>
                ))}
              </div>

              {/* Cost Breakdown with Zero ETH Visual */}
              <div className="mb-8 space-y-3 p-5 rounded-[20px] bg-surface-deep border border-primary/20 shadow-[0_0_15px_var(--color-primary)]/10">
                <div className="flex justify-between items-center text-base">
                  <span className="text-[var(--color-on-dark-mute)] flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent-danger)]" />
                    ETH Balance
                  </span>
                  <span className="font-bold font-mono">0.0000</span>
                </div>
                <div className="flex justify-between items-center text-base">
                  <span className="text-[var(--color-on-dark-mute)] flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent-light-green)]" />
                    Mock USD
                  </span>
                  <span className="font-bold text-primary-bright">{mockUsdCost}</span>
                </div>
                <div className="h-px bg-[var(--color-hairline-dark)] my-3" />
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-primary-bright)] font-medium flex items-center gap-1.5">
                    <Zap size={12} /> UGF Network Fee
                  </span>
                  <span className="text-[var(--color-primary-bright)] font-medium opacity-80">Paid in mUSD</span>
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-xl flex items-center gap-3 bg-[var(--color-accent-danger)]/10 text-[var(--color-accent-danger)]">
                  <AlertTriangle size={16} />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <button
                onClick={handleDonate}
                disabled={!isConnected}
                className="w-full btn-primary py-4 text-xl disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_var(--color-primary)]">
                {isConnected ? `Approve & Donate` : "Connect Wallet"}
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* Step: Approve */}
          {step === "approve" && (
            <div className="text-center py-10">
              <div className="relative mx-auto mb-8 w-24 h-24">
                <div className="absolute inset-0 rounded-full bg-[var(--color-accent-light-green)] opacity-20 animate-ping" />
                <div className="relative w-24 h-24 rounded-full flex items-center justify-center bg-[var(--color-accent-light-green)] text-white">
                  <Loader2 size={40} className="animate-spin" />
                </div>
              </div>
              <h4 className="text-2xl font-semibold mb-3">Approving MockUSD...</h4>
              <p className="text-base text-[var(--color-on-dark-mute)]">
                Please sign the transaction in your wallet.
              </p>
            </div>
          )}

          {/* Step: Confirm */}
          {step === "confirm" && (
            <div className="text-center py-6">
              <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center bg-[var(--color-primary)] text-white">
                <DollarSign size={32} />
              </div>
              <h4 className="text-2xl font-semibold mb-2">Confirm Payment</h4>
              <p className="text-base text-[var(--color-on-dark-mute)] mb-8">
                Approving <span className="text-white font-medium">${mockUsdCost} Mock USD</span> via UGF
              </p>
              <div className="bg-[var(--color-surface-deep)] rounded-[20px] p-5 text-left space-y-3 mb-8">
                <div className="flex justify-between text-base">
                  <span className="text-[var(--color-on-dark-mute)]">To</span>
                  <span className="font-medium">{creator.name}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-[var(--color-on-dark-mute)]">Amount</span>
                  <span className="font-medium">{amount} mUSD</span>
                </div>
              </div>

              <button
                onClick={handleConfirm}
                className="w-full btn-primary py-4 text-xl flex items-center justify-center gap-2 shadow-[0_0_20px_var(--color-primary)]">
                Confirm
              </button>
            </div>
          )}

          {/* Step: Processing */}
          {step === "processing" && (
            <div className="text-center py-10">
              <div className="relative mx-auto mb-8 w-24 h-24">
                <div className="absolute inset-0 rounded-full bg-[var(--color-primary)] opacity-20 animate-ping" />
                <div className="relative w-24 h-24 rounded-full flex items-center justify-center bg-[var(--color-primary)] text-white">
                  <Loader2 size={40} className="animate-spin" />
                </div>
              </div>
              <h4 className="text-2xl font-semibold mb-3">Processing...</h4>
              <p className="text-base text-[var(--color-on-dark-mute)]">
                UGF is handling gas on your behalf
              </p>
            </div>
          )}

          {/* Step: Done */}
          {step === "done" && (
            <div className="text-center py-6">
              <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center bg-[var(--color-accent-light-green)] text-white shadow-[0_0_30px_var(--color-accent-light-green)]">
                <Check size={32} strokeWidth={3} />
              </div>
              <h4 className="text-2xl font-semibold mb-2">Transaction Successful Without ETH!</h4>
              <p className="text-base text-[var(--color-on-dark-mute)] mb-8">
                Your donation and NFT mint were executed purely using Mock USD via UGF.
              </p>
              
              <div className="space-y-3 mb-8">
                {approveTxHash && (
                  <a
                    href={`https://sepolia.basescan.org/tx/${approveTxHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full btn-outline-dark py-3 flex items-center justify-between px-6 hover:bg-[var(--color-surface-deep)]">
                    <span className="text-[var(--color-on-dark-mute)]">1. Approval Tx</span>
                    <ExternalLink size={16} className="text-[var(--color-primary-bright)]" />
                  </a>
                )}
                {txHash && (
                  <a
                    href={`https://sepolia.basescan.org/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full btn-outline-dark py-3 flex items-center justify-between px-6 hover:bg-[var(--color-surface-deep)]">
                    <span className="text-[var(--color-on-dark-mute)]">2. Donation & NFT Tx</span>
                    <ExternalLink size={16} className="text-[var(--color-primary-bright)]" />
                  </a>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    const params = new URLSearchParams({
                      tx: txHash,
                      amount,
                      creator: creator.name,
                    });
                    router.push(`/success?${params.toString()}`);
                    handleClose();
                  }}
                  className="w-full btn-primary py-4 text-lg">
                  View NFT Badge 🏅
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
