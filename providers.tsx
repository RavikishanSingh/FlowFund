"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider, createConfig, http } from "wagmi";
import { RainbowKitProvider, darkTheme, getDefaultConfig } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";
import { baseSepolia } from "@/lib/chains";
import { mainnet, base } from "wagmi/chains";

const config = getDefaultConfig({
  appName: "FlowFund",
  projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "eda58d606981aa3dfd540415e602d071",
  chains: [baseSepolia, mainnet, base],
  transports: {
    [baseSepolia.id]: http("https://sepolia.base.org"),
    [mainnet.id]: http(),
    [base.id]: http(),
  },
  ssr: true,
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={darkTheme({
            accentColor: "#494fdf",
            accentColorForeground: "white",
            borderRadius: "large",
            fontStack: "system",
            overlayBlur: "small",
          })}
          modalSize="compact"
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
