"use client";

import { useAccount, useBalance } from "wagmi";
import { baseSepolia } from "@/lib/chains";

export function useWalletState() {
  const { address, isConnected, chain } = useAccount();

  const { data: balance } = useBalance({
    address,
    chainId: baseSepolia.id,
  });

  const isOnCorrectChain = chain?.id === baseSepolia.id;
  const ethBalance = balance ? parseFloat(balance.formatted).toFixed(4) : "0.0000";
  const hasNoEth = !balance || parseFloat(balance.formatted) === 0;

  return {
    address,
    isConnected,
    isOnCorrectChain,
    ethBalance,
    hasNoEth,
    chain,
  };
}
