import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const DeployModule = buildModule("DeployModule", (m) => {
  // 1. Deploy MockUSD
  const mockUSD = m.contract("MockUSD");

  // 2. Deploy FlowFundBadge
  const flowFundBadge = m.contract("FlowFundBadge");

  // 3. Deploy FlowFundDonation
  const flowFundDonation = m.contract("FlowFundDonation", [mockUSD, flowFundBadge]);

  // 4. Set donation contract in Badge
  m.call(flowFundBadge, "setDonationContract", [flowFundDonation]);

  // 5. Mint some initial MockUSD to the deployer (for testing)
  const deployer = m.getAccount(0);
  m.call(mockUSD, "mint", [deployer, m.getParameter("mintAmount", 10000n * 10n ** 18n)]);

  return { mockUSD, flowFundBadge, flowFundDonation };
});

export default DeployModule;
