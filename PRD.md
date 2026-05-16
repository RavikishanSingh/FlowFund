# FlowFund — Product Requirements Document (PRD)

## Product Name

FlowFund

## Tagline

Support creators onchain without needing ETH.

---

# 1. Executive Summary

FlowFund is a beginner-friendly Web3 donation platform built on Base Sepolia using the Universal Gas Framework (UGF).

The application allows users to support creators, developers, artists, NGOs, and builders using Mock USD without requiring ETH for gas fees.

UGF abstracts gas execution so users can perform blockchain transactions without needing native gas tokens.

The platform demonstrates a future where blockchain interactions feel as simple as modern fintech applications.

---

# 2. Problem Statement

One of the biggest onboarding problems in Web3 is gas.

New users:

* Do not understand gas fees
* Do not know how to bridge ETH
* Get blocked by insufficient gas errors
* Abandon transactions due to complexity

Traditional blockchain applications require users to:

1. Buy ETH
2. Bridge ETH
3. Maintain gas balance
4. Understand wallet mechanics

This creates unnecessary friction.

FlowFund removes this problem entirely.

Users only need Mock USD.
UGF handles the gas execution layer.

---

# 3. Vision

To create a Web3 experience where blockchain interactions feel invisible, seamless, and beginner-friendly.

FlowFund aims to demonstrate how gas abstraction can unlock mainstream adoption.

---

# 4. Goals

## Primary Goals

* Showcase UGF integration clearly
* Allow gasless onchain donations
* Create beginner-friendly Web3 UX
* Demonstrate real blockchain utility
* Complete successful Base Sepolia transactions

## Secondary Goals

* Mint NFT supporter badges
* Create social sharing mechanics
* Build leaderboard and community engagement
* Create scalable creator economy infrastructure

---

# 5. Target Users

## Primary Audience

### Beginner Web3 Users

People unfamiliar with:

* gas fees
* bridging
* wallets
* blockchain mechanics

### Hackathon Judges

Need to quickly understand:

* the problem
* the innovation
* the value of UGF

---

# 6. Core Value Proposition

"Use blockchain apps without needing ETH for gas."

FlowFund allows users to:

* donate using Mock USD
* execute transactions gaslessly
* mint NFTs
* interact onchain

All without native gas tokens.

---

# 7. Key Features

## 7.1 Wallet Connection

### Description

Users connect wallets using RainbowKit.

### Requirements

* Connect MetaMask
* Connect Coinbase Wallet
* Connect WalletConnect
* Detect Base Sepolia network
* Auto-switch network support

### Success Criteria

User connects wallet within 10 seconds.

---

## 7.2 Mock USD Balance Detection

### Description

Display user balances.

### Display

* ETH balance
* Mock USD balance

### UX Goal

Clearly show:

* ETH can be zero
* transactions still work

### Importance

This is the main demonstration moment for UGF.

---

## 7.3 Creator Discovery

### Description

Users browse creators to support.

### Creator Card Includes

* Creator image
* Name
* Category
* Description
* Donation goal
* Total raised
* Donate button

### Example Categories

* Open Source Developer
* Student Builder
* Artist
* NGO
* Educator

---

## 7.4 Gasless Donation System

### Description

Users donate Mock USD to creators.

### Core Innovation

Users do NOT need ETH.
UGF handles gas execution.

### Donation Flow

1. User selects creator
2. User enters amount
3. App generates transaction payload
4. UGF generates quote
5. User signs transaction
6. UGF executes transaction
7. Blockchain confirms transaction
8. Success UI shown

### Required UX

Display:

* estimated cost
* payment token
* transaction status
* success confirmation

---

## 7.5 NFT Supporter Badge

### Description

Users receive NFT badges after successful donation.

### Purpose

* incentivize donations
* showcase additional onchain action
* improve engagement

### Badge Examples

* Early Supporter
* Builder Badge
* Genesis Donor
* Community Hero

### NFT Metadata

Includes:

* creator supported
* donation amount
* timestamp
* supporter tier

---

## 7.6 Transaction Status Tracking

### Description

Track transaction lifecycle.

### States

* Preparing
* Quoting
* Awaiting Signature
* Executing
* Confirming
* Success
* Failed

### UX Requirement

Clear visual feedback at every stage.

---

## 7.7 Success Screen

### Display

* transaction success
* tx hash
* NFT badge preview
* creator supported
* amount donated

### CTA

* Share on X
* Donate Again
* View NFT

---

# 8. Technical Architecture

## Frontend

### Framework

Next.js 15

### UI

* TailwindCSS
* shadcn/ui
* Framer Motion

### Wallet Layer

* wagmi
* RainbowKit
* viem
* ethers.js

---

## Backend

Minimal backend required.

Potential usage:

* creator data
* analytics
* leaderboard
* metadata storage

Recommended:

* Supabase
* Firebase
* Node.js API

---

## Blockchain

### Network

Base Sepolia

### Smart Contracts

1. Donation Contract
2. NFT Badge Contract

### Libraries

* OpenZeppelin
* Hardhat

---

## UGF Integration

### SDKs

* @tychilabs/react-ugf
* @tychilabs/ugf-testnet-js

### Flow

1. Generate transaction
2. Request UGF quote
3. Settle with Mock USD
4. Execute remotely
5. Confirm transaction

---

# 9. Smart Contracts

## 9.1 Donation Contract

### Responsibilities

* receive donations
* track creator balances
* allow withdrawals

### Functions

#### donate(address creator)

Transfers donation.

#### withdraw()

Allows creators to withdraw funds.

#### getBalance(address creator)

Returns creator balance.

---

## 9.2 NFT Badge Contract

### Standard

ERC721

### Functions

#### mintBadge(address user)

Mints supporter NFT.

#### tokenURI(uint256 tokenId)

Returns NFT metadata.

---

# 10. User Experience Design

## Design Philosophy

The app should feel:

* modern
* clean
* approachable
* beginner-friendly

Avoid:

* crypto jargon
* technical overload
* complex wallet concepts

---

## Design Inspiration

### References

* Stripe
* Linear
* Notion
* Patreon
* BuyMeACoffee

---

## Color Palette

### Primary

Blue / Purple gradient

### Secondary

White backgrounds
Soft neutral cards

### Accent

Green success states

---

## Typography

### Recommended Fonts

* Inter
* Geist
* Satoshi

---

# 11. Pages & Screens

## 11.1 Landing Page

### Sections

* Hero
* Features
* How It Works
* Creator Preview
* UGF Explanation
* CTA
* Footer

### Hero Copy

Headline:
"Web3 Without Gas Pain"

Subtext:
"Support creators onchain using Mock USD without needing ETH."

CTA:
"Start Supporting"

---

## 11.2 Creators Page

### Features

* Creator cards
* Search
* Category filter
* Donation buttons

---

## 11.3 Creator Detail Page

### Content

* Creator profile
* Donation progress
* Recent supporters
* NFT badge preview
* Donation input

---

## 11.4 Donate Modal

### Inputs

* donation amount

### Information

* Mock USD used
* estimated gas
* network confirmation

### Actions

* Confirm Donation

---

## 11.5 Success Page

### Content

* transaction hash
* NFT badge
* success animation
* share CTA

---

# 12. Database Schema (Optional)

## Creators Table

Fields:

* id
* name
* bio
* walletAddress
* image
* category
* totalRaised

---

## Donations Table

Fields:

* id
* donorAddress
* creatorAddress
* amount
* txHash
* timestamp

---

# 13. API Requirements (Optional)

## GET /creators

Returns creator list.

## GET /creator/:id

Returns creator details.

## POST /donation

Stores donation analytics.

---

# 14. Security Considerations

## Smart Contract Security

* validate withdrawals
* prevent reentrancy
* secure ownership permissions

## Frontend Security

* sanitize user input
* secure wallet interactions
* prevent malicious redirects

---

# 15. Performance Goals

## Target Metrics

### Page Load

Under 2 seconds.

### Donation Flow

Under 15 seconds total.

### Mobile Responsiveness

Fully responsive design.

---

# 16. Demo Strategy

## Demo Goal

Show that blockchain interactions can happen without ETH.

---

## Demo Flow

### Step 1

Connect wallet.

### Step 2

Show:

* ETH balance = 0
* Mock USD balance > 0

### Step 3

Select creator.

### Step 4

Donate using Mock USD.

### Step 5

UGF executes transaction.

### Step 6

Show successful onchain confirmation.

### Step 7

Mint NFT badge.

---

# 17. Success Metrics

## Technical Success

* successful Base Sepolia transactions
* successful UGF execution
* successful NFT minting

## UX Success

Users understand:
"I do not need ETH anymore."

---

# 18. Future Roadmap

## Phase 2 Features

### Real Creator Accounts

Allow creators to onboard themselves.

### Recurring Donations

Monthly subscriptions.

### Analytics Dashboard

Donation tracking.

### Social Sharing

Auto-generated share cards.

### Creator Leaderboards

Top creators and supporters.

### Multi-chain Support

Expand beyond Base Sepolia.

---

# 19. Competitive Advantage

Most Web3 donation platforms still require:

* gas tokens
* bridges
* wallet expertise

FlowFund eliminates:

* gas friction
* onboarding confusion
* blockchain complexity

This creates a Web2-like user experience.

---

# 20. Risks

## Potential Risks

* UGF testnet instability
* faucet availability
* Base Sepolia congestion
* wallet compatibility issues

---

# 21. Dependencies

## Required Services

* Base Sepolia RPC
* UGF Testnet SDK
* Mock USD Faucet
* Wallet providers

---

# 22. Hackathon Submission Checklist

## Required

* working frontend
* working smart contracts
* UGF integration
* successful transaction demo
* GitHub repository
* demo video
* presentation slides

---

# 23. Suggested Folder Structure

```
/app
/components
/contracts
/hooks
/lib
/providers
/styles
/public
```

---

# 24. Recommended Component Structure

## Components

* Navbar
* HeroSection
* CreatorCard
* DonateModal
* WalletButton
* NFTBadgeCard
* TransactionStatus
* Footer

---

# 25. Recommended Tech Setup

## Frontend

* Next.js
* TypeScript
* TailwindCSS

## Blockchain

* Solidity
* Hardhat
* OpenZeppelin

## Wallet

* wagmi
* RainbowKit

## Animation

* Framer Motion

## Hosting

* Vercel

---

# 26. Important Links

## UGF Docs

[https://universalgasframework.com/docs](https://universalgasframework.com/docs)

## UGF Testnet

[https://universalgasframework.com/docs/testnet](https://universalgasframework.com/docs/testnet)

## UGF GitHub

[https://github.com/TychiWallet/ugf-testnet-js](https://github.com/TychiWallet/ugf-testnet-js)

## Base Docs

[https://docs.base.org](https://docs.base.org)

---

# 27. Final Product Vision

FlowFund is not just a donation platform.

It is a demonstration of how blockchain applications should work in the future.

Users should not need to understand:

* gas
* bridging
* RPCs
* native tokens

They should simply:

* click
* pay
* transact
* succeed

FlowFund transforms blockchain interactions into a seamless consumer experience powered by UGF.
