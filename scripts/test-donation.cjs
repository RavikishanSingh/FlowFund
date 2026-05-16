const hre = require("hardhat");

async function main() {
  console.log("--- Starting Local Transaction Test ---");

  const [owner, creator, donor] = await hre.ethers.getSigners();
  console.log("Owner:", owner.address);
  console.log("Creator:", creator.address);
  console.log("Donor:", donor.address);

  // 1. Deploy contracts
  console.log("\nDeploying contracts...");
  const MockUSD = await hre.ethers.getContractFactory("MockUSD");
  const mockUSD = await MockUSD.deploy();
  await mockUSD.waitForDeployment();
  const mockUSDAddress = await mockUSD.getAddress();
  console.log("MockUSD deployed to:", mockUSDAddress);

  const FlowFundBadge = await hre.ethers.getContractFactory("FlowFundBadge");
  const badge = await FlowFundBadge.deploy();
  await badge.waitForDeployment();
  const badgeAddress = await badge.getAddress();
  console.log("Badge deployed to:", badgeAddress);

  const FlowFundDonation = await hre.ethers.getContractFactory("FlowFundDonation");
  const donation = await FlowFundDonation.deploy(mockUSDAddress, badgeAddress);
  await donation.waitForDeployment();
  const donationAddress = await donation.getAddress();
  console.log("Donation deployed to:", donationAddress);

  // 2. Setup
  await badge.setDonationContract(donationAddress);
  console.log("Donation contract set in Badge.");

  // 3. Mint and Approve
  const amount = hre.ethers.parseEther("50");
  await mockUSD.mint(donor.address, amount);
  console.log("Minted 50 mUSD to Donor.");

  await mockUSD.connect(donor).approve(donationAddress, amount);
  console.log("Approved 50 mUSD to Donation contract.");

  // 4. Donate
  console.log("\nExecuting donation...");
  const tx = await donation.connect(donor).donate(creator.address, amount);
  await tx.wait();
  console.log("Donation successful! Hash:", tx.hash);

  // 5. Verify
  const creatorBalance = await donation.balances(creator.address);
  console.log("Creator Balance in Contract:", hre.ethers.formatEther(creatorBalance), "mUSD");

  const donorTier = await badge.donorTier(donor.address);
  console.log("Donor Badge Tier:", donorTier.toString(), "(3 = Gold)");

  // 6. Withdraw
  console.log("\nExecuting withdrawal...");
  await donation.connect(creator).withdraw();
  const creatorWalletBalance = await mockUSD.balanceOf(creator.address);
  console.log("Creator Wallet Balance:", hre.ethers.formatEther(creatorWalletBalance), "mUSD");

  console.log("\n--- Test Completed Successfully ---");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
