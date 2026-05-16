const hre = require("hardhat");

async function main() {
  // REPLACE THIS with your wallet address
  const walletAddress = "YOUR_WALLET_ADDRESS_HERE";
  
  // REPLACE THIS with your deployed MockUSD address from .env.local
  const mockUSDAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

  if (walletAddress === "YOUR_WALLET_ADDRESS_HERE") {
    console.error("Please edit this script and put your wallet address in the walletAddress variable!");
    return;
  }

  console.log(`Minting 1000 MockUSD to ${walletAddress}...`);

  const MockUSD = await hre.ethers.getContractAt("MockUSD", mockUSDAddress);
  const amount = hre.ethers.parseEther("1000");

  const tx = await MockUSD.mint(walletAddress, amount);
  await tx.wait();

  console.log("Successfully minted! Transaction hash:", tx.hash);
  console.log("You can now go to the dApp and test the donation.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
