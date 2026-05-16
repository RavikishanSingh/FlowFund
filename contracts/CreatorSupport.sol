// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract CreatorSupport is ReentrancyGuard {
    
    // Mapping: creator address => accumulated balance
    mapping(address => uint256) public balances;
    
    // Mapping: donor => creator => total donated
    mapping(address => mapping(address => uint256)) public donationHistory;
    
    // Events
    event Donated(address indexed donor, address indexed creator, uint256 amount);
    event Withdrawn(address indexed creator, uint256 amount);
    
    /**
     * @dev Donate ETH to a creator
     * @param creator The creator's wallet address
     */
    function donate(address creator) external payable nonReentrant {
        require(creator != address(0), "Invalid creator address");
        require(msg.value > 0, "Donation must be > 0");
        require(creator != msg.sender, "Cannot donate to yourself");
        
        balances[creator] += msg.value;
        donationHistory[msg.sender][creator] += msg.value;
        
        emit Donated(msg.sender, creator, msg.value);
    }
    
    /**
     * @dev Creator withdraws their balance
     */
    function withdraw() external nonReentrant {
        uint256 amount = balances[msg.sender];
        require(amount > 0, "No funds to withdraw");
        
        balances[msg.sender] = 0;
        
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        require(success, "Transfer failed");
        
        emit Withdrawn(msg.sender, amount);
    }
    
    /**
     * @dev Get creator balance
     * @param creator The creator's address
     */
    function getCreatorBalance(address creator) external view returns (uint256) {
        return balances[creator];
    }
    
    /**
     * @dev Get donation amount from donor to creator
     */
    function getDonationAmount(address donor, address creator) external view returns (uint256) {
        return donationHistory[donor][creator];
    }
    
    /**
     * @dev Contract can receive ETH
     */
    receive() external payable {}
}
