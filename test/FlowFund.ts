import { expect } from "chai";
import hre from "hardhat";
import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers.js";

describe("FlowFund Donation System", function () {
  async function deployFixture() {
    const [owner, creator, donor] = await hre.ethers.getSigners();

    // 1. Deploy MockUSD
    const MockUSD = await hre.ethers.getContractFactory("MockUSD");
    const mockUSD = await MockUSD.deploy();

    // 2. Deploy Badge
    const FlowFundBadge = await hre.ethers.getContractFactory("FlowFundBadge");
    const badge = await FlowFundBadge.deploy();

    // 3. Deploy Donation Contract
    const FlowFundDonation = await hre.ethers.getContractFactory("FlowFundDonation");
    const donation = await FlowFundDonation.deploy(await mockUSD.getAddress(), await badge.getAddress());

    // 4. Setup Badge
    await badge.setDonationContract(await donation.getAddress());

    // 5. Mint MockUSD to donor (1000 mUSD)
    const mintAmount = hre.ethers.parseEther("1000");
    await mockUSD.mint(donor.address, mintAmount);

    return { mockUSD, badge, donation, owner, creator, donor };
  }

  it("Should allow a donor to support a creator gaslessly (simulated)", async function () {
    const { mockUSD, donation, creator, donor } = await loadFixture(deployFixture);
    
    const donateAmount = hre.ethers.parseEther("50");

    // Approve the donation contract
    await mockUSD.connect(donor).approve(await donation.getAddress(), donateAmount);

    // Donate
    await expect(donation.connect(donor).donate(creator.address, donateAmount))
      .to.emit(donation, "Donated")
      .withArgs(donor.address, creator.address, donateAmount);

    // Check balance
    expect(await donation.balances(creator.address)).to.equal(donateAmount);
  });

  it("Should mint an NFT badge to the donor", async function () {
    const { mockUSD, badge, donation, creator, donor } = await loadFixture(deployFixture);
    
    const donateAmount = hre.ethers.parseEther("50"); // Gold tier

    await mockUSD.connect(donor).approve(await donation.getAddress(), donateAmount);
    await donation.connect(donor).donate(creator.address, donateAmount);

    expect(await badge.balanceOf(donor.address)).to.equal(1n);
    expect(await badge.donorTier(donor.address)).to.equal(3); // Gold
  });

  it("Should allow creator to withdraw funds", async function () {
    const { mockUSD, donation, creator, donor } = await loadFixture(deployFixture);
    
    const donateAmount = hre.ethers.parseEther("100");

    await mockUSD.connect(donor).approve(await donation.getAddress(), donateAmount);
    await donation.connect(donor).donate(creator.address, donateAmount);

    const initialBalance = await mockUSD.balanceOf(creator.address);
    await donation.connect(creator).withdraw();
    
    const finalBalance = await mockUSD.balanceOf(creator.address);
    expect(finalBalance - initialBalance).to.equal(donateAmount);
  });
});
