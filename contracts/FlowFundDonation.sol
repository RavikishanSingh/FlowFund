// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

interface IFlowFundBadge {
    function mintBadge(address user, uint8 tier, string memory uri) external;
}

contract FlowFundDonation is Ownable {
    IERC20 public mockUSD;
    IFlowFundBadge public badgeContract;

    mapping(address => uint256) public balances;

    event Donated(address indexed donor, address indexed creator, uint256 amount);
    event Withdrawn(address indexed creator, uint256 amount);

    constructor(address _mockUSD, address _badgeContract) Ownable(msg.sender) {
        mockUSD = IERC20(_mockUSD);
        badgeContract = IFlowFundBadge(_badgeContract);
    }

    function setBadgeContract(address _badgeContract) external onlyOwner {
        badgeContract = IFlowFundBadge(_badgeContract);
    }

    function donate(address creator, uint256 amount) external {
        require(amount > 0, "Donation must be greater than zero");
        require(creator != address(0), "Invalid creator address");

        // Transfer MockUSD from donor to this contract
        require(mockUSD.transferFrom(msg.sender, address(this), amount), "Transfer failed");

        // Update creator balance
        balances[creator] += amount;

        // Determine tier (using naive absolute amounts for the sake of the hackathon)
        // Bronze: < 10 USD
        // Silver: >= 10 USD, < 50 USD
        // Gold: >= 50 USD
        uint8 tier = 1; // Bronze
        string memory uri = "ipfs://bronze-badge-uri";
        
        // Assuming MockUSD has 18 decimals
        if (amount >= 50 * 10**18) {
            tier = 3; // Gold
            uri = "ipfs://gold-badge-uri";
        } else if (amount >= 10 * 10**18) {
            tier = 2; // Silver
            uri = "ipfs://silver-badge-uri";
        }

        // Mint badge if applicable
        if (address(badgeContract) != address(0)) {
            badgeContract.mintBadge(msg.sender, tier, uri);
        }

        emit Donated(msg.sender, creator, amount);
    }

    function withdraw() external {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds to withdraw");

        balances[msg.sender] = 0;
        require(mockUSD.transfer(msg.sender, amount), "Transfer failed");

        emit Withdrawn(msg.sender, amount);
    }

    function getCreatorBalance(address creator) external view returns (uint256) {
        return balances[creator];
    }
}
