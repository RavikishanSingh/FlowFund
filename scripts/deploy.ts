import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("🚀 Deploying FlowFund contracts to Base Sepolia...");
  console.log("Deployer address:", deployer.address);
  console.log("Account balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH");

  // Deploy CreatorSupport
  console.log("\n📄 Deploying CreatorSupport...");
  const CreatorSupport = await ethers.getContractFactory("CreatorSupport");
  const creatorSupport = await CreatorSupport.deploy();
  await creatorSupport.waitForDeployment();
  
  const creatorSupportAddress = await creatorSupport.getAddress();
  console.log("✅ CreatorSupport deployed to:", creatorSupportAddress);

  // Deploy SupportBadge
  console.log("\n🏅 Deploying SupportBadge...");
  const SupportBadge = await ethers.getContractFactory("SupportBadge");
  const supportBadge = await SupportBadge.deploy(creatorSupportAddress);
  await supportBadge.waitForDeployment();
  
  const supportBadgeAddress = await supportBadge.getAddress();
  console.log("✅ SupportBadge deployed to:", supportBadgeAddress);
  
  console.log("\n🎉 Deployment complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("CreatorSupport:", creatorSupportAddress);
  console.log("SupportBadge  :", supportBadgeAddress);
  console.log("Network       : Base Sepolia (84532)");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  // Save deployment info
  const deploymentInfo = {
    network: "baseSepolia",
    chainId: 84532,
    deployer: deployer.address,
    contracts: {
      CreatorSupport: creatorSupportAddress,
      SupportBadge: supportBadgeAddress,
    },
    deployedAt: new Date().toISOString(),
  };
  
  const fs = await import("fs");
  fs.writeFileSync(
    "deployments.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\n📁 Deployment info saved to deployments.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
