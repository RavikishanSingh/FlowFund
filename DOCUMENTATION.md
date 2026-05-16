# FlowFund — Comprehensive Documentation

**Tagline:** Support creators on-chain without needing ETH, powered by the Universal Gas Framework (UGF) on Base Sepolia.

---

## 📖 Project Overview

FlowFund is a premium, high-fidelity Web3 donation platform built for the Base Sepolia hackathon. It completely abstracts away the concept of "gas fees" by leveraging UGF. Users can donate Mock USD to their favorite creators without ever needing to hold or bridge native ETH. 

The platform mimics a Web2 fintech experience (reminiscent of Stripe or Revolut) using a sophisticated 7-band alternating dark/light canvas architecture, framer-motion scroll animations, and real-time blockchain event tracking.

---

## ✅ What is DONE (100% Implemented)

### 1. High-Fidelity UI & UX Architecture
- **Advanced Visuals:** Integrated an interactive `Particles.tsx` canvas background into the Hero section.
- **Tailwind v4 Optimization:** Optimized theme-token utilities (e.g., `text-on-dark-mute`, `bg-primary`) to eliminate legacy CSS warnings.
- **Premium Design System:** Fully custom CSS variable design system featuring glassmorphism and pulse animations.
- **Scroll Animations:** Integrated `framer-motion` for reveal animations.

### 2. Infrastructure & Tooling
- **ESM-Native Hardhat Setup:** Hybrid ESM/CommonJS environment using `hardhat.config.cjs`.
- **Modern TypeScript Configuration:** Updated `tsconfig.json` to target `ES2020` for `BigInt` support.
- **Advanced Solidity Environment:** Configured with `evmVersion: "cancun"` and Solidity `0.8.24` for OpenZeppelin v5.2+ compatibility.

### 3. Frontend Features & Pages
- **Interactive Home Page (`/`):** 7 distinct sections including gas flow comparisons and step-by-step guides.
- **Creator Discovery & Profiles:** Dynamic browsing and profile pages with live balance tracking.
- **Global Leaderboard:** Gamified ranking with NFT badge tier displays.
- **Creator Dashboard:** Private interface for withdrawals and balance management.

---

## 🧪 Testing Transactions

We provide two ways to verify the transaction logic before going live.

### 1. Local Simulation (Instant Verification)
Run the automated test script to simulate a full donation cycle (deploy -> mint -> approve -> donate -> withdraw).
> [!IMPORTANT]
> Always run these commands from the `ugf-donation-app` directory.

```bash
cd ugf-donation-app
npx hardhat run scripts/test-donation.cjs
```
**This script verifies:**
- `MockUSD` transfer logic.
- **NFT Tier Calculation**: (e.g., 50 mUSD = Gold Tier).
- **Withdrawal Security**: Ensures only the creator can claim their funds.

### 2. Live Testnet Testing
To test the "Gasless" experience via the browser:
1. **Deploy**: `npx hardhat ignition deploy ignition/modules/Deploy.ts --network baseSepolia`
2. **Configure**: Update `.env.local` with the new contract addresses.
3. **Connect**: Use MetaMask on Base Sepolia.
4. **Donate**: Trigger a donation; UGF will handle the gas fees automatically.

---

## 🚀 Deployment & Useful Commands

### Primary Commands
| Action | Command |
| :--- | :--- |
| **Run Dev Server** | `npm run dev` |
| **Compile Contracts** | `npx hardhat compile` |
| **Run Local Test Script** | `npx hardhat run scripts/test-donation.cjs` |
| **Deploy to Base Sepolia** | `npx hardhat ignition deploy ignition/modules/Deploy.ts --network baseSepolia` |

### Environment Setup
Once contracts are deployed, update `.env.local`:
```env
NEXT_PUBLIC_CREATOR_SUPPORT_ADDRESS="0x..."
NEXT_PUBLIC_SUPPORT_BADGE_ADDRESS="0x..."
NEXT_PUBLIC_MOCK_USD_ADDRESS="0x..."
```

---

## 💻 Tech Stack Used

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4 + Vanilla CSS variables
- **Web3 Layer:** Wagmi v2, Viem, RainbowKit
- **Smart Contracts:** Solidity 0.8.24, OpenZeppelin v5.2, Hardhat v2.22
- **Infrastructure:** Node.js (ESM), TypeScript (ES2020)
